import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Download, FileText, Printer, X } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';
import { SKILLS_DATA } from '../data/skills';
import { SERVICES_DATA } from '../data/services';
import { CONTACT_EMAIL, HOTLINE_NUMBER } from '../data/social-links';
import { ResilientImage } from './ResilientImage';
import { MagneticButton } from './MagneticButton';

export function About() {
  const [cvModalOpen, setCvModalOpen] = useState(false);

  useEffect(() => {
    if (!cvModalOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setCvModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cvModalOpen]);

  const handleDownloadTextCv = () => {
    if (PROFILE_DATA.customCvPdfUrl) {
      const link = document.createElement('a');
      link.href = PROFILE_DATA.customCvPdfUrl;
      link.download = 'Imam-Hasan-Al-Rafi-CV.pdf';
      link.click();
      return;
    }

    const lines = [
      'IMAM HASAN AL RAFI (RAFI.)',
      'Creative Digital Professional',
      `Email: ${CONTACT_EMAIL}`,
      `Hotline: ${HOTLINE_NUMBER}`,
      '',
      'PROFILE SUMMARY',
      ...PROFILE_DATA.aboutParagraphs,
      '',
      'CORE SERVICES',
      ...SERVICES_DATA.map((s) => `- ${s.title}: ${s.description}`),
      '',
      'SKILLS & TOOLS',
      ...SKILLS_DATA.map(
        (cat) => `- ${cat.title}: ${cat.tools.map((t) => t.name).join(', ')}`
      ),
      '',
      'HIGHLIGHTS',
      ...PROFILE_DATA.highlights.map((h) => `- ${h}`),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Imam-Hasan-Al-Rafi-CV.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="about" className="relative bg-[#080808] py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 max-w-2xl"
        >
          <p className="font-mono text-xs text-[#B6FF4A]">01. About Me</p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.1] tracking-[-0.025em] text-white [text-wrap:balance]">
            {PROFILE_DATA.aboutTitle}
          </h2>
        </motion.div>

        {/* Balanced 2-Column Editorial Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-[420px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#151515] sm:h-[480px] lg:h-full">
              <ResilientImage
                src={PROFILE_DATA.aboutPortrait}
                alt="Imam Hasan Al Rafi standing outdoors in a black button-down shirt"
                fallbackTitle="Imam Hasan Al Rafi"
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="font-mono text-xs text-[#B6FF4A]">Imam Hasan Al Rafi</p>
                <p className="mt-1 text-sm text-white/90">
                  Creativity · Technology · Practical Strategy
                </p>
              </div>
            </div>
          </motion.div>

          {/* Biography & Highlights Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <div className="space-y-5 text-base leading-[1.75] text-[#D4D4D8] sm:text-[17px]">
                {PROFILE_DATA.aboutParagraphs.map((paragraph, index) => (
                  <p key={index} className={index === 0 ? 'text-white font-medium' : ''}>
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Professional Highlights */}
              <div className="mt-9 border-t border-white/10 pt-8">
                <h3 className="font-display text-lg font-semibold text-white">
                  Professional Highlights
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {PROFILE_DATA.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#A1A1AA]"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[#B6FF4A]"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CV Action Bar */}
            <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-white/10 pt-8">
              <MagneticButton
                onClick={() => setCvModalOpen(true)}
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-xl bg-[#B6FF4A] px-6 py-3 text-sm font-semibold text-[#080808] hover:bg-[#8DFF00]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </MagneticButton>

              {PROFILE_DATA.verifiedYearsExperience && (
                <p className="text-sm text-[#A1A1AA]">
                  Verified Experience:{' '}
                  <span className="font-semibold text-white">
                    {PROFILE_DATA.verifiedYearsExperience}
                  </span>
                </p>
              )}
            </div>
          </motion.div>
        </div>

        {/* Verified Factual Overview Strip (Full-width row below split) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid grid-cols-1 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#101010] sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          {PROFILE_DATA.verifiedMetrics.map((metric) => (
            <div key={metric.label} className="p-6 sm:p-8">
              <p className="font-display text-3xl font-extrabold tracking-tight text-[#B6FF4A] tabular-nums sm:text-4xl">
                {metric.value}
              </p>
              <p className="mt-2 font-display text-base font-semibold text-white">
                {metric.label}
              </p>
              <p className="mt-1 text-sm text-[#A1A1AA]">{metric.detail}</p>
            </div>
          ))}
        </motion.div>

        {/* Practice & Experience Timeline */}
        <div className="mt-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                Practice &amp; Discipline Focus
              </h3>
              <p className="mt-1.5 text-sm text-[#A1A1AA]">
                Multidisciplinary experience across creative production, AI systems, marketing, and web engineering.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {PROFILE_DATA.practiceTimeline.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-white/10 bg-[#151515] p-6 transition-colors duration-200 hover:border-white/20"
              >
                <div className="flex items-center justify-between gap-4 text-xs text-[#A1A1AA]">
                  <span className="font-mono text-[#B6FF4A]">{item.phase}</span>
                  <span>{item.focus}</span>
                </div>
                <h4 className="mt-3 font-display text-lg font-semibold text-white">
                  {item.role}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* CV Preview & Download Modal */}
      <AnimatePresence>
        {cvModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cv-modal-title"
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 sm:p-6"
            onClick={() => setCvModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#121212] p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="font-mono text-xs text-[#B6FF4A]">Curriculum Vitae Summary</p>
                  <h3 id="cv-modal-title" className="mt-1 font-display text-2xl font-bold text-white">
                    {PROFILE_DATA.fullName}
                  </h3>
                  <p className="mt-1 text-sm text-[#A1A1AA]">
                    {PROFILE_DATA.identity} · {CONTACT_EMAIL} · Hotline: {HOTLINE_NUMBER}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setCvModalOpen(false)}
                  aria-label="Close CV preview"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#181818] text-white hover:border-white/30 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-6 text-sm text-[#D4D4D8]">
                <div>
                  <h4 className="font-display text-base font-semibold text-white">Profile</h4>
                  <p className="mt-2 leading-relaxed text-[#A1A1AA]">
                    {PROFILE_DATA.aboutParagraphs.join(' ')}
                  </p>
                </div>

                <div>
                  <h4 className="font-display text-base font-semibold text-white">
                    Core Services
                  </h4>
                  <ul className="mt-2 space-y-2 text-[#A1A1AA]">
                    {SERVICES_DATA.map((service) => (
                      <li key={service.id}>
                        <span className="font-medium text-white">{service.title}:</span>{' '}
                        {service.description}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display text-base font-semibold text-white">
                    Tools &amp; Platforms
                  </h4>
                  <div className="mt-2 space-y-1.5 text-[#A1A1AA]">
                    {SKILLS_DATA.map((cat) => (
                      <p key={cat.id}>
                        <span className="font-medium text-white">{cat.title}:</span>{' '}
                        {cat.tools.map((t) => t.name).join(' · ')}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-[#181818] px-4 py-2 text-sm font-medium text-white hover:border-white/30 cursor-pointer"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadTextCv}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#B6FF4A] px-5 py-2 text-sm font-semibold text-[#080808] hover:bg-[#8DFF00] cursor-pointer"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Download CV File</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
