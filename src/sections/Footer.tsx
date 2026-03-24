import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Linkedin, Twitter, Youtube } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const { t } = useTranslation();
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Logo
      gsap.fromTo(
        '.footer-logo',
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
          },
        }
      );

      // Columns
      gsap.fromTo(
        '.footer-column',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 85%',
          },
        }
      );

      // Social icons
      gsap.fromTo(
        '.social-icon',
        { scale: 0 },
        {
          scale: 1,
          duration: 0.4,
          stagger: 0.1,
          ease: 'elastic.out(1, 0.5)',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 80%',
          },
        }
      );

      // Bottom bar
      gsap.fromTo(
        '.footer-bottom',
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.footer-bottom',
            start: 'top 95%',
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const serviceLinks = [
    { label: 'Strategic Value Chain', href: '#services' },
    { label: 'Regulatory & Compliance', href: '#services' },
    { label: 'Digital Intelligence', href: '#services' },
    { label: 'Binational Operations', href: '#services' },
  ];

  const sectorLinks = [
    { label: 'Energía & Hidrocarburos', href: '#sectors' },
    { label: 'Minería', href: '#sectors' },
    { label: 'Infraestructura', href: '#sectors' },
    { label: 'Salud', href: '#sectors' },
  ];

  return (
    <footer
      ref={footerRef}
      className="relative w-full bg-[#070d17] border-t border-[rgba(0,168,107,0.2)]"
    >
      <div className="w-full px-6 lg:px-12 xl:px-20 py-16 lg:py-20">
        <div className="max-w-[1800px] mx-auto">
          {/* Main Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            {/* Brand Column */}
            <div className="footer-column lg:col-span-1">
              <a
                href="#hero"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#hero');
                }}
                className="footer-logo inline-flex items-center gap-3 mb-6"
              >
                <div className="relative w-10 h-10 flex items-center justify-center">
                  <svg viewBox="0 0 40 40" className="w-full h-full">
                    <defs>
                      <linearGradient id="footerLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#00a86b" />
                        <stop offset="100%" stopColor="#00d4ff" />
                      </linearGradient>
                    </defs>
                    <polygon
                      points="20,2 36,11 36,29 20,38 4,29 4,11"
                      fill="none"
                      stroke="url(#footerLogoGradient)"
                      strokeWidth="2"
                    />
                    <circle cx="20" cy="20" r="4" fill="#00a86b" />
                    <line x1="20" y1="20" x2="20" y2="8" stroke="#00a86b" strokeWidth="1.5" />
                    <line x1="20" y1="20" x2="31" y2="26" stroke="#00a86b" strokeWidth="1.5" />
                    <line x1="20" y1="20" x2="9" y2="26" stroke="#00a86b" strokeWidth="1.5" />
                  </svg>
                </div>
                <span className="font-montserrat font-bold text-lg text-white">
                  SYNAPSIS
                </span>
              </a>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {t('footer.tagline')}
              </p>

              {/* Social Links */}
              <div className="flex gap-3">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon w-10 h-10 rounded-lg bg-[rgba(255,255,255,0.05)] flex items-center justify-center text-gray-400 hover:bg-[rgba(0,168,107,0.2)] hover:text-[#00a86b] transition-all duration-300 hover:scale-110"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon w-10 h-10 rounded-lg bg-[rgba(255,255,255,0.05)] flex items-center justify-center text-gray-400 hover:bg-[rgba(0,168,107,0.2)] hover:text-[#00a86b] transition-all duration-300 hover:scale-110"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon w-10 h-10 rounded-lg bg-[rgba(255,255,255,0.05)] flex items-center justify-center text-gray-400 hover:bg-[rgba(0,168,107,0.2)] hover:text-[#00a86b] transition-all duration-300 hover:scale-110"
                >
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Services Column */}
            <div className="footer-column">
              <h4 className="font-montserrat font-semibold text-white mb-6">
                {t('footer.services')}
              </h4>
              <ul className="space-y-3">
                {serviceLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }}
                      className="text-gray-400 text-sm hover:text-[#00a86b] transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sectors Column */}
            <div className="footer-column">
              <h4 className="font-montserrat font-semibold text-white mb-6">
                {t('footer.sectors')}
              </h4>
              <ul className="space-y-3">
                {sectorLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }}
                      className="text-gray-400 text-sm hover:text-[#00a86b] transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Column */}
            <div className="footer-column">
              <h4 className="font-montserrat font-semibold text-white mb-6">
                {t('footer.contact')}
              </h4>
              <ul className="space-y-4">
                <li className="text-gray-400 text-sm">
                  {t('contact.info.address')}
                </li>
                <li>
                  <a
                    href={`tel:${t('contact.info.phone').replace(/\D/g, '')}`}
                    className="text-gray-400 text-sm hover:text-[#00a86b] transition-colors"
                  >
                    {t('contact.info.phone')}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${t('contact.info.email')}`}
                    className="text-gray-400 text-sm hover:text-[#00a86b] transition-colors"
                  >
                    {t('contact.info.email')}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="footer-bottom mt-12 pt-8 border-t border-[rgba(255,255,255,0.05)] flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm text-center sm:text-left">
              {t('footer.copyright')}
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-gray-500 text-sm hover:text-[#00a86b] transition-colors"
              >
                {t('footer.privacy')}
              </a>
              <a
                href="#"
                className="text-gray-500 text-sm hover:text-[#00a86b] transition-colors"
              >
                {t('footer.terms')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
