import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { Resend } from 'resend';
import { contactFormSchema } from './src/lib/validation.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

// Simple in-memory sliding-window rate limiter per client IP
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, number[]>();

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(clientKey) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(clientKey, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitStore.set(clientKey, timestamps);
  return false;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripControlChars(input: string): string {
  return input.replace(/[\r\n\t]+/g, ' ').trim();
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);

  // Security headers (omitting X-Frame-Options to remain compatible with preview iframes)
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '32kb' }));

  function resolveBaseUrl(req: express.Request): string {
    if (process.env.APP_URL) {
      return process.env.APP_URL.trim().replace(/\/$/, '');
    }
    const rawHost = (req.get('host') || `localhost:${PORT}`).replace(/[^a-zA-Z0-9.:-]/g, '');
    const proto = req.protocol === 'https' ? 'https' : 'http';
    return `${proto}://${rawHost}`;
  }

  // Dynamic robots.txt and sitemap.xml using APP_URL when configured
  app.get('/robots.txt', (req, res) => {
    const baseUrl = resolveBaseUrl(req);
    res.type('text/plain').send(`User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = resolveBaseUrl(req);
    const today = new Date().toISOString().split('T')[0];
    res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${escapeHtml(baseUrl)}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`);
  });

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  // Contact inquiry submission endpoint with Zod validation, honeypot, timing, and Resend delivery
  app.post('/api/contact', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';

    if (isRateLimited(clientIp)) {
      res.status(429).json({
        success: false,
        message: 'Too many inquiries sent recently. Please wait a few minutes and try again.',
      });
      return;
    }

    const parsed = contactFormSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        success: false,
        message: 'Please check the highlighted form fields and try again.',
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const data = parsed.data;

    // Honeypot check
    if (data.website && data.website.length > 0) {
      res.status(200).json({
        success: true,
        deliveryMode: 'filtered',
        message: 'Thank you for reaching out. Your inquiry has been received.',
      });
      return;
    }

    // Basic bot timing check (< 1.2s between mount and submit)
    if (typeof data.formLoadedAt === 'number' && Date.now() - data.formLoadedAt < 1200) {
      res.status(400).json({
        success: false,
        message: 'Please take a moment to review your message before submitting.',
      });
      return;
    }

    const resendKey = process.env.RESEND_API_KEY?.trim();
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || 'freelancerrafi44@gmail.com';
    const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || 'RAFI Portfolio <onboarding@resend.dev>';

    const safeSubject = stripControlChars(data.subject);
    const safeName = stripControlChars(data.fullName);

    if (resendKey) {
      try {
        const resend = new Resend(resendKey);
        const { error } = await resend.emails.send({
          from: fromEmail,
          to: [toEmail],
          replyTo: data.email,
          subject: `[RAFI Portfolio] ${safeSubject} — ${data.serviceRequired}`,
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background:#080808; color:#ffffff; padding:32px; border-radius:12px;">
              <p style="color:#B6FF4A; font-size:12px; letter-spacing:0.12em; text-transform:uppercase; margin:0 0 12px;">New Portfolio Inquiry</p>
              <h2 style="margin:0 0 24px; font-size:22px; color:#ffffff;">${escapeHtml(safeSubject)}</h2>
              <table style="width:100%; border-collapse:collapse; margin-bottom:24px; font-size:14px;">
                <tr><td style="padding:8px 0; color:#A1A1AA; width:140px;">From</td><td style="padding:8px 0; color:#ffffff;">${escapeHtml(safeName)} (${escapeHtml(data.email)})</td></tr>
                <tr><td style="padding:8px 0; color:#A1A1AA;">Service</td><td style="padding:8px 0; color:#B6FF4A;">${escapeHtml(data.serviceRequired)}</td></tr>
                <tr><td style="padding:8px 0; color:#A1A1AA;">Budget</td><td style="padding:8px 0; color:#ffffff;">${escapeHtml(data.projectBudget || 'Prefer not to specify')}</td></tr>
              </table>
              <div style="background:#151515; border:1px solid rgba(255,255,255,0.1); padding:20px; border-radius:8px; color:#E4E4E7; line-height:1.6; white-space:pre-wrap;">${escapeHtml(data.message)}</div>
            </div>
          `,
          text: [
            `New Portfolio Inquiry`,
            `Name: ${safeName}`,
            `Email: ${data.email}`,
            `Subject: ${safeSubject}`,
            `Service: ${data.serviceRequired}`,
            `Budget: ${data.projectBudget || 'Prefer not to specify'}`,
            ``,
            data.message,
          ].join('\n'),
        });

        if (error) {
          console.error('Resend delivery error:', error.message);
          res.status(502).json({
            success: false,
            message: 'Email delivery service encountered an error. Please try emailing directly.',
          });
          return;
        }

        res.status(200).json({
          success: true,
          deliveryMode: 'resend',
          message: 'Your message has been delivered. Imam Hasan Al Rafi will get back to you soon.',
        });
        return;
      } catch (err) {
        console.error('Unexpected error sending email:', err);
        res.status(502).json({
          success: false,
          message: 'Unable to reach email service right now. Please reach out directly via email.',
        });
        return;
      }
    }

    // Verified preview fallback when RESEND_API_KEY is not yet configured in environment secrets
    res.status(200).json({
      success: true,
      deliveryMode: 'preview',
      message:
        'Inquiry validated and received in preview mode. Configure RESEND_API_KEY in server secrets to enable live email delivery.',
    });
  });

  if (!IS_PROD) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`RAFI Portfolio server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
