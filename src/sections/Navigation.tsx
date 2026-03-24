import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X, Globe } from 'lucide-react';
import { gsap } from 'gsap';

const Navigation = () => {
  const { t, i18n } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Initial animation
    gsap.fromTo(
      '.nav-logo',
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.6, ease: 'power3.out' }
    );

    gsap.fromTo(
      '.nav-link',
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.4, stagger: 0.1, ease: 'power3.out', delay: 0.1 }
    );

    gsap.fromTo(
      '.nav-cta',
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.5)', delay: 0.4 }
    );
  }, []);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'es' ? 'en' : 'es';
    i18n.changeLanguage(newLang);
  };

  const navLinks = [
    { key: 'home', href: '#hero' },
    { key: 'about', href: '#about' },
    { key: 'services', href: '#services' },
    { key: 'sectors', href: '#sectors' },
    { key: 'experience', href: '#experience' },
    { key: 'contact', href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[rgba(10,22,40,0.95)] backdrop-blur-xl border-b border-[rgba(0,168,107,0.2)]'
          : 'bg-transparent'
      }`}
      style={{ height: isScrolled ? '64px' : '80px' }}
    >
      <div className="w-full h-full px-6 lg:px-12 xl:px-20 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('#hero');
          }}
          className="nav-logo flex items-center gap-3 group"
        >
          <div className="relative w-10 h-10 flex items-center justify-center">
            <svg viewBox="0 0 40 40" className="w-full h-full">
              <defs>
                <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00a86b" />
                  <stop offset="100%" stopColor="#00d4ff" />
                </linearGradient>
              </defs>
              {/* Hexagon shape */}
              <polygon
                points="20,2 36,11 36,29 20,38 4,29 4,11"
                fill="none"
                stroke="url(#logoGradient)"
                strokeWidth="2"
                className="transition-all duration-300 group-hover:stroke-[#00d48a]"
              />
              {/* Inner connections */}
              <circle cx="20" cy="20" r="4" fill="#00a86b" className="transition-all duration-300 group-hover:fill-[#00d48a]" />
              <line x1="20" y1="20" x2="20" y2="8" stroke="#00a86b" strokeWidth="1.5" />
              <line x1="20" y1="20" x2="31" y2="26" stroke="#00a86b" strokeWidth="1.5" />
              <line x1="20" y1="20" x2="9" y2="26" stroke="#00a86b" strokeWidth="1.5" />
            </svg>
          </div>
          <span className="font-montserrat font-bold text-lg text-white hidden sm:block">
            SYNAPSIS
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.key}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(link.href);
              }}
              className="nav-link relative text-sm font-medium text-gray-300 hover:text-white transition-colors duration-300 group"
            >
              {t(`nav.${link.key}`)}
              <span className="absolute -bottom-1 left-1/2 w-0 h-0.5 bg-[#00a86b] transition-all duration-300 group-hover:w-full group-hover:left-0" />
            </a>
          ))}
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="nav-link flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-[rgba(255,255,255,0.1)] transition-all duration-300"
          >
            <Globe className="w-4 h-4" />
            <span className="uppercase">{i18n.language === 'es' ? 'ES' : 'EN'}</span>
          </button>

          {/* CTA Button */}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#contact');
            }}
            className="nav-cta hidden md:inline-flex px-6 py-2.5 bg-[#00a86b] text-white text-sm font-semibold rounded-lg hover:bg-[#00d48a] hover:scale-105 hover:shadow-[0_10px_40px_rgba(0,168,107,0.4)] transition-all duration-300"
          >
            {t('nav.cta')}
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-white hover:text-[#00a86b] transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[64px] bg-[rgba(10,22,40,0.98)] backdrop-blur-xl border-b border-[rgba(0,168,107,0.2)] transition-all duration-500 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="px-6 py-8 flex flex-col gap-4">
          {navLinks.map((link, index) => (
            <a
              key={link.key}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(link.href);
              }}
              className="text-lg font-medium text-gray-300 hover:text-[#00a86b] transition-colors py-2"
              style={{
                animationDelay: `${index * 50}ms`,
              }}
            >
              {t(`nav.${link.key}`)}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#contact');
            }}
            className="mt-4 px-6 py-3 bg-[#00a86b] text-white text-center font-semibold rounded-lg hover:bg-[#00d48a] transition-colors"
          >
            {t('nav.cta')}
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
