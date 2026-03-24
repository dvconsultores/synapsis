import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { gsap } from 'gsap';

const Hero = () => {
  const { t } = useTranslation();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  // Neural Network Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle system
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
    }> = [];

    const particleCount = window.innerWidth < 768 ? 40 : 80;
    const connectionDistance = 150;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
      });
    }

    let mouseX = 0;
    let mouseY = 0;
    let isMouseActive = false;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      isMouseActive = true;
      setTimeout(() => {
        isMouseActive = false;
      }, 100);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let animationId: number;
    let frameCount = 0;

    const animate = () => {
      frameCount++;
      // Render every 2nd frame for performance
      if (frameCount % 2 === 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Update and draw particles
        particles.forEach((particle, i) => {
          // Mouse repulsion
          if (isMouseActive) {
            const dx = particle.x - mouseX;
            const dy = particle.y - mouseY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 200) {
              const force = (200 - dist) / 200;
              particle.vx += (dx / dist) * force * 0.5;
              particle.vy += (dy / dist) * force * 0.5;
            }
          }

          // Update position
          particle.x += particle.vx;
          particle.y += particle.vy;

          // Boundary check
          if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
          if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

          // Damping
          particle.vx *= 0.99;
          particle.vy *= 0.99;

          // Draw particle
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(0, 168, 107, 0.6)';
          ctx.fill();

          // Draw connections
          for (let j = i + 1; j < particles.length; j++) {
            const other = particles[j];
            const dx = particle.x - other.x;
            const dy = particle.y - other.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < connectionDistance) {
              const opacity = (1 - dist / connectionDistance) * 0.3;
              ctx.beginPath();
              ctx.moveTo(particle.x, particle.y);
              ctx.lineTo(other.x, other.y);
              ctx.strokeStyle = `rgba(0, 168, 107, ${opacity})`;
              ctx.lineWidth = 0.5;
              ctx.stroke();
            }
          }
        });
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  // GSAP Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Label animation
      tl.fromTo(
        '.hero-label',
        { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
        { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.6 },
        0.3
      );

      // Headline word animation
      tl.fromTo(
        '.hero-headline-word',
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.08 },
        0.4
      );

      // Description
      tl.fromTo(
        '.hero-description',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        0.8
      );

      // CTAs
      tl.fromTo(
        '.hero-cta-primary',
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: 'elastic.out(1, 0.5)' },
        1
      );

      tl.fromTo(
        '.hero-cta-secondary',
        { x: -20, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.4 },
        1.1
      );

      // Trust badge
      tl.fromTo(
        '.hero-trust',
        { opacity: 0 },
        { opacity: 1, duration: 0.4 },
        1.2
      );

      // Visual
      tl.fromTo(
        '.hero-visual',
        { rotateY: 45, scale: 0.7, opacity: 0 },
        { rotateY: 0, scale: 1, opacity: 1, duration: 1 },
        0.6
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const headlineWords = t('hero.headline').split(' ');

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen w-full flex items-center overflow-hidden bg-hero-gradient"
    >
      {/* Neural Network Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-60"
        style={{ zIndex: 0 }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a1628] z-[1]" />

      {/* Content */}
      <div className="relative z-10 w-full px-6 lg:px-12 xl:px-20 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-[1800px] mx-auto">
          {/* Left Column - Text */}
          <div className="flex flex-col gap-6">
            {/* Section Label */}
            <span className="hero-label section-label">
              {t('hero.label')}
            </span>

            {/* Headline */}
            <h1 className="font-montserrat font-extrabold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white leading-tight">
              {headlineWords.map((word, index) => (
                <span
                  key={index}
                  className="hero-headline-word inline-block mr-[0.3em]"
                >
                  {word}
                </span>
              ))}
            </h1>

            {/* Description */}
            <p className="hero-description text-lg lg:text-xl text-gray-300 max-w-xl leading-relaxed">
              {t('hero.description')}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mt-4">
              <button
                onClick={() => scrollToSection('#services')}
                className="hero-cta-primary btn-primary flex items-center gap-2 group"
              >
                {t('hero.primaryCta')}
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => scrollToSection('#contact')}
                className="hero-cta-secondary btn-secondary flex items-center gap-2 group"
              >
                {t('hero.secondaryCta')}
                <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            {/* Trust Badge */}
            <div className="hero-trust flex flex-wrap gap-4 mt-6 text-sm text-gray-400">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#00a86b] rounded-full" />
                {t('hero.trustBadge').split('|')[0]}
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#00d4ff] rounded-full" />
                {t('hero.trustBadge').split('|')[1]}
              </span>
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className="hero-visual hidden lg:flex items-center justify-center perspective-1000">
            <div className="relative w-full max-w-lg preserve-3d animate-float">
              {/* Main Image */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[rgba(0,168,107,0.3)]">
                <img
                  src="/images/hero-visual.jpg"
                  alt="Synapsis Global Network"
                  className="w-full h-auto object-cover"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-transparent to-transparent opacity-60" />
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 rounded-xl bg-[rgba(0,168,107,0.2)] backdrop-blur-sm border border-[rgba(0,168,107,0.3)] flex items-center justify-center animate-float" style={{ animationDelay: '1s' }}>
                <span className="text-3xl font-bold text-[#00a86b]">27+</span>
              </div>

              <div className="absolute -bottom-4 -left-4 px-6 py-4 rounded-xl bg-[rgba(30,58,95,0.9)] backdrop-blur-sm border border-[rgba(0,168,107,0.3)] animate-float" style={{ animationDelay: '2s' }}>
                <span className="text-sm text-gray-300">Proyectos en</span>
                <p className="text-xl font-bold text-white">15+ Países</p>
              </div>

              {/* Glow Effect */}
              <div className="absolute inset-0 -z-10 bg-glow-gradient blur-3xl opacity-50" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a1628] to-transparent z-[2]" />
    </section>
  );
};

export default Hero;
