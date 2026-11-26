import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Cpu,
  Film,
  TrendingUp,
  X,
} from 'lucide-react';
import { SERVICES_DATA, type ServiceItem, type ServiceOptionName } from '../data/services';
import { ResilientImage } from './ResilientImage';

interface ServicesProps {
  onSelectServiceInquiry: (serviceName: ServiceOptionName) => void;
}

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  switch (name) {
    case 'cpu':
      return <Cpu className="h-5 w-5" aria-hidden="true" />;
    case 'film':
      return <Film className="h-5 w-5" aria-hidden="true" />;
    case 'trending':
      return <TrendingUp className="h-5 w-5" aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase className="h-5 w-5" aria-hidden="true" />;
    case 'code':
      return <Code2 className="h-5 w-5" aria-hidden="true" />;
  }
}

export function Services({ onSelectServiceInquiry }: ServicesProps) {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    if (!activeService) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveService(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeService]);

  return (
    <section
      id="services"
      className="relative border-t border-white/10 bg-[#101010] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#B6FF4A]">02. Services</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.1] tracking-[-0.025em] text-white [text-wrap:balance]">
              Five Disciplines. One Cohesive Digital Partner.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            Explore each service area to review deliverables, platforms, and how we can tailor execution to your goals.
          </p>
        </motion.div>

        {/* Five Interactive Service Cards — Editorial 6-Column Responsive Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-6">
          {SERVICES_DATA.map((service, index) => {
            // First 2 cards span 3 cols each (2-up wide), next 3 span 2 cols each (3-up row)
            const spanClass = index < 2 ? 'md:col-span-3' : 'md:col-span-2';

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.48,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#151515] transition-[border-color,transform] duration-200 hover:-translate-y-1 hover:border-[#B6FF4A]/45 ${spanClass}`}
              >
                <div>
                  {/* Visual Preview Frame */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0c0c0c]">
                    <ResilientImage
                      src={service.visual}
                      alt={service.visualAlt}
                      fallbackTitle={service.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151515] via-[#151515]/25 to-transparent"
                    />
                    <div className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#080808]/85 text-[#B6FF4A]">
                      <ServiceIcon name={service.iconName} />
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7">
                    <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                      <span className="font-mono text-[#B6FF4A] tabular-nums">
                        Service {service.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{service.shortTag}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-white">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-[1.7] text-[#A1A1AA]">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Card Footer Interaction */}
                <div className="px-6 pb-6 pt-2 sm:px-7 sm:pb-7">
                  <button
                    type="button"
                    onClick={() => setActiveService(service)}
                    className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-white transition-colors duration-150 group-hover:text-[#B6FF4A] cursor-pointer"
                  >
                    <span>Explore Service</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 sm:p-6"
            onClick={() => setActiveService(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#121212]"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#080808]">
                <ResilientImage
                  src={activeService.visual}
                  alt={activeService.visualAlt}
                  fallbackTitle={activeService.title}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/30 to-transparent"
                />
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  aria-label="Close service details"
                  className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#080808]/90 text-white hover:border-[#B6FF4A] hover:text-[#B6FF4A] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                  <span className="font-mono text-[#B6FF4A]">Service {activeService.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeService.shortTag}</span>
                </div>

                <h3
                  id="service-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {activeService.title}
                </h3>

                <p className="mt-3 text-sm leading-[1.75] text-[#D4D4D8] sm:text-base">
                  {activeService.extendedOverview}
                </p>

                <div className="mt-7 border-t border-white/10 pt-6">
                  <h4 className="font-display text-sm font-semibold text-white">
                    What&apos;s Included
                  </h4>
                  <ul className="mt-3.5 space-y-2.5">
                    {activeService.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#A1A1AA]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B6FF4A]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-xs text-[#A1A1AA]">
                    <span className="font-medium text-white">Core Tools:</span>{' '}
                    {activeService.tools.join(' · ')}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveService(null)}
                    className="min-h-[44px] rounded-xl border border-white/15 px-5 py-2.5 text-sm font-medium text-[#A1A1AA] hover:border-white/30 hover:text-white cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const targetService = activeService.contactOption;
                      setActiveService(null);
                      onSelectServiceInquiry(targetService);
                    }}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#B6FF4A] px-6 py-2.5 text-sm font-semibold text-[#080808] hover:bg-[#8DFF00] cursor-pointer"
                  >
                    <span>Discuss {activeService.title}</span>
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
