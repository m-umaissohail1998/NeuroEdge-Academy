
import React, { useEffect, useState, useRef } from 'react';
import { Anchor, Zap, Gift, MessageCircle, ChevronRight, ShieldCheck, Sparkles } from 'lucide-react';

const WinningStructure: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const steps = [
    { 
      title: "HOOK", 
      icon: <Anchor />, 
      text: "Start by showing that I clearly understand what the client needs",
      detail: "Mirror the client's language to build instant rapport.",
      color: "from-[#1E90FF] to-[#0066CC]",
      glow: "rgba(30, 144, 255, 0.4)"
    },
    { 
      title: "PROBLEM & SOLUTION", 
      icon: <Zap />, 
      text: "Talk about the client's need in a simple way, and show that I have good experience handling both backend and frontend tasks",
      detail: "Connect specific technical skills to their pain points.",
      color: "from-[#00CC66] to-[#32CD32]",
      glow: "rgba(0, 204, 102, 0.4)"
    },
    { 
      title: "MICRO-OFFER", 
      icon: <Gift />, 
      text: "Add a personal touch to show I'm thinking about what will make things easier for the client",
      detail: "Provide a 'low-risk' bonus like a free UI audit.",
      color: "from-[#1E90FF] to-[#00CC66]",
      glow: "rgba(30, 144, 255, 0.3)"
    },
    { 
      title: "CTA", 
      icon: <MessageCircle />, 
      text: "End with a soft, friendly call to action inviting the client to connect and talk further",
      detail: "Suggest a quick 5-minute chat to brainstorm.",
      color: "from-[#00CC66] to-[#1E90FF]",
      glow: "rgba(0, 204, 102, 0.3)"
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="max-w-7xl mx-auto px-6 overflow-hidden lg:overflow-visible">
      <div className="text-center mb-20">
        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-tech tracking-[0.2em] text-[#00CC66] mb-6 uppercase transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <Sparkles size={12} /> Optimization Strategy
        </div>

        {/* Premium Masked Animation for Title */}
        <div className="overflow-hidden mb-6">
          <h2 className={`text-4xl md:text-6xl font-bold font-tech tracking-tight uppercase glow-effect transition-all duration-[1200ms] cubic-bezier(0.23, 1, 0.32, 1) ${
            isVisible ? 'translate-y-0 opacity-100 tracking-tight' : 'translate-y-full opacity-0 tracking-[0.2em]'
          }`}>
            PROPOSAL <span className="bg-gradient-to-r from-[#1E90FF] to-[#00CC66] bg-clip-text text-transparent">WINNING</span> STRUCTURE
          </h2>
        </div>

        <p className={`text-gray-400 max-w-2xl mx-auto font-light leading-relaxed transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          The 4-step framework designed to convert high-value prospects into long-term clients in the 2027 digital economy.
        </p>
      </div>

      <div className="relative flex flex-col lg:flex-row items-stretch justify-between gap-12 lg:gap-6">
        {/* SVG Background Path (Desktop) */}
        <svg className="hidden lg:block absolute top-[45%] left-0 w-full h-20 -z-10 pointer-events-none" viewBox="0 0 1000 100" fill="none">
          <path 
            d="M50 50 Q 250 10, 500 50 T 950 50" 
            stroke="url(#pathGrad)" 
            strokeWidth="2" 
            strokeDasharray="10 5"
            className={`${isVisible ? 'animate-draw' : ''}`}
          />
          <defs>
            <linearGradient id="pathGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1E90FF" />
              <stop offset="100%" stopColor="#00CC66" />
            </linearGradient>
          </defs>
        </svg>

        {steps.map((step, i) => (
          <div 
            key={i} 
            className={`flex-1 relative group transition-all duration-700`}
            style={{ 
              transitionDelay: `${(i * 200) + 400}ms`,
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(60px)'
            }}
          >
            {/* Connection Arrow (Mobile) */}
            {i > 0 && <div className="lg:hidden absolute -top-8 left-1/2 -translate-x-1/2 text-gray-700 animate-bounce">
              <ChevronRight size={24} className="rotate-90" />
            </div>}

            <div className="h-full glass-panel p-8 rounded-[2.5rem] border border-white/5 bg-[#0a0e27]/40 relative overflow-hidden transition-all duration-500 hover:scale-[1.03] hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col">
              {/* Scanline Effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent h-1/2 -translate-y-full group-hover:translate-y-[200%] transition-transform duration-[1.5s] ease-in-out pointer-events-none"></div>
              
              {/* Step Marker */}
              <div className={`absolute top-0 right-10 w-16 h-12 bg-gradient-to-b ${step.color} rounded-b-2xl flex items-center justify-center font-tech text-white text-xs font-black shadow-lg opacity-80 group-hover:opacity-100 transition-opacity`}>
                STEP 0{i + 1}
              </div>

              <div className="mb-8 flex items-center justify-center lg:justify-start">
                <div 
                  className={`p-4 rounded-2xl bg-white/5 text-white transition-all duration-500 group-hover:scale-110`}
                  style={{ boxShadow: `0 0 20px ${step.glow}` }}
                >
                  {React.cloneElement(step.icon as React.ReactElement, { size: 32 })}
                </div>
              </div>

              <div className="flex-grow">
                <h4 className={`text-2xl font-bold mb-4 font-tech tracking-wide transition-colors duration-300 group-hover:text-white`}>
                  {step.title}
                </h4>
                <p className="text-gray-300 text-base leading-relaxed mb-6">
                  {step.text}
                </p>
              </div>

              <div className="mt-auto pt-6 border-t border-white/10">
                <div className="flex items-start gap-3">
                  <ShieldCheck size={18} className="text-[#00CC66] shrink-0 mt-1" />
                  <p className="text-sm text-gray-500 italic leading-snug">
                    <span className="text-[#00CC66] not-italic font-bold">Pro-Tip:</span> {step.detail}
                  </p>
                </div>
              </div>

              {/* Card Accent Glow */}
              <div 
                className="absolute -bottom-10 -left-10 w-32 h-32 blur-[60px] opacity-0 group-hover:opacity-30 transition-opacity duration-700 rounded-full"
                style={{ backgroundColor: step.glow }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Footer */}
      <div className={`mt-20 p-8 glass-panel rounded-3xl border border-[#1E90FF]/20 text-center transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100' : 'opacity-0 translate-y-10'}`}>
        <p className="text-xl text-gray-300 italic">
          "The secret to a winning proposal is not explaining what <span className="text-white font-bold">you can do</span>, but showing how <span className="text-[#00CC66] font-bold">their life improves</span> after hiring you."
        </p>
      </div>
    </div>
  );
};

export default WinningStructure;
