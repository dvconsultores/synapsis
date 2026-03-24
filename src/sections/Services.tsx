import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Network, 
  ShieldCheck, 
  Cpu, 
  Globe, 
  Boxes, 
  Leaf,
  ArrowRight
} from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header
      gsap.fromTo(
        '.services-header',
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

      // Cards with 3D flip
      gsap.fromTo(
        '.service-card-item',
        { rotateY: -90, opacity: 0 },
        {
          rotateY: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.services-grid',
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const platforms = t('services.platforms', { returnObjects: true }) as Array<{
    title: string;
    description: string;
    features: string[];
  }>;

  const platformIcons = [Network, ShieldCheck, Cpu, Globe, Boxes, Leaf];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-[#0a1628]"
    >
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,168,107,0.05)_0%,transparent_70%)]" />

      <div className="relative z-10 w-full px-6 lg:px-12 xl:px-20">
        <div className="max-w-[1800px] mx-auto">
          {/* Header */}
          <div className="services-header text-center max-w-3xl mx-auto mb-16">
            <span className="section-label block mb-4">
              {t('services.label')}
            </span>
            <h2 className="font-montserrat font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-6">
              {t('services.headline')}
            </h2>
            <p className="text-lg text-gray-300">
              {t('services.description')}
            </p>
          </div>

          {/* Services Grid */}
          <div className="services-grid grid md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-1000">
            {platforms.map((platform, index) => {
              const Icon = platformIcons[index];
              const isHovered = hoveredCard === index;

              return (
                <div
                  key={index}
                  className="service-card-item preserve-3d"
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => setHoveredCard(null)}
                  style={{
                    transform: isHovered
                      ? 'translateY(-8px) scale(1.02)'
                      : 'translateY(0) scale(1)',
                    transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <div className="h-full p-8 rounded-2xl bg-card-gradient border border-[rgba(0,168,107,0.2)] hover:border-[#00a86b] transition-all duration-500 group">
                    {/* Icon */}
                    <div className="w-14 h-14 rounded-xl bg-[rgba(0,168,107,0.1)] border border-[rgba(0,168,107,0.3)] flex items-center justify-center mb-6 group-hover:bg-[rgba(0,168,107,0.2)] group-hover:border-[#00a86b] transition-all duration-300">
                      <Icon className="w-7 h-7 text-[#00a86b] group-hover:text-[#00d48a] transition-colors" />
                    </div>

                    {/* Title */}
                    <h3 className="font-montserrat font-bold text-xl text-white mb-4 group-hover:text-[#00d48a] transition-colors">
                      {platform.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-400 mb-6 leading-relaxed">
                      {platform.description}
                    </p>

                    {/* Features */}
                    <ul className="space-y-2">
                      {platform.features.map((feature, fIndex) => (
                        <li
                          key={fIndex}
                          className="flex items-center gap-2 text-sm text-gray-300"
                        >
                          <span className="w-1.5 h-1.5 bg-[#00a86b] rounded-full" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    {/* Arrow indicator */}
                    <div className="mt-6 flex items-center gap-2 text-[#00a86b] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-sm font-medium">Ver más</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-[rgba(0,168,107,0.03)] rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-48 h-48 bg-[rgba(0,212,255,0.03)] rounded-full blur-3xl" />
    </section>
  );
};

export default Services;
