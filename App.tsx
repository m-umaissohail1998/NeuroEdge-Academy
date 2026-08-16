
import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import About from './components/About.tsx';
import Freelancing from './components/Freelancing.tsx';
import ClientHunting from './components/ClientHunting.tsx';
import HowToStart from './components/HowToStart.tsx';
import Proposals from './components/Proposals.tsx';
import WinningStructure from './components/WinningStructure.tsx';
import BDvsSales from './components/BDvsSales.tsx';
import JobSamples from './components/JobSamples.tsx';
import Tools from './components/Tools.tsx';
import MasterClasses from './components/MasterClasses.tsx';
import ThankYou from './components/ThankYou.tsx';
import Footer from './components/Footer.tsx';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'freelancing', 'methods', 'start', 'proposals', 'structure', 'bdvssales', 'jobs', 'tools', 'masterclasses', 'thankyou'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-[#0a0e27] min-h-screen selection:bg-[#1E90FF] selection:text-white">
      <Navbar activeSection={activeSection} />
      
      <main>
        <section id="home">
          <Hero />
        </section>
        
        <section id="about" className="py-20 md:py-32">
          <About />
        </section>
        
        <section id="freelancing" className="py-20 md:py-32 bg-gradient-to-b from-[#0a0e27] to-[#001f3f]">
          <Freelancing />
        </section>
        
        <section id="methods" className="py-20 md:py-32">
          <ClientHunting />
        </section>
        
        <section id="start" className="py-20 md:py-32 bg-gradient-to-br from-[#0a0e27] via-[#051a0d] to-[#0a0e27]">
          <HowToStart />
        </section>
        
        <section id="proposals" className="py-20 md:py-32">
          <Proposals />
        </section>
        
        <section id="structure" className="py-20 md:py-32 bg-[#1E90FF]/5">
          <WinningStructure />
        </section>
        
        <section id="bdvssales" className="py-20 md:py-32">
          <BDvsSales />
        </section>
        
        <section id="jobs" className="py-20 md:py-32 bg-[#00CC66]/5">
          <JobSamples />
        </section>

        <section id="tools" className="py-20 md:py-32">
          <Tools />
        </section>

        <section id="masterclasses" className="py-20 md:py-32 bg-gradient-to-t from-[#050814] to-transparent">
          <MasterClasses />
        </section>

        <section id="thankyou" className="py-20 md:py-32 border-t border-white/5">
          <ThankYou />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;