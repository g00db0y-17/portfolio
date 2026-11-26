import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import {
  BUDGET_OPTIONS,
  SERVICE_OPTIONS,
  contactFormSchema,
  type ContactFormValues,
} from '../lib/validation';
import type { ServiceOptionName } from '../data/services';
import {
  CONTACT_EMAIL,
  HOTLINE_NUMBER,
  HOTLINE_TEL_HREF,
  SOCIAL_CHANNELS,
  type SocialChannel,
} from '../data/social-links';
import { isSafeExternalUrl } from '../lib/utils';
import { MagneticButton } from './MagneticButton';

interface ContactProps {
  preselectedService?: ServiceOptionName | null;
  preselectedSubject?: string | null;
  prefillVersion: number;
}

export function Contact({
  preselectedService,
  preselectedSubject,
  prefillVersion,
}: ContactProps) {
  const formLoadedAtRef = useRef<number>(Date.now());
  const [submitState, setSubmitState] = useState<{
    status: 'idle' | 'success' | 'error';
    message: string;
  }>({ status: 'idle', message: '' });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedHotline, setCopiedHotline] = useState(false);
  const [channelNotice, setChannelNotice] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: '',
      email: '',
      subject: '',
      serviceRequired: 'Web Development',
      projectBudget: 'Prefer not to specify',
      message: '',
      website: '',
    },
  });

  useEffect(() => {
    if (prefillVersion === 0) return;
    if (preselectedService) {
      setValue('serviceRequired', preselectedService, { shouldValidate: false });
    }
    if (preselectedSubject) {
      setValue('subject', preselectedSubject, { shouldValidate: false });
    }
  }, [preselectedService, preselectedSubject, prefillVersion, setValue]);

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState({ status: 'idle', message: '' });
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          formLoadedAt: formLoadedAtRef.current,
        }),
      });

      const payload = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !payload.success) {
        setSubmitState({
          status: 'error',
          message:
            payload.message ||
            'Something went wrong while submitting your inquiry. Please try again.',
        });
        return;
      }

      setSubmitState({
        status: 'success',
        message:
          payload.message ||
          'Thank you for reaching out. Your inquiry has been received.',
      });
      reset({
        fullName: '',
        email: '',
        subject: '',
        serviceRequired: values.serviceRequired,
        projectBudget: 'Prefer not to specify',
        message: '',
        website: '',
      });
      formLoadedAtRef.current = Date.now();
    } catch {
      setSubmitState({
        status: 'error',
        message:
          'Network connection issue while sending your message. You can also reach out directly via email.',
      });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setChannelNotice(`Direct email: ${CONTACT_EMAIL}`);
    }
  };

  const handleCopyHotline = async () => {
    try {
      await navigator.clipboard.writeText(HOTLINE_NUMBER);
      setCopiedHotline(true);
      window.setTimeout(() => setCopiedHotline(false), 2400);
    } catch {
      setChannelNotice(`Hotline: ${HOTLINE_NUMBER}`);
    }
  };

  const handleUnconfiguredChannel = (channel: SocialChannel) => {
    setChannelNotice(`${channel.label} placeholder — ${channel.configHint}`);
    window.setTimeout(() => setChannelNotice(null), 5000);
  };

  const inputBaseClass =
    'w-full rounded-xl border border-white/10 bg-[#0d0d0d] px-4 py-3 text-sm text-white placeholder:text-[#71717A] transition-colors duration-150 focus:border-[#B6FF4A] focus:outline-none';

  return (
    <section
      id="contact"
      className="relative border-t border-white/10 bg-[#101010] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 max-w-2xl"
        >
          <p className="font-mono text-xs text-[#B6FF4A]">08. Contact</p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white [text-wrap:balance]">
            Have an Idea? Let&apos;s Make It Happen.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
            Have a project in mind? Let&apos;s discuss how we can bring your ideas to life.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Channels & Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-8 lg:col-span-5"
          >
            <div className="space-y-6">
              {/* Primary Direct Email Card */}
              <div className="rounded-2xl border border-white/10 bg-[#151515] p-6">
                <div className="flex items-center gap-3 text-[#B6FF4A]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                  <span className="font-mono text-xs">Direct Email</span>
                </div>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mt-3 block break-all font-display text-lg font-semibold text-white transition-colors hover:text-[#B6FF4A] sm:text-xl"
                >
                  {CONTACT_EMAIL}
                </a>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#B6FF4A] px-4 py-2 text-xs font-semibold text-[#080808] transition-colors hover:bg-[#8DFF00]"
                  >
                    <span>Send Email</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-[#101010] px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white/30 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#B6FF4A]" aria-hidden="true" />
                        <span>Email Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Hotline Number Card */}
              <div className="rounded-2xl border border-white/10 bg-[#151515] p-6">
                <div className="flex items-center gap-3 text-[#B6FF4A]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  <span className="font-mono text-xs">Hotline Number</span>
                </div>
                <a
                  href={HOTLINE_TEL_HREF}
                  className="mt-3 block font-display text-lg font-semibold tracking-tight text-white tabular-nums transition-colors hover:text-[#B6FF4A] sm:text-xl"
                >
                  {HOTLINE_NUMBER}
                </a>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={HOTLINE_TEL_HREF}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#B6FF4A] px-4 py-2 text-xs font-semibold text-[#080808] transition-colors hover:bg-[#8DFF00]"
                  >
                    <span>Call Hotline</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyHotline}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-[#101010] px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white/30 cursor-pointer"
                  >
                    {copiedHotline ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#B6FF4A]" aria-hidden="true" />
                        <span>Number Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Number</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* WhatsApp & Social Channels Grid */}
              <div className="rounded-2xl border border-white/10 bg-[#151515] p-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-white">
                    <MessageSquare className="h-4 w-4 text-[#B6FF4A]" aria-hidden="true" />
                    <h3 className="font-display text-base font-semibold">
                      Direct &amp; Social Channels
                    </h3>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {SOCIAL_CHANNELS.filter((c) => c.id !== 'email').map((channel) =>
                    channel.configured && channel.href && isSafeExternalUrl(channel.href) ? (
                      <a
                        key={channel.id}
                        href={channel.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex min-h-[48px] items-center justify-between rounded-xl border border-white/10 bg-[#101010] px-4 py-3 text-left transition-colors duration-150 hover:border-[#B6FF4A]/50"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-white group-hover:text-[#B6FF4A]">
                            {channel.label}
                          </p>
                          <p className="truncate text-[11px] text-[#A1A1AA]">
                            {channel.handleOrDisplay}
                          </p>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-[#71717A] transition-colors group-hover:text-[#B6FF4A]"
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      <button
                        key={channel.id}
                        type="button"
                        onClick={() => handleUnconfiguredChannel(channel)}
                        className="group flex min-h-[48px] items-center justify-between rounded-xl border border-white/10 bg-[#101010] px-4 py-3 text-left transition-colors duration-150 hover:border-[#B6FF4A]/50 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-white group-hover:text-[#B6FF4A]">
                            {channel.label}
                          </p>
                          <p className="truncate text-[11px] text-[#A1A1AA]">
                            Link Pending Setup
                          </p>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-[#71717A] transition-colors group-hover:text-[#B6FF4A]"
                          aria-hidden="true"
                        />
                      </button>
                    )
                  )}
                </div>

                {channelNotice && (
                  <p
                    role="status"
                    className="mt-4 rounded-lg border border-white/10 bg-[#0c0c0c] px-3.5 py-2.5 text-xs text-[#D4D4D8]"
                  >
                    {channelNotice}
                  </p>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="rounded-2xl border border-white/10 bg-[#151515] p-6 sm:p-8"
            >
              {/* Hidden Honeypot Spam Field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register('website')}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="mb-2 block text-xs font-medium text-[#D4D4D8]"
                  >
                    Full Name <span className="text-[#B6FF4A]">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    className={inputBaseClass}
                    {...register('fullName')}
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName.message}</span>
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-medium text-[#D4D4D8]"
                  >
                    Email Address <span className="text-[#B6FF4A]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={inputBaseClass}
                    {...register('email')}
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email.message}</span>
                    </p>
                  )}
                </div>

                {/* Subject */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block text-xs font-medium text-[#D4D4D8]"
                  >
                    Subject <span className="text-[#B6FF4A]">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="Brief overview of your project or inquiry"
                    aria-invalid={Boolean(errors.subject)}
                    className={inputBaseClass}
                    {...register('subject')}
                  />
                  {errors.subject && (
                    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.subject.message}</span>
                    </p>
                  )}
                </div>

                {/* Service Required */}
                <div>
                  <label
                    htmlFor="contact-serviceRequired"
                    className="mb-2 block text-xs font-medium text-[#D4D4D8]"
                  >
                    Service Required <span className="text-[#B6FF4A]">*</span>
                  </label>
                  <select
                    id="contact-serviceRequired"
                    aria-invalid={Boolean(errors.serviceRequired)}
                    className={inputBaseClass}
                    {...register('serviceRequired')}
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option} className="bg-[#121212] text-white">
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.serviceRequired && (
                    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.serviceRequired.message}</span>
                    </p>
                  )}
                </div>

                {/* Project Budget (Optional) */}
                <div>
                  <label
                    htmlFor="contact-projectBudget"
                    className="mb-2 block text-xs font-medium text-[#D4D4D8]"
                  >
                    Project Budget <span className="text-[#71717A]">(Optional)</span>
                  </label>
                  <select
                    id="contact-projectBudget"
                    className={inputBaseClass}
                    {...register('projectBudget')}
                  >
                    {BUDGET_OPTIONS.map((option) => (
                      <option key={option} value={option} className="bg-[#121212] text-white">
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-xs font-medium text-[#D4D4D8]"
                  >
                    Message <span className="text-[#B6FF4A]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Share your goals, timeline, deliverables, or any reference links..."
                    aria-invalid={Boolean(errors.message)}
                    className={`${inputBaseClass} resize-y`}
                    {...register('message')}
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message.message}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Server Feedback Alert */}
              {submitState.status !== 'idle' && (
                <div
                  role={submitState.status === 'error' ? 'alert' : 'status'}
                  className={`mt-6 flex items-start gap-3 rounded-xl border p-4 text-sm ${
                    submitState.status === 'success'
                      ? 'border-[#B6FF4A]/40 bg-[#B6FF4A]/10 text-white'
                      : 'border-rose-500/40 bg-rose-500/10 text-rose-200'
                  }`}
                >
                  {submitState.status === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#B6FF4A]" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" aria-hidden="true" />
                  )}
                  <p className="leading-relaxed">{submitState.message}</p>
                </div>
              )}

              {/* Submit Action */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#71717A]">
                  Protected by server-side validation and spam filtering.
                </p>
                <MagneticButton
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-[#B6FF4A] px-7 py-3 text-sm font-semibold text-[#080808] hover:bg-[#8DFF00] disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </MagneticButton>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
