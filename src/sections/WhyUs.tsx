import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Check } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const WhyUs = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left content
      gsap.fromTo(
        '.whyus-left',
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Differentiator items
      gsap.fromTo(
        '.differentiator-item',
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.differentiators-list',
            start: 'top 75%',
          },
        }
      );

      // Check icons draw
      gsap.fromTo(
        '.check-icon',
        { scale: 0 },
        {
          scale: 1,
          duration: 0.4,
          stagger: 0.12,
          ease: 'elastic.out(1, 0.5)',
          delay: 0.3,
          scrollTrigger: {
            trigger: '.differentiators-list',
            start: 'top 75%',
          },
        }
      );

      // Number badges
      gsap.fromTo(
        '.number-badge',
        { scale: 0, color: '#ffffff' },
        {
          scale: 1,
          color: '#00a86b',
          duration: 0.4,
          stagger: 0.12,
          ease: 'elastic.out(1, 0.5)',
          delay: 0.15,
          scrollTrigger: {
            trigger: '.differentiators-list',
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const items = t('whyUs.items', { returnObjects: true }) as Array<{
    title: string;
    description: string;
  }>;

  return (
    <section
      id="whyus"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-[#0f172a]"
    >
      {/* Diagonal accent lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-0 w-[800px] h-[1px] bg-gradient-to-l from-transparent via-[rgba(0,168,107,0.15)] to-transparent transform rotate-12" />
        <div className="absolute top-1/3 right-0 w-[600px] h-[1px] bg-gradient-to-l from-transparent via-[rgba(0,212,255,0.1)] to-transparent transform -rotate-6" />
      </div>

      <div className="relative z-10 w-full px-6 lg:px-12 xl:px-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 max-w-[1800px] mx-auto">
          {/* Left Column - Header */}
          <div className="whyus-left flex flex-col gap-6 lg:sticky lg:top-32 lg:self-start">
            <span className="section-label">
              {t('whyUs.label')}
            </span>
            <h2 className="font-montserrat font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
              {t('whyUs.headline')}
            </h2>
            <p className="text-lg text-gray-300">
              Nuestros diferenciadores estratégicos nos posicionan como el aliado ideal para proyectos complejos que requieren precisión, cumplimiento y resultados medibles.
            </p>

            {/* Decorative element */}
            <div className="hidden lg:block mt-8">
              <div className="w-24 h-1 bg-gradient-to-r from-[#00a86b] to-[#00d4ff] rounded-full" />
            </div>
          </div>

          {/* Right Column - Differentiators List */}
          <div className="differentiators-list flex flex-col gap-6">
            {items.map((item, index) => (
              <div
                key={index}
                className="differentiator-item group relative p-6 rounded-xl bg-[rgba(30,58,95,0.3)] border border-[rgba(255,255,255,0.05)] hover:bg-[rgba(30,58,95,0.5)] hover:border-[rgba(0,168,107,0.3)] transition-all duration-500"
              >
                <div className="flex gap-4">
                  {/* Number and Check */}
                  <div className="flex-shrink-0 flex flex-col items-center">
                    <div className="number-badge w-10 h-10 rounded-full bg-[rgba(0,168,107,0.1)] border border-[rgba(0,168,107,0.3)] flex items-center justify-center font-montserrat font-bold text-lg group-hover:bg-[rgba(0,168,107,0.2)] transition-colors">
                      {index + 1}
                    </div>
                    <div className="check-icon mt-2 w-6 h-6 rounded-full bg-[#00a86b] flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="font-montserrat font-bold text-xl text-white mb-2 group-hover:text-[#00d48a] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Hover glow */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[rgba(0,168,107,0.05)] to-transparent" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
