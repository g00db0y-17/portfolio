import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PROJECTS_DATA,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';
import type { ServiceOptionName } from '../data/services';
import { ResilientImage } from './ResilientImage';
import { cn } from '../lib/utils';

interface PortfolioProps {
  onStartSimilarProject: (service: ServiceOptionName, subject: string) => void;
}

export function Portfolio({ onStartSimilarProject }: PortfolioProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All Projects');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === 'All Projects'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  return (
    <section
      id="portfolio"
      className="relative border-t border-white/10 bg-[#080808] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Heading + Demo Transparency Note */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#B6FF4A]">03. Featured Portfolio</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.1] tracking-[-0.025em] text-white [text-wrap:balance]">
              Selected Works. Creative Impact.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            Curated concept and demo showcases illustrating approach, scope, and tooling — structured in{' '}
            <span className="font-mono text-xs text-white/80">src/data/projects.ts</span> for effortless updates as client work is added.
          </p>
        </motion.div>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter portfolio projects by category"
          className="mb-10 flex flex-wrap items-center gap-2 border-b border-white/10 pb-5"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  'min-h-[40px] rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer',
                  isActive
                    ? 'bg-[#B6FF4A] text-[#080808] font-semibold'
                    : 'bg-[#151515] text-[#A1A1AA] hover:bg-[#1e1e1e] hover:text-white'
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const isWide =
                selectedCategory === 'All Projects' && project.aspect === 'wide';

              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className={cn(
                    'group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#151515] transition-colors duration-200 hover:border-[#B6FF4A]/45',
                    isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                  )}
                >
                  <div>
                    <div
                      className={cn(
                        'relative w-full overflow-hidden bg-[#0c0c0c]',
                        isWide ? 'aspect-[16/9]' : 'aspect-[4/3]'
                      )}
                    >
                      <ResilientImage
                        src={project.thumbnail}
                        alt={project.thumbnailAlt}
                        fallbackTitle={project.title}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151515]/90 via-transparent to-transparent"
                      />
                    </div>

                    <div className="p-6 sm:p-7">
                      {/* Clean Unboxed Metadata */}
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
                        <span className="font-medium text-[#B6FF4A]">{project.category}</span>
                        {project.isDemo && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>Demo Showcase</span>
                          </>
                        )}
                      </div>

                      <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                        {project.shortDescription}
                      </p>

                      <p className="mt-4 text-xs text-[#71717A]">
                        {project.tools.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 sm:px-7 sm:pb-7">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 bg-[#101010] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:border-[#B6FF4A] hover:text-[#B6FF4A] cursor-pointer"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Fullscreen Editorial Project Lightbox Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 sm:p-6"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#121212]"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#080808]">
                <ResilientImage
                  src={activeProject.thumbnail}
                  alt={activeProject.thumbnailAlt}
                  fallbackTitle={activeProject.title}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project preview"
                  className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#080808]/90 text-white hover:border-[#B6FF4A] hover:text-[#B6FF4A] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
                  <span className="font-medium text-[#B6FF4A]">{activeProject.category}</span>
                  {activeProject.isDemo && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>Demo Showcase (Replaceable Placeholder Content)</span>
                    </>
                  )}
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {activeProject.title}
                </h3>

                <p className="mt-4 text-sm leading-[1.75] text-[#D4D4D8] sm:text-base">
                  {activeProject.overview}
                </p>

                <div className="mt-6 border-t border-white/10 pt-6">
                  <h4 className="font-display text-sm font-semibold text-white">
                    Demonstrated Scope &amp; Approach
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {activeProject.scope.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-[#A1A1AA]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B6FF4A]" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-xs text-[#A1A1AA]">
                    <span className="font-medium text-white">Tools &amp; Stack:</span>{' '}
                    {activeProject.tools.join(' · ')}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    className="min-h-[44px] rounded-xl border border-white/15 px-5 py-2.5 text-sm font-medium text-[#A1A1AA] hover:border-white/30 hover:text-white cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const service = activeProject.serviceContactName;
                      const subject = `Project Inquiry: ${activeProject.category}`;
                      setActiveProject(null);
                      onStartSimilarProject(service, subject);
                    }}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#B6FF4A] px-6 py-2.5 text-sm font-semibold text-[#080808] hover:bg-[#8DFF00] cursor-pointer"
                  >
                    <span>Start a Similar Project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
