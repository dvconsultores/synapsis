import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// i18n
import './i18n';

// Sections
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import Sectors from './sections/Sectors';
import Experience from './sections/Experience';
import WhyUs from './sections/WhyUs';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Configure ScrollTrigger defaults
    ScrollTrigger.defaults({
      toggleActions: 'play none none none',
    });

    // Refresh ScrollTrigger on load
    ScrollTrigger.refresh();

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0a1628] overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <ScrollProgressBar />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main>
        <Hero />
        <About />
        <Services />
        <Sectors />
        <Experience />
        <WhyUs />
        <Contact />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

// Scroll Progress Bar Component
function ScrollProgressBar() {
  useEffect(() => {
    const progressBar = document.querySelector('.scroll-progress-bar') as HTMLElement;
    if (!progressBar) return;

    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      progressBar.style.width = `${progress}%`;
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-1 z-[1001] bg-transparent">
      <div 
        className="scroll-progress-bar h-full bg-gradient-to-r from-[#00a86b] to-[#00d4ff] transition-all duration-100"
        style={{ width: '0%' }}
      />
    </div>
  );
}

export default App;
