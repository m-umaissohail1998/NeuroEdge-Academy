
import React, { useEffect, useState, useRef } from 'react';
import { Target, Search, Users, Briefcase, Award } from 'lucide-react';

const Freelancing: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const features = [
    { 
      title: "Work on Your Own Terms", 
      icon: <Target className="text-[#1E90FF]" />, 
      text: "Schedule your work around your life, not the other way around.",
      colorClass: "hover:shadow-[0_0_30px_rgba(30,144,255,0.25)] hover:border-[#1E90FF]/50",
      accent: "#1E90FF"
    },
    { 
      title: "Choose Your Projects", 
      icon: <Briefcase className="text-[#00CC66]" />, 
      text: "Work only on tasks that spark your interest and grow your skills.",
      colorClass: "hover:shadow-[0_0_30px_rgba(0,204,102,0.25)] hover:border-[#00CC66]/50",
      accent: "#00CC66"
    },
    { 
      title: "Earn from Anywhere", 
      icon: <Award className="text-[#1E90FF]" />, 
      text: "Your office is wherever there is an internet connection.",
      colorClass: "hover:shadow-[0_0_30px_rgba(30,144,255,0.25)] hover:border-[#1E90FF]/50",
      accent: "#1E90FF"
    },
    { 
      title: "Be Your Own Boss", 
      icon: <Users className="text-[#00CC66]" />, 
      text: "Lead your career trajectory without corporate hierarchy.",
      colorClass: "hover:shadow-[0_0_30px_rgba(0,204,102,0.25)] hover:border-[#00CC66]/50",
      accent: "#00CC66"
    },
  ];

  return (
    <div ref={sectionRef} className="max-w-7xl mx-auto px-6">
      <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        {/* Animated Title */}
        <h2 className={`text-4xl md:text-5xl font-bold mb-8 font-tech glow-effect transition-all duration-[1200ms] cubic-bezier(0.22, 1, 0.36, 1) ${
          isVisible ? 'opacity-100 translate-y-0 tracking-tight' : 'opacity-0 translate-y-10 tracking-[0.15em]'
        }`}>
          WHAT IS FREELANCING?
        </h2>
        
        {/* Central Card: Optimized for extreme sharpness and clarity */}
        <div className="max-w-3xl mx-auto relative">
          {/* Subtle outer glow that doesn't affect text sharpness */}
          <div className="absolute -inset-2 bg-gradient-to-r from-[#1E90FF]/20 to-[#00CC66]/20 rounded-[2rem] blur-2xl opacity-40"></div>
          
          <div className="relative glass-panel p-10 rounded-3xl shadow-2xl border-t-2 border-t-[#1E90FF]/40 border-l-2 border-l-[#00CC66]/30 bg-[#0a0e27]/90">
            <p className="text-xl md:text-2xl text-white leading-relaxed font-normal antialiased">
              <span className="text-[#1E90FF] font-bold italic">"Freelancing</span> is a way of working where you are your own boss. You offer your skills or services to different clients or companies. There's no fixed job; you choose <span className="text-[#00CC66] font-bold">when and what</span> to work on. It gives you freedom, flexibility, and the chance to earn from anywhere."
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {features.map((f, i) => (
          <div 
            key={i} 
            className={`group relative glass-panel p-8 rounded-2xl transition-all duration-500 hover:-translate-y-3 hover:scale-[1.02] overflow-hidden shadow-lg border border-white/10 ${f.colorClass}`}
            style={{ 
              transitionDelay: `${i * 100}ms`,
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'none' : i % 2 === 0 ? 'translateX(-30px)' : 'translateX(30px)'
            }}
          >
            {/* Background Hover Glow Spot */}
            <div 
              className="absolute -top-10 -right-10 w-32 h-32 blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-full"
              style={{ backgroundColor: f.accent }}
            ></div>

            <div className="absolute top-0 right-0 p-4 opacity-5 transform group-hover:scale-125 group-hover:rotate-12 transition-transform duration-500">
              {React.cloneElement(f.icon as React.ReactElement, { size: 48 })}
            </div>

            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-white/5 rounded-xl group-hover:scale-110 group-hover:bg-white/10 transition-all duration-300">
                {f.icon}
              </div>
              <h4 className="text-xl font-bold group-hover:text-white transition-colors duration-300">
                {f.title}
              </h4>
            </div>

            <p className="text-gray-400 group-hover:text-gray-200 transition-colors duration-300 leading-relaxed relative z-10">
              {f.text}
            </p>

            {/* Bottom Glow Line */}
            <div 
              className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-current to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ color: f.accent }}
            ></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Freelancing;
