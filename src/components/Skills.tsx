import { useState } from 'react';
import { motion } from 'motion/react';
import { SKILLS_DATA } from '../data/skills';
import { cn } from '../lib/utils';

export function Skills() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>('all');

  const visibleCategories =
    activeCategoryId === 'all'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((category) => category.id === activeCategoryId);

  return (
    <section
      id="skills"
      className="relative border-t border-white/10 bg-[#101010] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#B6FF4A]">04. Skills &amp; Tools</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.1] tracking-[-0.025em] text-white [text-wrap:balance]">
              The Stack Behind Every Deliverable.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            Modern creative suites, AI workflows, marketing platforms, and frontend frameworks used in day-to-day execution.
          </p>
        </motion.div>

        {/* Interactive Category Filter */}
        <div
          role="tablist"
          aria-label="Filter skills and tools by discipline"
          className="mb-12 flex flex-wrap items-center gap-2 border-b border-white/10 pb-5"
        >
          <button
            role="tab"
            type="button"
            aria-selected={activeCategoryId === 'all'}
            onClick={() => setActiveCategoryId('all')}
            className={cn(
              'min-h-[40px] rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer',
              activeCategoryId === 'all'
                ? 'bg-[#B6FF4A] text-[#080808] font-semibold'
                : 'bg-[#151515] text-[#A1A1AA] hover:bg-[#1e1e1e] hover:text-white'
            )}
          >
            All Disciplines
          </button>
          {SKILLS_DATA.map((cat) => {
            const isActive = activeCategoryId === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategoryId(cat.id)}
                className={cn(
                  'min-h-[40px] rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer',
                  isActive
                    ? 'bg-[#B6FF4A] text-[#080808] font-semibold'
                    : 'bg-[#151515] text-[#A1A1AA] hover:bg-[#1e1e1e] hover:text-white'
                )}
              >
                {cat.title}
              </button>
            );
          })}
        </div>

        {/* Skills Categories List */}
        <div className="space-y-12">
          {visibleCategories.map((category, categoryIdx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: categoryIdx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8"
            >
              {/* Category Header Column */}
              <div className="lg:col-span-4">
                <p className="font-mono text-xs text-[#B6FF4A] tabular-nums">
                  {String(categoryIdx + 1).padStart(2, '0')} / {category.tools.length} Tools
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  {category.summary}
                </p>
              </div>

              {/* Interactive Tool Cards Column */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
                {category.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="group flex items-center gap-4 rounded-xl border border-white/10 bg-[#151515] p-4 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#B6FF4A]/45"
                  >
                    <div
                      aria-hidden="true"
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0d0d0d] font-mono text-xs font-semibold tracking-tight text-[#B6FF4A] transition-colors duration-200 group-hover:border-[#B6FF4A]/50 group-hover:bg-[#B6FF4A] group-hover:text-[#080808]"
                    >
                      {tool.monogram}
                    </div>
                    <div className="min-w-0">
                      <h4 className="truncate font-display text-base font-semibold text-white">
                        {tool.name}
                      </h4>
                      <p className="mt-0.5 truncate text-xs text-[#A1A1AA]">
                        {tool.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
