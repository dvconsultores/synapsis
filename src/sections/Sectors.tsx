import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Zap, 
  Mountain, 
  Building2, 
  Heart, 
  Cpu, 
  Factory, 
  Truck, 
  Shield 
} from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Sectors = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header
      gsap.fromTo(
        '.sectors-header',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Sector cards with wave stagger
      gsap.fromTo(
        '.sector-card',
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          stagger: {
            each: 0.06,
            from: 'start',
          },
          ease: 'elastic.out(1, 0.5)',
          scrollTrigger: {
            trigger: '.sectors-grid',
            start: 'top 75%',
          },
        }
      );

      // Icons bounce
      gsap.fromTo(
        '.sector-icon',
        { scale: 0 },
        {
          scale: 1,
          duration: 0.6,
          stagger: {
            each: 0.06,
            from: 'start',
          },
          ease: 'elastic.out(1, 0.3)',
          delay: 0.3,
          scrollTrigger: {
            trigger: '.sectors-grid',
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const sectors = t('sectors.items', { returnObjects: true }) as Array<{
    name: string;
    icon: string;
  }>;

  const sectorIcons = [Zap, Mountain, Building2, Heart, Cpu, Factory, Truck, Shield];

  return (
    <section
      id="sectors"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-gradient-to-b from-[#0f172a] to-[#0a1628]"
    >
      {/* Diagonal accent lines */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 -left-20 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-[rgba(0,168,107,0.2)] to-transparent transform rotate-45" />
          <div className="absolute top-40 -left-20 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-[rgba(0,168,107,0.15)] to-transparent transform rotate-45" />
        </div>
      </div>

      <div className="relative z-10 w-full px-6 lg:px-12 xl:px-20">
        <div className="max-w-[1800px] mx-auto">
          {/* Header */}
          <div className="sectors-header text-center max-w-3xl mx-auto mb-16">
            <span className="section-label block mb-4">
              {t('sectors.label')}
            </span>
            <h2 className="font-montserrat font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-6">
              {t('sectors.headline')}
            </h2>
            <p className="text-lg text-gray-300">
              {t('sectors.description')}
            </p>
          </div>

          {/* Sectors Grid */}
          <div className="sectors-grid grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {sectors.map((sector, index) => {
              const Icon = sectorIcons[index];

              return (
                <div
                  key={index}
                  className="sector-card group p-6 lg:p-8 rounded-xl bg-[rgba(30,58,95,0.5)] border border-[rgba(255,255,255,0.05)] hover:bg-[rgba(30,58,95,0.8)] hover:border-[rgba(0,168,107,0.3)] transition-all duration-500 hover:scale-105 cursor-pointer"
                >
                  {/* Icon */}
                  <div className="sector-icon w-12 h-12 lg:w-14 lg:h-14 rounded-lg bg-[rgba(0,168,107,0.1)] flex items-center justify-center mb-4 group-hover:bg-[rgba(0,168,107,0.2)] transition-colors">
                    <Icon className="w-6 h-6 lg:w-7 lg:h-7 text-gray-400 group-hover:text-[#00a86b] transition-colors" />
                  </div>

                  {/* Name */}
                  <h3 className="font-montserrat font-semibold text-sm lg:text-base text-white group-hover:text-[#00d48a] transition-colors">
                    {sector.name}
                  </h3>

                  {/* Hover glow */}
                  <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[rgba(0,168,107,0.1)] to-transparent" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sectors;
