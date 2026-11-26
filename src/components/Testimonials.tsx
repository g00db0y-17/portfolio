import { motion } from 'motion/react';
import { ArrowUpRight, Quote } from 'lucide-react';
import {
  TESTIMONIAL_PLACEHOLDER_SLOTS,
  VERIFIED_TESTIMONIALS,
} from '../data/testimonials';

interface TestimonialsProps {
  onShareReviewClick: () => void;
}

export function Testimonials({ onShareReviewClick }: TestimonialsProps) {
  const hasVerified = VERIFIED_TESTIMONIALS.length > 0;

  return (
    <section
      id="testimonials"
      className="relative border-t border-white/10 bg-[#080808] py-24 sm:py-28 lg:py-32"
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
            <p className="font-mono text-xs text-[#B6FF4A]">07. Testimonials</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.1] tracking-[-0.025em] text-white [text-wrap:balance]">
              Client Perspectives.
            </h2>
          </div>

          <button
            type="button"
            onClick={onShareReviewClick}
            className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-xl border border-white/15 bg-[#151515] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#B6FF4A] hover:text-[#B6FF4A] md:self-auto cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Submit Client Feedback</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </motion.div>

        {hasVerified ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {VERIFIED_TESTIMONIALS.map((item, idx) => (
              <motion.blockquote
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#151515] p-7"
              >
                <div>
                  <Quote className="h-5 w-5 text-[#B6FF4A]" aria-hidden="true" />
                  <p className="mt-4 text-sm leading-[1.75] text-[#E4E4E7]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-6 border-t border-white/10 pt-4">
                  <p className="font-display text-sm font-semibold text-white">
                    {item.clientName}
                  </p>
                  <p className="mt-0.5 text-xs text-[#A1A1AA]">
                    {item.role}, {item.organization} · {item.service}
                  </p>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIAL_PLACEHOLDER_SLOTS.map((slot, idx) => (
              <motion.div
                key={slot.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col justify-between rounded-2xl border border-dashed border-white/15 bg-[#111111] p-7"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
                    <span className="font-mono text-[#B6FF4A]">Slot {slot.slotIndex}</span>
                    <span>Awaiting Verified Review</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {slot.category}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {slot.promptNote}
                  </p>
                </div>
                <p className="mt-6 border-t border-white/10 pt-4 font-mono text-[11px] text-[#71717A]">
                  Structured in src/data/testimonials.ts
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
