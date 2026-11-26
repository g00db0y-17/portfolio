import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Skills } from './components/Skills';
import { Process } from './components/Process';
import { WhyWorkWithMe } from './components/WhyWorkWithMe';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import type { ServiceOptionName } from './data/services';
import { scrollToSection } from './lib/utils';

export default function App() {
  const [preselectedService, setPreselectedService] = useState<ServiceOptionName | null>(null);
  const [preselectedSubject, setPreselectedSubject] = useState<string | null>(null);
  const [prefillVersion, setPrefillVersion] = useState(0);

  // Dynamically configure canonical URL and og:url based on active origin + pathname
  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    let ogUrlMeta = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.content = canonicalUrl;
  }, []);

  const navigateToContact = (
    service?: ServiceOptionName | null,
    subject?: string | null
  ) => {
    if (service !== undefined) setPreselectedService(service);
    if (subject !== undefined) setPreselectedSubject(subject);
    if (service || subject) setPrefillVersion((v) => v + 1);
    scrollToSection('contact');
    window.setTimeout(() => {
      const nameInput = document.getElementById('contact-fullName');
      nameInput?.focus({ preventScroll: true });
    }, 500);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080808] text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-lg focus:bg-[#B6FF4A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#080808]"
        >
          Skip to main content
        </a>

        <Preloader />
        <CustomCursor />
        <Navbar onHireClick={() => navigateToContact('Multiple Services / Consultation', 'Project Collaboration Inquiry')} />

        <main id="main-content">
          <Hero
            onWorkTogetherClick={() =>
              navigateToContact('Multiple Services / Consultation', "Let's Work Together")
            }
          />
          <About />
          <Services
            onSelectServiceInquiry={(serviceName) =>
              navigateToContact(serviceName, `${serviceName} Inquiry`)
            }
          />
          <Portfolio
            onStartSimilarProject={(serviceName, subject) =>
              navigateToContact(serviceName, subject)
            }
          />
          <Skills />
          <Process />
          <WhyWorkWithMe />
          <Testimonials
            onShareReviewClick={() =>
              navigateToContact('Multiple Services / Consultation', 'Client Testimonial Submission')
            }
          />
          <Contact
            preselectedService={preselectedService}
            preselectedSubject={preselectedSubject}
            prefillVersion={prefillVersion}
          />
        </main>

        <Footer
          onServiceSelect={(serviceName) =>
            navigateToContact(serviceName, `${serviceName} Inquiry`)
          }
        />
      </div>
    </MotionConfig>
  );
}
