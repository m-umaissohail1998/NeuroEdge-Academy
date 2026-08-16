
import React, { useEffect, useState, useRef } from 'react';
import { Target, UserPlus, Search, Users, Layout, ShieldCheck, Zap, Sparkles } from 'lucide-react';

const HowToStart: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const steps = [
    { 
      icon: <Target className="w-6 h-6" />, 
      title: "Self-Discovery",
      text: "First, identify your skill or niche.",
      color: "from-[#1E90FF] to-[#0066CC]",
      shadow: "shadow-[0_0_20px_rgba(30,144,255,0.2)]"
    },
    { 
      icon: <UserPlus className="w-6 h-6" />, 
      title: "Digital Presence",
      text: "Create Account on relevant platforms.",
      color: "from-[#00BFFF] to-[#1E90FF]",
      shadow: "shadow-[0_0_20px_rgba(30,191,255,0.2)]"
    },
    { 
      icon: <Search className="w-6 h-6" />, 
      title: "Market Analysis",
      text: "Do thorough research on that skill or niche.",
      color: "from-[#00CC66] to-[#32CD32]",
      shadow: "shadow-[0_0_20px_rgba(0,204,102,0.2)]"
    },
    { 
      icon: <Users className="w-6 h-6" />, 
      title: "Competitor Study",
      text: "Study top freelancer profiles; check their titles, descriptions, and keywords.",
      color: "from-[#32CD32] to-[#00CC66]",
      shadow: "shadow-[0_0_20_rgba(50,205,50,0.2)]"
    },
    { 
      icon: <Layout className="w-6 h-6" />, 
      title: "Portfolio Strategy",
      text: "Analyze their portfolios to understand how they showcase their work.",
      color: "from-[#00CC66] to-[#1E90FF]",
      shadow: "shadow-[0_0_20px_rgba(30,144,255,0.2)]"
    },
  ];

  return (
    <div ref={sectionRef} className="max-w-7xl mx-auto px-6 overflow-hidden lg:overflow-visible">
      <div className="text-center mb-20">
        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-tech tracking-[0.3em] text-[#00CC66] mb-6 uppercase transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <Zap size={12} fill="currentColor" /> The Roadmap to Success
        </div>
        
        {/* Premium Masked Animation for Title */}
        <div className="overflow-hidden mb-6">
          <h2 className={`text-4xl md:text-6xl font-bold font-tech glow-effect transition-all duration-[1200ms] cubic-bezier(0.23, 1, 0.32, 1) ${
            isVisible ? 'translate-y-0 opacity-100 tracking-tight' : 'translate-y-full opacity-0 tracking-[0.2em]'
          }`}>
            HOW TO <span className="bg-gradient-to-r from-[#1E90FF] to-[#00CC66] bg-clip-text text-transparent">START</span> FREELANCING?
          </h2>
        </div>

        <p className={`text-gray-400 max-w-2xl mx-auto font-light leading-relaxed transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          Follow our proven 5-step blueprint to launch your career on professional platforms with maximum impact.
        </p>
      </div>

      <div className="relative mb-24">
        {/* Connection Line (Desktop) */}
        <div className="hidden lg:block absolute top-[45%] left-0 w-full h-0.5 bg-gradient-to-r from-[#1E90FF]/20 via-[#00CC66]/40 to-[#1E90FF]/20 -z-0"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6 relative z-10">
          {steps.map((step, i) => (
            <div 
              key={i} 
              className={`group flex flex-col items-center transition-all duration-700 ease-out`}
              style={{ 
                transitionDelay: `${(i * 150) + 400}ms`,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.95)'
              }}
            >
              {/* Card Container */}
              <div className="w-full relative glass-panel p-6 rounded-[2rem] border border-white/5 bg-[#0a0e27]/60 group-hover:bg-[#0a0e27]/80 group-hover:border-[#1E90FF]/30 transition-all duration-500 hover:-translate-y-2 flex flex-col items-center text-center h-full">
                {/* Step Number Badge */}
                <div className={`absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r ${step.color} text-white font-tech text-xs font-bold shadow-xl z-20 transition-transform group-hover:scale-110`}>
                  STEP 0{i + 1}
                </div>

                {/* Icon Circle */}
                <div className={`mb-6 mt-4 p-4 rounded-2xl bg-white/5 text-[#00CC66] transition-all duration-500 group-hover:scale-110 group-hover:bg-white/10 ${step.shadow}`}>
                  {step.icon}
                </div>

                <h4 className="text-lg font-bold mb-3 font-tech text-white group-hover:text-[#1E90FF] transition-colors">
                  {step.title}
                </h4>
                
                <p className="text-sm text-gray-400 leading-relaxed group-hover:text-gray-200 transition-colors">
                  {step.text}
                </p>

                {/* Decorative Elements */}
                <div className="absolute bottom-4 right-4 opacity-5 group-hover:opacity-10 transition-opacity">
                   <Sparkles size={24} />
                </div>
              </div>

              {/* Mobile Connector Arrow */}
              {i < steps.length - 1 && (
                <div className="lg:hidden my-4 text-gray-700">
                  <div className="w-0.5 h-8 bg-gradient-to-b from-[#1E90FF] to-transparent mx-auto"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Expert Authentication Callout */}
      <div className={`max-w-4xl mx-auto transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        <div className="relative group">
          {/* Animated Glow Border */}
          <div className="absolute -inset-1 bg-gradient-to-r from-[#1E90FF] via-[#00CC66] to-[#1E90FF] rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000 animate-pulse"></div>
          
          <div className="relative p-8 md:p-10 rounded-3xl bg-[#0a0e27] border border-[#00CC66]/40 flex flex-col md:flex-row items-center gap-8 shadow-2xl overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none"></div>
            
            <div className="relative shrink-0 w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-[#00CC66]/20 to-[#1E90FF]/20 rounded-2xl flex items-center justify-center text-[#00CC66]">
              <div className="absolute inset-0 animate-ping opacity-20 bg-[#00CC66] rounded-2xl"></div>
              <ShieldCheck size={48} strokeWidth={1.5} />
            </div>

            <div className="text-center md:text-left relative z-10">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
                 <span className="text-xs font-tech tracking-widest text-[#00CC66] uppercase">Identity & Trust</span>
                 <div className="h-px w-8 bg-[#00CC66]/40"></div>
              </div>
              <h4 className="text-2xl font-bold mb-3 text-white">The Authentication Shield</h4>
              <p className="text-gray-400 leading-relaxed md:text-lg font-light">
                "Complete your <span className="text-white font-medium">identity and payment verification</span> to fully authenticate your account. This builds instant trust with global clients and significantly increases your hireability in a competitive 2027 market."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowToStart;
