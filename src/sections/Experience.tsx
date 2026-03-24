import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, TrendingUp, ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header
      gsap.fromTo(
        '.experience-header',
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

      // Project cards
      gsap.fromTo(
        '.project-card',
        { x: -100, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.projects-grid',
            start: 'top 75%',
          },
        }
      );

      // Project images scale reveal
      gsap.fromTo(
        '.project-image',
        { scale: 1.2, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.projects-grid',
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const projects = t('experience.projects', { returnObjects: true }) as Array<{
    title: string;
    location: string;
    value: string;
    description: string;
    impact: string;
  }>;

  const projectImages = [
    '/images/project-canal.jpg',
    '/images/project-medico.jpg',
    '/images/project-hidro.jpg',
  ];

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-[#0a1628]"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(0,168,107,0.05)_0%,transparent_50%)]" />

      <div className="relative z-10 w-full px-6 lg:px-12 xl:px-20">
        <div className="max-w-[1800px] mx-auto">
          {/* Header */}
          <div className="experience-header text-center max-w-3xl mx-auto mb-16">
            <span className="section-label block mb-4">
              {t('experience.label')}
            </span>
            <h2 className="font-montserrat font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-6">
              {t('experience.headline')}
            </h2>
            <p className="text-lg text-gray-300">
              {t('experience.description')}
            </p>
          </div>

          {/* Projects Grid */}
          <div className="projects-grid grid lg:grid-cols-3 gap-6 lg:gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="project-card group relative rounded-2xl overflow-hidden bg-card-gradient border border-[rgba(0,168,107,0.2)] hover:border-[#00a86b] transition-all duration-500 hover:-translate-y-3 hover:shadow-card-hover"
              >
                {/* Image */}
                <div className="relative h-56 lg:h-64 overflow-hidden">
                  <img
                    src={projectImages[index]}
                    alt={project.title}
                    className="project-image w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-[rgba(10,22,40,0.5)] to-transparent" />
                  
                  {/* Value badge */}
                  <div className="absolute top-4 right-4 px-4 py-2 rounded-lg bg-[rgba(0,168,107,0.9)] backdrop-blur-sm">
                    <span className="font-montserrat font-bold text-white">{project.value}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Location */}
                  <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
                    <MapPin className="w-4 h-4 text-[#00a86b]" />
                    {project.location}
                  </div>

                  {/* Title */}
                  <h3 className="font-montserrat font-bold text-xl text-white mb-3 group-hover:text-[#00d48a] transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Impact */}
                  <div className="flex items-center gap-2 text-sm text-[#00a86b]">
                    <TrendingUp className="w-4 h-4" />
                    {project.impact}
                  </div>

                  {/* View more link */}
                  <div className="mt-4 pt-4 border-t border-[rgba(255,255,255,0.1)] flex items-center gap-2 text-[#00a86b] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-sm font-medium">Ver detalles</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
