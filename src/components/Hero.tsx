import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';
import { HeroCanvas } from './HeroCanvas';
import { MagneticButton } from './MagneticButton';
import { ResilientImage } from './ResilientImage';
import { scrollToSection } from '../lib/utils';

interface HeroProps {
  onWorkTogetherClick: () => void;
}

const MARQUEE_ITEMS = [
  'AI Solutions',
  'Video Editing',
  'Digital Marketing',
  'Virtual Assistance',
  'Web Development',
  'Creative Direction',
];

export function Hero({ onWorkTogetherClick }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const { scrollY } = useScroll();
  const portraitParallaxY = useTransform(scrollY, [0, 700], [0, 44]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE_DATA.roles.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#080808] pt-24 pb-0 sm:pt-28 lg:pt-32"
    >
      {/* Subtle architectural radial vignette + film grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_75%_35%,rgba(182,255,74,0.08),transparent_70%)]"
      />
      <div aria-hidden="true" className="bg-grain pointer-events-none absolute inset-0" />

      {/* Lightweight Three.js 3D sculptural kinetic element */}
      <HeroCanvas />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10 pb-14 lg:pb-20">
          {/* Left Column: Primary Typographic Focal Anchor */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              {/* Clean unboxed credibility kicker */}
              <motion.p
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="mb-6 text-sm font-medium text-[#A1A1AA]"
              >
                <span className="text-[#B6FF4A]">Creative Thinking</span>
                <span className="mx-2.5 text-white/25" aria-hidden="true">·</span>
                <span>Digital Execution</span>
                <span className="mx-2.5 text-white/25" aria-hidden="true">·</span>
                <span>Real Impact</span>
              </motion.p>

              {/* Oversized balanced display headline */}
              <motion.h1
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[clamp(2.5rem,5.1vw,4.55rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-white [text-wrap:balance]"
              >
                Turning Creative Ideas Into{' '}
                <span className="text-[#B6FF4A]">Digital Experiences.</span>
              </motion.h1>

              {/* Animated Rotating Professional Role */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7 flex flex-wrap items-center gap-3 border-y border-white/10 py-4"
              >
                <span className="font-mono text-xs text-[#A1A1AA]">Discipline</span>
                <span className="text-white/25" aria-hidden="true">/</span>
                <div className="relative h-7 min-w-[200px] overflow-hidden" aria-live="polite">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={PROFILE_DATA.roles[roleIndex]}
                      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? undefined : { opacity: 0, y: -16 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 flex items-center font-display text-lg font-semibold text-white sm:text-xl"
                    >
                      {PROFILE_DATA.roles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span className="ml-auto hidden font-mono text-xs tabular-nums text-[#A1A1AA] sm:inline">
                  {String(roleIndex + 1).padStart(2, '0')} / {String(PROFILE_DATA.roles.length).padStart(2, '0')}
                </span>
              </motion.div>

              {/* Supporting copy */}
              <motion.p
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 max-w-xl text-base leading-[1.7] text-[#A1A1AA] sm:text-lg"
              >
                {PROFILE_DATA.heroSupport}
              </motion.p>

              {/* Only show availability indicator if explicitly confirmed */}
              {PROFILE_DATA.availabilityConfirmed && (
                <p className="mt-4 text-sm font-medium text-[#B6FF4A]">
                  {PROFILE_DATA.availabilityLabel}
                </p>
              )}

              {/* Primary + Secondary CTAs */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <MagneticButton
                  onClick={() => scrollToSection('portfolio')}
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-[#B6FF4A] px-7 py-3.5 text-sm font-semibold text-[#080808] hover:bg-[#8DFF00]"
                >
                  <span>Explore My Work</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>

                <MagneticButton
                  onClick={onWorkTogetherClick}
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl border border-white/15 bg-[#121212] px-7 py-3.5 text-sm font-semibold text-white hover:border-[#B6FF4A]/60 hover:text-[#B6FF4A]"
                >
                  <span>Let&apos;s Work Together</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
              </motion.div>
            </div>

            {/* Subtle scroll indicator anchored cleanly below hero copy */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-12 hidden items-center gap-4 lg:flex"
            >
              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="group inline-flex items-center gap-3 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-white cursor-pointer"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition-colors group-hover:border-[#B6FF4A] group-hover:text-[#B6FF4A]">
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>Scroll to explore profile &amp; services</span>
              </button>
            </motion.div>
          </div>

          {/* Right Column: Editorial Portrait Frame Matching Height */}
          <motion.div
            style={reducedMotion ? undefined : { y: portraitParallaxY }}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col lg:col-span-5"
          >
            <div className="relative h-[420px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#151515] sm:h-[500px] lg:h-full lg:min-h-[540px]">
              <ResilientImage
                src={PROFILE_DATA.heroPortrait}
                alt="Portrait of Imam Hasan Al Rafi, Creative Digital Professional"
                fallbackTitle="Imam Hasan Al Rafi"
                loading="eager"
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
              {/* Measured bottom contrast scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <p className="font-display text-lg font-bold tracking-tight text-white">
                  {PROFILE_DATA.fullName}
                </p>
                <p className="mt-1 text-xs font-medium text-[#A1A1AA]">
                  {PROFILE_DATA.identity}
                  <span className="mx-2 text-white/30" aria-hidden="true">·</span>
                  <span className="text-[#B6FF4A]">International Digital Services</span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider Ribbon */}
      <div
        aria-hidden="true"
        className="relative z-10 border-y border-white/10 bg-[#101010] py-4 overflow-hidden"
      >
        <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((label, idx) => (
            <div key={`${label}-${idx}`} className="flex items-center gap-10">
              <span className="font-display text-sm font-semibold tracking-wide text-[#A1A1AA]">
                {label}
              </span>
              <span className="text-[#B6FF4A]/70">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
