import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Certifications } from './components/Certifications';
import { CVSection } from './components/CVSection';
import { Projects } from './components/Projects';
import { Testimonials } from './components/Testimonials';
import { Skills } from './components/Skills';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    // Set dark mode by default
    document.documentElement.classList.add('dark');

    // Smooth scroll behavior
    const handleScroll = () => {
      const sections = ['hero', 'certifications', 'cv', 'projects', 'testimonials', 'skills'];
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-blue-950">
      <Header activeSection={activeSection} />
      
      <main className="relative">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <Hero />
          <Certifications />
          <CVSection />
          <Projects />
          <Testimonials />
          <Skills />
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}