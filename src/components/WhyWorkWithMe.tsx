import { motion } from 'motion/react';
import { WHY_WORK_WITH_ME } from '../data/skills';

export function WhyWorkWithMe() {
  return (
    <section
      id="why-me"
      className="relative border-t border-white/10 bg-[#101010] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#B6FF4A]">06. Why Work With Me</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.1] tracking-[-0.025em] text-white [text-wrap:balance]">
              Built on Craft, Clarity, and Adaptability.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            A practical balance of creative sensibility and technical reliability tailored for creators, entrepreneurs, and growing teams.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_WORK_WITH_ME.map((item, idx) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group rounded-2xl border border-white/10 bg-[#151515] p-7 transition-[border-color,transform] duration-200 hover:-translate-y-1 hover:border-[#B6FF4A]/45"
            >
              <span className="font-mono text-xs text-[#B6FF4A] tabular-nums">
                {item.number}.
              </span>
              <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-white">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.7] text-[#A1A1AA]">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
