
import React, { useState, useEffect, useRef } from 'react';
import { 
  Heart, 
  ArrowUp, 
  Linkedin, 
  Mail, 
  Facebook, 
  MessageCircle, 
  Sparkles,
  Award,
  BookOpen,
  Send,
  Zap,
  Globe,
  ShieldCheck,
  Cpu,
  Fingerprint
} from 'lucide-react';

const ThankYou: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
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

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { 
      icon: <Linkedin size={18} />, 
      label: "LinkedIn", 
      tooltip: "Professional Profile",
      description: "Network & Updates",
      href: "https://www.linkedin.com/in/m-umais-sohail-396377284/", 
      color: "group-hover:text-[#0077B5] group-hover:bg-[#0077B5]/10" 
    },
    { 
      icon: <Facebook size={18} />, 
      label: "Facebook", 
      tooltip: "Academy Page",
      description: "Community Events",
      href: "https://www.facebook.com/neuroedgesolutions", 
      color: "group-hover:text-[#1877F2] group-hover:bg-[#1877F2]/10" 
    },
    { 
      icon: <MessageCircle size={18} />, 
      label: "WhatsApp", 
      tooltip: "Direct Contact",
      description: "Instant Query",
      href: "https://wa.me/923111764098", 
      color: "group-hover:text-[#25D366] group-hover:bg-[#25D366]/10" 
    },
    { 
      icon: <Mail size={18} />, 
      label: "Email", 
      tooltip: "Official Mail",
      description: "B2B Enquiries",
      href: "https://mail.google.com/mail/?view=cm&fs=1&to=solutionsneuroedge@gmail.com", 
      color: "group-hover:text-[#00CC66] group-hover:bg-[#00CC66]/10" 
    },
  ];

  const visionPoints = [
    { icon: <Zap size={14} />, text: "Accelerated Learning" },
    { icon: <Globe size={14} />, text: "Global Opportunity" },
    { icon: <ShieldCheck size={14} />, text: "Blockchain Verified" }
  ];

  return (
    <div ref={sectionRef} className="max-w-7xl mx-auto px-6 py-20 relative overflow-hidden lg:overflow-visible">
      {/* Background Decorative Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-5xl -z-10 opacity-30 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E90FF]/20 via-transparent to-[#00CC66]/20 blur-[120px] rounded-full animate-pulse"></div>
      </div>

      <div className="text-center mb-20">
        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-tech tracking-[0.3em] text-[#1E90FF] mb-6 uppercase transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <Heart size={12} className="fill-[#1E90FF] animate-pulse" /> Mission Completion
        </div>

        <div className="overflow-hidden mb-6">
          <h2 className={`text-4xl md:text-7xl font-bold font-tech tracking-tight uppercase glow-effect transition-all duration-[1200ms] cubic-bezier(0.23, 1, 0.32, 1) ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
          }`}>
            THANK <span className="bg-gradient-to-r from-[#1E90FF] to-[#00CC66] bg-clip-text text-transparent">YOU</span> FOR JOINING US
          </h2>
        </div>
        <p className={`text-gray-500 font-tech text-xs uppercase tracking-[0.5em] transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          The future of your career begins now
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Founder's Digital ID Card */}
        <div 
          className={`lg:col-span-8 glass-panel p-1 rounded-[2.5rem] border border-white/5 relative overflow-hidden transition-all duration-1000 delay-300 shadow-2xl ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="relative z-10 bg-[#0a0e27]/90 rounded-[2.4rem] p-8 md:p-12 h-full flex flex-col border border-white/5">
            {/* ID Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
               <div className="flex items-center gap-6">
                  <div className="relative group/avatar">
                     <div className="absolute -inset-2 bg-gradient-to-r from-[#1E90FF] to-[#00CC66] rounded-2xl blur opacity-20 group-hover/avatar:opacity-60 transition duration-500"></div>
                     <div className="relative w-24 h-24 rounded-2xl bg-gradient-to-br from-[#1E90FF] to-[#00CC66] p-0.5 shadow-xl transition-transform duration-500 group-hover/avatar:rotate-3">
                        <div className="w-full h-full rounded-[1.1rem] bg-[#050814] flex items-center justify-center text-white relative overflow-hidden">
                           <img 
                              src="https://i.pinimg.com/736x/f8/a0/38/f8a038b7492b8732089f69299ce046c8.jpg" 
                              alt="Muhammad Umais" 
                              className="w-full h-full object-cover relative z-10"
                           />
                           <div className="absolute inset-0 grid-pattern opacity-30"></div>
                        </div>
                     </div>
                     <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-[#00CC66] border-4 border-[#0a0e27] flex items-center justify-center animate-pulse z-20">
                        <ShieldCheck size={14} className="text-white" />
                     </div>
                  </div>
                  <div>
                     <h3 className="text-2xl font-bold font-tech text-white uppercase tracking-tight">Muhammad Umais</h3>
                     <div className="flex items-center gap-2 mt-1">
                        <span className="w-2 h-2 rounded-full bg-[#00CC66] animate-pulse"></span>
                        <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-tech">Verified Academy Founder</p>
                     </div>
                  </div>
               </div>
               
               <div className="flex flex-col items-end gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/10 font-tech">
                  <span className="text-[8px] text-gray-600 uppercase tracking-widest">Digital Auth ID</span>
                  <span className="text-xs text-white">#NE-FOUNDER-2027</span>
               </div>
            </div>

            <blockquote className="relative text-xl md:text-3xl text-gray-200 leading-relaxed font-light mb-12 italic group">
              <span className="absolute -top-6 -left-4 text-6xl text-white/5 font-serif select-none">"</span>
              "My mission at <span className="text-[#1E90FF] font-bold">NeuroEdge</span> is to bridge the gap between technical expertise and commercial dominance. This guide is your first step toward <span className="text-[#00CC66] font-bold">professional sovereignty</span>. Remember: Adaptability is the only currency that never devalues."
              <span className="absolute -bottom-10 right-4 text-6xl text-white/5 font-serif select-none">"</span>
            </blockquote>

            <div className="mt-auto flex flex-wrap items-center gap-6 pt-8 border-t border-white/5">
               {visionPoints.map((point, idx) => (
                 <div key={idx} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5">
                    <span className="text-[#00CC66]">{point.icon}</span>
                    <span className="text-[9px] font-tech text-gray-400 uppercase tracking-widest">{point.text}</span>
                 </div>
               ))}
               
               <div className="ml-auto flex items-center gap-3">
                  <div className="text-right">
                     <p className="text-[9px] font-tech text-gray-600 uppercase tracking-tighter">Auth Signature</p>
                     <p className="text-sm font-tech text-white italic tracking-widest">M. Umais</p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-500">
                     <Fingerprint size={20} />
                  </div>
               </div>
            </div>
          </div>

          {/* Holographic Decorations */}
          <div className="absolute -bottom-20 -right-20 opacity-[0.03] pointer-events-none group-hover:opacity-[0.07] transition-opacity duration-1000">
             <Cpu size={400} />
          </div>
          <div className="absolute top-1/2 left-0 w-1 h-32 bg-gradient-to-b from-transparent via-[#1E90FF] to-transparent -translate-y-1/2"></div>
        </div>

        {/* Right: Connectivity Dashboard */}
        <div className={`lg:col-span-4 flex flex-col gap-6 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
          {/* Social Hub */}
          <div className="glass-panel p-8 rounded-[2.5rem] border border-white/5 flex-grow flex flex-col bg-[#0a0e27]/40">
            <h4 className="text-xs font-tech text-gray-500 uppercase tracking-[0.3em] mb-8 flex items-center justify-between">
               Professional Hub <Sparkles size={12} className="text-[#00CC66]" />
            </h4>
            
            <div className="flex flex-col gap-4">
               {socialLinks.map((item, i) => (
                 <a 
                   key={i}
                   href={item.href} 
                   target="_blank"
                   rel="noopener noreferrer"
                   className="group relative flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all duration-300"
                 >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-white/5 text-gray-400 transition-all duration-500 ${item.color}`}>
                       {item.icon}
                    </div>
                    <div>
                       <p className="text-xs font-bold text-white group-hover:text-white transition-colors">{item.label}</p>
                       <p className="text-[9px] text-gray-600 uppercase tracking-tighter">{item.description}</p>
                    </div>
                    <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0 transition-transform">
                       <Send size={12} className="text-white" />
                    </div>
                    
                    {/* Tiny Progress Bar Mockup */}
                    <div className="absolute bottom-2 left-20 right-4 h-[1px] bg-white/5 overflow-hidden">
                       <div className={`h-full bg-gradient-to-r from-[#1E90FF] to-[#00CC66] w-0 group-hover:w-full transition-all duration-700`}></div>
                    </div>
                 </a>
               ))}
            </div>
            
            <a 
              href="https://wa.me/923111764098"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full mt-10 py-5 rounded-[1.5rem] bg-gradient-to-r from-[#1E90FF] to-[#00CC66] text-white font-tech font-bold uppercase tracking-[0.2em] text-[10px] shadow-xl hover:shadow-[#1E90FF]/40 transition-all active:scale-95 flex items-center justify-center gap-3 group/btn"
            >
               <MessageCircle size={16} className="group-hover/btn:rotate-12 transition-transform" /> 
               Join Private Community
            </a>
          </div>

          {/* Navigation Control */}
          <button 
            onClick={scrollToTop}
            className="group relative h-28 rounded-[2.5rem] border border-white/5 overflow-hidden transition-all duration-500 hover:border-[#1E90FF]/30"
          >
            <div className="absolute inset-0 bg-[#1E90FF]/5 opacity-20 group-hover:opacity-100 transition-opacity"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
               <div className="p-3 rounded-full bg-white/5 border border-white/10 transition-transform duration-500 group-hover:-translate-y-2">
                  <ArrowUp className="text-[#1E90FF]" size={20} />
               </div>
               <span className="text-[9px] font-tech text-gray-500 uppercase tracking-[0.4em]">Initialize Recall</span>
            </div>
            {/* Visual Indicator of Progress */}
            <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#1E90FF] to-[#00CC66] transition-all duration-700 w-0 group-hover:w-full"></div>
          </button>
        </div>
      </div>

      {/* Footer Branding Bar */}
      <div className={`mt-24 text-center transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
         <div className="inline-flex items-center gap-6 px-10 py-4 rounded-full bg-white/5 border border-white/5 backdrop-blur-md">
            <div className="flex items-center gap-2">
               <div className="w-1.5 h-1.5 rounded-full bg-[#1E90FF]"></div>
               <span className="text-[9px] font-tech text-gray-500 uppercase tracking-[0.4em]">NeuroEdge Global</span>
            </div>
            <div className="w-px h-4 bg-white/10"></div>
            <p className="text-[9px] font-tech text-gray-600 uppercase tracking-[0.5em]">
               Academy Release v2.2.6 &copy; 2027
            </p>
            <div className="w-px h-4 bg-white/10"></div>
            <div className="flex items-center gap-2">
               <span className="text-[9px] font-tech text-gray-500 uppercase tracking-[0.4em]">Excellence Defined</span>
               <div className="w-1.5 h-1.5 rounded-full bg-[#00CC66]"></div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default ThankYou;
