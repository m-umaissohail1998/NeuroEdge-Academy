
import React, { useState, useEffect, useRef } from 'react';

const About: React.FC = () => {
  const [counts, setCounts] = useState({ bd: 0, ai: 0 });
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      let bdFrame = 0;
      let aiFrame = 0;
      const bdTarget = 5;
      const aiTarget = 3;
      const duration = 2000;
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function: easeOutExpo
        const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        
        setCounts({
          bd: Math.floor(easeProgress * bdTarget),
          ai: Math.floor(easeProgress * aiTarget)
        });

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [isVisible]);

  return (
    <div ref={sectionRef} className={`max-w-7xl mx-auto px-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <div className="relative mb-16">
        <h2 className="text-sm font-tech tracking-[0.4em] uppercase text-gray-500 mb-2">Introduction</h2>
        <h3 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-[#1E90FF] to-[#00CC66] bg-clip-text text-transparent">
          About Muhammad Umais
        </h3>
        <div className="absolute -left-10 top-0 h-full w-1 bg-gradient-to-b from-[#1E90FF] to-[#00CC66] rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Column: Visuals/Stats */}
        <div className="relative flex flex-col gap-6">
          {/* Card 1: Business Development */}
          <div 
            className={`group relative glass-panel p-8 rounded-3xl overflow-hidden border border-white/5 hover:border-[#1E90FF]/30 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
            style={{ transitionDelay: '300ms' }}
          >
            {/* Holographic Scanline */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1E90FF]/10 to-transparent h-1/2 -translate-y-full group-hover:animate-[scanline_3s_linear_infinite] pointer-events-none"></div>
            
            {/* Animated Glow Spot */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#1E90FF]/10 blur-[50px] rounded-full group-hover:scale-150 transition-transform duration-700"></div>

            <div className="relative flex items-center gap-6 z-10">
              <div className="relative">
                <div className="text-7xl font-bold font-tech text-[#1E90FF] drop-shadow-[0_0_15px_rgba(30,144,255,0.3)]">
                  {counts.bd}
                </div>
                <div className="absolute -bottom-1 left-0 w-full h-1 bg-[#1E90FF]/20 rounded-full overflow-hidden">
                   <div className="h-full bg-[#1E90FF] animate-[shimmer_2s_infinite]" style={{ width: '100%' }}></div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-xl font-bold text-white group-hover:text-[#1E90FF] transition-colors">Years Experience</div>
                <div className="text-xs font-tech uppercase tracking-widest text-gray-500">Business Development & Strategy</div>
              </div>
            </div>
          </div>

          {/* Card 2: AI/ML Engineering */}
          <div 
            className={`group relative glass-panel p-8 rounded-3xl overflow-hidden border border-white/5 hover:border-[#00CC66]/30 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
            style={{ transitionDelay: '500ms' }}
          >
            {/* Holographic Scanline */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00CC66]/10 to-transparent h-1/2 -translate-y-full group-hover:animate-[scanline_4s_linear_infinite] pointer-events-none"></div>
            
            {/* Animated Glow Spot */}
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-[#00CC66]/10 blur-[50px] rounded-full group-hover:scale-150 transition-transform duration-700"></div>

            <div className="relative flex items-center gap-6 z-10">
              <div className="relative">
                <div className="text-7xl font-bold font-tech text-[#00CC66] drop-shadow-[0_0_15px_rgba(0,204,102,0.3)]">
                  {counts.ai}
                </div>
                <div className="absolute -bottom-1 left-0 w-full h-1 bg-[#00CC66]/20 rounded-full overflow-hidden">
                   <div className="h-full bg-[#00CC66] animate-[shimmer_2s_infinite_reverse]" style={{ width: '100%' }}></div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-xl font-bold text-white group-hover:text-[#00CC66] transition-colors">Years Expertise</div>
                <div className="text-xs font-tech uppercase tracking-widest text-gray-500">AI / Machine Learning Engineering</div>
              </div>
            </div>
          </div>
          
          {/* Subtle Decorative Geometric Pattern behind cards */}
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-10 pointer-events-none">
            <svg width="100%" height="100%" viewBox="0 0 100 100">
               <circle cx="50" cy="50" r="40" stroke="#1E90FF" strokeWidth="0.5" fill="none" strokeDasharray="2 2" className="animate-[spin_20s_linear_infinite]" />
               <rect x="25" y="25" width="50" height="50" stroke="#00CC66" strokeWidth="0.5" fill="none" strokeDasharray="4 4" className="animate-[spin_30s_linear_infinite_reverse]" />
            </svg>
          </div>
        </div>

        {/* Right Column: Bio */}
        <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
          <p className="reveal active" style={{ transitionDelay: '0.2s' }}>
            My name is <span className="text-white font-bold">Muhammad Umais</span>. I am a Business Developer as well as an AI/ML Engineer. While I have solid expertise in both fields, my experience is particularly strong when it comes to discovering new opportunities and client hunting.
          </p>
          <p className="reveal active" style={{ transitionDelay: '0.4s' }}>
            Specifically, I have 5 years of professional experience as a Business Developer, and 3 years of hands-on experience as an AI/ML Developer. My skill set is diverse and well-rounded, allowing me to bridge the gap between technical innovation and business growth.
          </p>
          <div className="pt-4 flex flex-wrap gap-4 reveal active" style={{ transitionDelay: '0.6s' }}>
             <div className="group px-5 py-2 bg-[#1E90FF]/10 rounded-full border border-[#1E90FF]/30 text-[#1E90FF] text-sm font-tech hover:bg-[#1E90FF]/20 hover:border-[#1E90FF]/60 transition-all cursor-default flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#1E90FF] group-hover:animate-ping"></div>
                STRATEGIC GROWTH
             </div>
             <div className="group px-5 py-2 bg-[#00CC66]/10 rounded-full border border-[#00CC66]/30 text-[#00CC66] text-sm font-tech hover:bg-[#00CC66]/20 hover:border-[#00CC66]/60 transition-all cursor-default flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00CC66] group-hover:animate-ping"></div>
                AI INNOVATION
             </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scanline {
          0% { transform: translateY(-100%); opacity: 0; }
          50% { opacity: 0.5; }
          100% { transform: translateY(200%); opacity: 0; }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}} />
    </div>
  );
};

export default About;
