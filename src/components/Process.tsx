import { motion } from 'motion/react';
import { WORK_PROCESS_STEPS } from '../data/skills';

export function Process() {
  return (
    <section
      id="process"
      className="relative border-t border-white/10 bg-[#080808] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 max-w-2xl"
        >
          <p className="font-mono text-xs text-[#B6FF4A]">05. Work Process</p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.1] tracking-[-0.025em] text-white [text-wrap:balance]">
            From Idea to Execution.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Every collaboration follows a clear, four-phase cadence designed to eliminate guesswork and deliver polished results.
          </p>
        </motion.div>

        {/* Horizontal Timeline on Desktop, Vertical Connected Timeline on Mobile */}
        <div className="relative">
          {/* Desktop horizontal connector hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-6 right-6 top-7 hidden h-px bg-gradient-to-r from-[#B6FF4A]/60 via-white/15 to-white/10 lg:block"
          />

          {/* Mobile vertical connector hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-8 left-7 top-7 w-px bg-gradient-to-b from-[#B6FF4A]/60 via-white/15 to-white/10 lg:hidden"
          />

          <ol className="grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-6">
            {WORK_PROCESS_STEPS.map((step, index) => (
              <motion.li
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative flex items-start gap-5 lg:flex-col lg:gap-6"
              >
                {/* Step Node */}
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-[#151515] font-mono text-sm font-semibold text-[#B6FF4A] tabular-nums">
                  {step.number}
                </div>

                {/* Step Content Card */}
                <div className="flex-1 rounded-2xl border border-white/10 bg-[#151515] p-6 transition-colors duration-200 hover:border-white/20 lg:w-full">
                  <p className="font-mono text-xs text-[#A1A1AA]">Step {step.number}</p>
                  <h3 className="mt-2 font-display text-xl font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {step.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
