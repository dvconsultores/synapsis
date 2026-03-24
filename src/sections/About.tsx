import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section label
      gsap.fromTo(
        '.about-label',
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Headline words
      gsap.fromTo(
        '.about-headline-word',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );

      // Paragraphs
      gsap.fromTo(
        '.about-paragraph',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Highlight box
      gsap.fromTo(
        '.about-highlight',
        { scale: 0.95, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: 'elastic.out(1, 0.5)',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
          },
        }
      );

      // Stats cards
      gsap.fromTo(
        '.stat-card',
        { y: 60, opacity: 0, rotateX: 15 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Counter animation
  useEffect(() => {
    const counters = document.querySelectorAll('.counter-value');
    
    counters.forEach((counter) => {
      const target = parseInt(counter.getAttribute('data-target') || '0');
      const suffix = counter.getAttribute('data-suffix') || '';
      
      ScrollTrigger.create({
        trigger: counter,
        start: 'top 85%',
        onEnter: () => {
          gsap.fromTo(
            counter,
            { innerText: 0 },
            {
              innerText: target,
              duration: 2,
              ease: 'power2.out',
              snap: { innerText: 1 },
              onUpdate: function() {
                const value = Math.round(parseFloat(counter.textContent || '0'));
                counter.textContent = value + suffix;
              },
            }
          );
        },
        once: true,
      });
    });
  }, []);

  const headlineWords = t('about.headline').split(' ');

  const stats = [
    { key: 'years', target: 27, suffix: '+' },
    { key: 'countries', target: 15, suffix: '+' },
    { key: 'projects', target: 2.5, suffix: 'B+', isDecimal: true },
    { key: 'platforms', target: 6, suffix: '' },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-[#0f172a]"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,168,107,0.1)_0%,transparent_50%)]" />

      <div className="relative z-10 w-full px-6 lg:px-12 xl:px-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 max-w-[1800px] mx-auto">
          {/* Left Column - Content */}
          <div className="flex flex-col gap-6">
            {/* Section Label */}
            <span className="about-label section-label">
              {t('about.label')}
            </span>

            {/* Headline */}
            <h2 className="font-montserrat font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
              {headlineWords.map((word, index) => (
                <span
                  key={index}
                  className="about-headline-word inline-block mr-[0.3em]"
                >
                  {word}
                </span>
              ))}
            </h2>

            {/* Paragraphs */}
            <p className="about-paragraph text-lg text-gray-300 leading-relaxed">
              {t('about.paragraph1')}
            </p>

            <p className="about-paragraph text-lg text-gray-300 leading-relaxed">
              {t('about.paragraph2')}
            </p>

            {/* Highlight Box */}
            <div className="about-highlight mt-4 p-6 rounded-xl bg-[rgba(0,168,107,0.1)] border border-[rgba(0,168,107,0.3)]">
              <p className="text-[#00a86b] font-semibold">
                {t('about.highlight')}
              </p>
            </div>
          </div>

          {/* Right Column - Stats */}
          <div ref={statsRef} className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div
                key={stat.key}
                className="stat-card p-6 lg:p-8 rounded-2xl bg-card-gradient border border-[rgba(0,168,107,0.2)] hover:border-[#00a86b] transition-all duration-500 hover:-translate-y-2 hover:shadow-card-hover group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <span
                  className="counter-value block text-4xl lg:text-5xl xl:text-6xl font-extrabold text-[#00a86b] mb-2 group-hover:text-[#00d48a] transition-colors"
                  data-target={stat.isDecimal ? 2.5 : stat.target}
                  data-suffix={stat.suffix}
                >
                  0{stat.suffix}
                </span>
                <span className="text-sm lg:text-base text-gray-400">
                  {t(`about.stats.${stat.key}.label`)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative accent line */}
      <div className="absolute left-0 top-1/2 w-1 h-32 -translate-y-1/2 bg-gradient-to-b from-transparent via-[#00a86b] to-transparent opacity-50" />
    </section>
  );
};

export default About;
