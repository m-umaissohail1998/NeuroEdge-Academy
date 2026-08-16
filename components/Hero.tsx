
import React, { useEffect, useState } from 'react';
import { LogoSVG } from '../constants.tsx';
import { ChevronDown, Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; size: number; delay: number }[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const newParticles = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      delay: Math.random() * 5
    }));
    setParticles(newParticles);
    setTimeout(() => setLoaded(true), 100);
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050814]">
      {/* Cyber Grid Background */}
      <div className="absolute inset-0 grid-pattern opacity-10"></div>
      <div className="absolute inset-0 bg-gradient-to-br from-[#1E90FF]/10 via-transparent to-[#00CC66]/10 opacity-60"></div>
      <div className="scanline-effect"></div>
      
      {/* Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full bg-[#1E90FF]/30 animate-pulse"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: `${p.delay}s`,
            }}
          ></div>
        ))}
      </div>

      {/* Floating Blobs */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-[#1E90FF]/10 blur-[100px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-[#00CC66]/10 blur-[100px] rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <div className={`flex justify-center mb-10 transition-all duration-1000 ${loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>
          <div className="relative animate-float">
            <LogoSVG className="w-24 h-24 md:w-32 md:h-32 drop-shadow-[0_0_30px_rgba(30,144,255,0.4)]" />
            <div className="absolute -top-4 -right-4">
              <Sparkles className="text-[#00CC66] animate-pulse" size={24} />
            </div>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="overflow-hidden">
            <h1 className={`text-4xl md:text-8xl font-black mb-2 font-tech leading-[1.1] transition-all duration-[1500ms] ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
              CAREER <span className="text-white">DEVELOPMENT</span>
            </h1>
          </div>
          <div className="overflow-hidden">
            <h1 className={`text-3xl md:text-7xl font-bold mb-6 font-tech tracking-tight transition-all duration-[1500ms] delay-300 ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
              WITH <span className="bg-gradient-to-r from-[#1E90FF] to-[#00CC66] bg-clip-text text-transparent glow-effect">FREELANCING 2027</span>
            </h1>
          </div>
        </div>
        
        <p className={`text-lg md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto font-light tracking-wide transition-all duration-1000 delay-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          Engineering global opportunities using AI-driven strategies and strategic business development.
        </p>

        <div className={`flex flex-col items-center gap-6 mb-12 transition-all duration-1000 delay-1000 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
          <div className="flex items-center gap-4">
            <div className="h-px w-8 bg-[#1E90FF]/30"></div>
            <p className="text-[10px] font-tech tracking-[0.4em] uppercase text-gray-500">
              Founder: Muhammad Umais
            </p>
            <div className="h-px w-8 bg-[#00CC66]/30"></div>
          </div>
          
          <button 
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-12 py-5 bg-transparent font-tech text-xs font-bold uppercase tracking-[0.2em] text-white rounded-2xl overflow-hidden transition-all duration-300 hover:scale-105"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#1E90FF] to-[#00CC66] opacity-90"></div>
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <span className="relative z-10 flex items-center gap-2">
              Initialize Exploration <ChevronDown size={14} className="group-hover:translate-y-1 transition-transform" />
            </span>
            <div className="absolute -inset-1 bg-gradient-to-r from-[#1E90FF] to-[#00CC66] rounded-2xl blur-lg opacity-40 group-hover:opacity-75 transition-opacity duration-300"></div>
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
        <div className="w-px h-12 bg-gradient-to-b from-[#1E90FF] to-transparent animate-bounce"></div>
      </div>
    </div>
  );
};

export default Hero;