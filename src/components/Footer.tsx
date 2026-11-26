import { ArrowUp } from 'lucide-react';
import { SERVICES_DATA, type ServiceOptionName } from '../data/services';
import {
  CONTACT_EMAIL,
  HOTLINE_NUMBER,
  HOTLINE_TEL_HREF,
  SOCIAL_CHANNELS,
} from '../data/social-links';
import { isSafeExternalUrl, scrollToSection } from '../lib/utils';

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

interface FooterProps {
  onServiceSelect: (service: ServiceOptionName) => void;
}

export function Footer({ onServiceSelect }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="border-t border-white/10 bg-[#080808] pt-16 pb-10">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 pb-14 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              className="font-display text-2xl font-extrabold tracking-tight text-white"
            >
              RAFI<span className="text-[#B6FF4A]">.</span>
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#A1A1AA]">
              Creating Digital Experiences That Matter.
            </p>
            <div className="mt-5 space-y-1.5">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="block text-sm font-medium text-white transition-colors hover:text-[#B6FF4A]"
              >
                {CONTACT_EMAIL}
              </a>
              <a
                href={HOTLINE_TEL_HREF}
                className="block text-sm text-[#A1A1AA] tabular-nums transition-colors hover:text-[#B6FF4A]"
              >
                Hotline: {HOTLINE_NUMBER}
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">Navigation</h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className="text-sm text-[#A1A1AA] transition-colors hover:text-[#B6FF4A]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Services</h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onServiceSelect(service.contactOption)}
                    className="text-sm text-[#A1A1AA] transition-colors hover:text-[#B6FF4A] cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Social</h3>
            <ul className="mt-4 space-y-2.5">
              {SOCIAL_CHANNELS.filter((c) => c.id !== 'email').map((channel) => (
                <li key={channel.id}>
                  {channel.configured && channel.href && isSafeExternalUrl(channel.href) ? (
                    <a
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#A1A1AA] transition-colors hover:text-[#B6FF4A]"
                    >
                      {channel.label}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => scrollToSection('contact')}
                      className="text-sm text-[#71717A] transition-colors hover:text-white cursor-pointer"
                    >
                      {channel.label} (Configure)
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright + Back To Top */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-[#71717A]">
            © {currentYear} Imam Hasan Al Rafi (RAFI). All rights reserved.
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/10 bg-[#151515] px-4 py-2 text-xs font-medium text-white transition-colors hover:border-[#B6FF4A] hover:text-[#B6FF4A] cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
