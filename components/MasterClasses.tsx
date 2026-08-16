
import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Calendar, 
  Users, 
  Clock, 
  Video, 
  Star, 
  ShieldCheck, 
  Zap, 
  ArrowUpRight, 
  X, 
  CheckCircle2, 
  Loader2, 
  User, 
  Mail, 
  Linkedin, 
  Tag 
} from 'lucide-react';

const MasterClasses: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedClass, setSelectedClass] = useState<{title: string, price: string} | null>(null);
  const [isRegistering, setIsRegistering] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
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

  const classes = [
    {
      title: "AI-Powered Hunting",
      instructor: "M. Umais",
      duration: "4.5 Hours",
      students: "1.2k+",
      rating: 4.9,
      status: "Live Now",
      price: "$50",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop",
      desc: "Learn how to use custom GPTs and AI scrapers to identify high-intent clients before they even post a job.",
      color: "from-[#1E90FF]/20 to-transparent",
      accent: "#1E90FF"
    },
    {
      title: "Lead Scraping Pro",
      instructor: "M. Umais",
      duration: "5 Hours",
      students: "920+",
      rating: 4.8,
      status: "New",
      price: "$30",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
      desc: "Master automated lead extraction using Python and specialized tools to build massive, targeted client databases.",
      color: "from-cyan-500/20 to-transparent",
      accent: "#06B6D4"
    },
    {
      title: "Negotiation Secrets",
      instructor: "M. Umais",
      duration: "4 Hours",
      students: "740+",
      rating: 5.0,
      status: "Premium",
      price: "$15",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=800&auto=format&fit=crop",
      desc: "Psychological frameworks to handle price objections and secure higher rates without losing the prospect.",
      color: "from-[#00CC66]/20 to-transparent",
      accent: "#00CC66"
    },
    {
      title: "Strategic Communication",
      instructor: "M. Umais",
      duration: "3.5 Hours",
      students: "1.5k+",
      rating: 4.9,
      status: "Trending",
      price: "$15",
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=800&auto=format&fit=crop",
      desc: "The art of professional reporting and relationship building that keeps clients on $5k+ monthly retainers.",
      color: "from-purple-500/20 to-transparent",
      accent: "#A855F7"
    },
    {
      title: "Sales Closing Intensive",
      instructor: "M. Umais",
      duration: "6 Hours",
      students: "610+",
      rating: 4.7,
      status: "Exclusive",
      price: "$100",
      image: "https://images.unsplash.com/photo-1560472355-536de3962603?q=80&w=800&auto=format&fit=crop",
      desc: "Closing techniques for the 2027 market. Moving from 'maybe' to a signed contract in record time.",
      color: "from-red-500/20 to-transparent",
      accent: "#EF4444"
    },
    {
      title: "High-Ticket Sales",
      instructor: "M. Umais",
      duration: "6 Hours",
      students: "850+",
      rating: 4.8,
      status: "Advanced",
      price: "$150",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
      desc: "Master the structure of $10,000+ project negotiations and recurring global retainer structures.",
      color: "from-[#00CC66]/20 to-transparent",
      accent: "#00CC66"
    },
    {
      title: "Advanced Proposals",
      instructor: "M. Umais",
      duration: "3 Hours",
      students: "2.1k+",
      rating: 5.0,
      status: "Hot",
      price: "$50",
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=800&auto=format&fit=crop",
      desc: "Breakdown of winning proposal structures that bypass standard algorithms on Upwork and LinkedIn.",
      color: "from-blue-500/20 to-transparent",
      accent: "#3B82F6"
    },
    {
      title: "Agency Scaling 2027",
      instructor: "M. Umais",
      duration: "8 Hours",
      students: "540+",
      rating: 4.7,
      status: "Upcoming",
      price: "$150",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop",
      desc: "Moving from a solo freelancer to a fully automated agency using AI workflows and global teams.",
      color: "from-orange-500/20 to-transparent",
      accent: "#F97316"
    }
  ];

  const handleOpenRegistration = (title: string, price: string) => {
    setSelectedClass({title, price});
    setIsRegistering(true);
    setIsConfirmed(false);
  };

  const handleRegistrationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API booking call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsConfirmed(true);
    }, 2000);
  };

  return (
    <div ref={sectionRef} className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-tech tracking-[0.2em] text-[#00CC66] mb-6 uppercase transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <Video size={12} /> Advanced Learning Modules
        </div>

        <div className="overflow-hidden mb-6">
          <h2 className={`text-4xl md:text-6xl font-bold font-tech tracking-tight uppercase glow-effect transition-all duration-[1200ms] cubic-bezier(0.23, 1, 0.32, 1) ${
            isVisible ? 'translate-y-0 opacity-100 tracking-tight' : 'translate-y-full opacity-0 tracking-[0.2em]'
          }`}>
            NEUROEDGE <span className="bg-gradient-to-r from-[#1E90FF] to-[#00CC66] bg-clip-text text-transparent">MASTER</span> CLASSES
          </h2>
        </div>

        <p className={`text-gray-400 max-w-2xl mx-auto font-light leading-relaxed transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          Intensive, result-oriented sessions designed to transform your mindset from a simple gig-worker to a strategic business developer and elite closer.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {classes.map((item, i) => (
          <div 
            key={i}
            className={`group relative glass-panel p-1 rounded-[2.5rem] transition-all duration-1000 overflow-hidden`}
            style={{ 
              transitionDelay: `${(i % 4 * 150) + 400}ms`,
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.95)'
            }}
          >
            <div className={`relative bg-[#0a0e27]/90 rounded-[2.4rem] p-8 h-full border border-white/5 flex flex-col md:flex-row gap-8 items-start`}>
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`}></div>
              
              <div className="relative w-full md:w-48 h-48 rounded-2xl overflow-hidden bg-white/5 shrink-0 border border-white/10 group-hover:border-white/20 transition-all">
                {/* Real Background Image */}
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
                />
                
                {/* Overlay with Play Button */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-transparent transition-colors">
                   <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl">
                      <Play size={24} className="text-white fill-white ml-1" />
                   </div>
                </div>
                
                <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[8px] font-tech uppercase tracking-widest text-white shadow-lg flex items-center gap-1.5 z-10`} style={{ backgroundColor: item.accent }}>
                   <Zap size={8} fill="currentColor" /> {item.status}
                </div>
                
                {/* Price Tag Overlay */}
                <div className="absolute bottom-3 right-3 px-4 py-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/20 text-white font-tech font-bold text-lg shadow-xl animate-pulse group-hover:animate-none group-hover:scale-110 transition-all z-10">
                  {item.price}
                </div>
              </div>

              <div className="flex-grow space-y-4 relative z-10">
                <div className="flex justify-between items-start">
                   <h3 className="text-2xl font-bold font-tech text-white group-hover:text-[#1E90FF] transition-colors">
                     {item.title}
                   </h3>
                   <ArrowUpRight size={20} className="text-gray-600 group-hover:text-white transition-colors" />
                </div>
                
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.desc}
                </p>

                <div className="flex flex-wrap gap-4 pt-2">
                   <div className="flex items-center gap-1.5 text-xs text-gray-500 font-tech">
                      <Users size={14} className="text-[#00CC66]" /> {item.students}
                   </div>
                   <div className="flex items-center gap-1.5 text-xs text-gray-500 font-tech">
                      <Clock size={14} className="text-[#1E90FF]" /> {item.duration}
                   </div>
                   <div className="flex items-center gap-1.5 text-xs text-yellow-500 font-tech">
                      <Star size={14} fill="currentColor" /> {item.rating}
                   </div>
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-white/5">
                   <div className="text-[10px] font-tech text-gray-600 uppercase tracking-widest">Instructor: {item.instructor}</div>
                   <button 
                    onClick={() => handleOpenRegistration(item.title, item.price)}
                    className="flex items-center gap-2 text-xs font-bold text-[#00CC66] hover:text-white transition-colors uppercase tracking-widest font-tech py-2 px-4 rounded-full border border-[#00CC66]/30 hover:bg-[#00CC66]/20 bg-[#00CC66]/5"
                   >
                    Register <span className="opacity-60 text-[10px]">{item.price}</span>
                   </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Certification Badge */}
      <div className={`mt-16 p-8 glass-panel rounded-3xl border border-[#00CC66]/20 bg-gradient-to-r from-transparent to-[#00CC66]/5 flex flex-col md:flex-row items-center justify-center gap-8 transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
         <div className="flex items-center gap-4 text-white">
            <ShieldCheck size={32} className="text-[#00CC66]" />
            <div>
               <h4 className="font-bold text-lg">Verified Certification</h4>
               <p className="text-sm text-gray-500">Each Master Class includes a blockchain-verified digital credential.</p>
            </div>
         </div>
         <div className="h-10 w-px bg-white/10 hidden md:block"></div>
         <div className="flex gap-4">
            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center opacity-50"><Calendar size={18} /></div>
            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center opacity-50"><Users size={18} /></div>
            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center opacity-50"><Video size={18} /></div>
         </div>
      </div>

      {/* Registration Modal */}
      {isRegistering && selectedClass && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#0a0e27]/80 backdrop-blur-md animate-in fade-in duration-300" onClick={() => !isSubmitting && setIsRegistering(false)}></div>
          
          <div className="relative w-full max-w-lg glass-panel p-8 rounded-[2.5rem] border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.8)] animate-in zoom-in-95 duration-300">
            <button 
              onClick={() => setIsRegistering(false)} 
              disabled={isSubmitting}
              className="absolute top-6 right-6 p-2 text-gray-500 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>

            {!isConfirmed ? (
              <div className="space-y-6">
                <div>
                  <h3 className="text-3xl font-bold font-tech text-white mb-2 uppercase">Secure Your Slot</h3>
                  <div className="flex items-center justify-between">
                    <p className="text-gray-400 text-sm">Registering for: <span className="text-[#1E90FF] font-tech">{selectedClass.title}</span></p>
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-[#1E90FF]/10 border border-[#1E90FF]/30 rounded-lg text-[#1E90FF] font-tech font-bold text-sm">
                      <Tag size={12} /> {selectedClass.price}
                    </div>
                  </div>
                </div>

                <form onSubmit={handleRegistrationSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-tech uppercase tracking-widest text-gray-500 ml-1">Full Name</label>
                    <div className="relative">
                      <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                      <input 
                        required 
                        type="text" 
                        placeholder="M. Umais" 
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#1E90FF]/50 transition-all font-tech"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-tech uppercase tracking-widest text-gray-500 ml-1">Email Address</label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                      <input 
                        required 
                        type="email" 
                        placeholder="contact@neuroedge.com" 
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#1E90FF]/50 transition-all font-tech"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-tech uppercase tracking-widest text-gray-500 ml-1">LinkedIn Profile (Optional)</label>
                    <div className="relative">
                      <Linkedin size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                      <input 
                        type="url" 
                        placeholder="linkedin.com/in/username" 
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#1E90FF]/50 transition-all font-tech"
                      />
                    </div>
                  </div>

                  <button 
                    disabled={isSubmitting}
                    type="submit"
                    className="w-full mt-6 relative group overflow-hidden bg-gradient-to-r from-[#1E90FF] to-[#00CC66] py-4 rounded-2xl font-tech font-bold uppercase tracking-widest text-white shadow-xl hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:scale-100 flex items-center justify-center"
                  >
                    {isSubmitting ? (
                      <Loader2 className="animate-spin" size={20} />
                    ) : (
                      <>Initialize Checkout {selectedClass.price}</>
                    )}
                  </button>
                </form>

                <p className="text-[10px] text-center text-gray-600 uppercase tracking-tighter">
                  By registering, you agree to NeuroEdge's <span className="underline cursor-pointer hover:text-white">terms of learning</span>.
                </p>
              </div>
            ) : (
              <div className="text-center py-8 space-y-6 animate-in zoom-in-90 duration-500">
                <div className="relative mx-auto w-24 h-24 bg-[#00CC66]/20 rounded-full flex items-center justify-center text-[#00CC66] mb-8">
                  <div className="absolute inset-0 animate-ping bg-[#00CC66] opacity-10 rounded-full"></div>
                  <CheckCircle2 size={48} />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-3xl font-bold font-tech text-white uppercase">Slot Confirmed!</h3>
                  <p className="text-gray-400 text-sm">Welcome to the Academy. You have been enrolled in <span className="text-[#00CC66] font-tech">{selectedClass.title}</span>.</p>
                </div>

                <div className="p-6 bg-white/5 rounded-3xl border border-white/5 text-left space-y-3">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500 uppercase font-tech">Reference ID</span>
                    <span className="text-white font-tech">#{Math.random().toString(36).substring(7).toUpperCase()}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500 uppercase font-tech">Fee Paid</span>
                    <span className="text-[#00CC66] font-tech">{selectedClass.price}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500 uppercase font-tech">Next Session</span>
                    <span className="text-white font-tech">Monday, 08:00 PM EST</span>
                  </div>
                </div>

                <button 
                  onClick={() => setIsRegistering(false)}
                  className="w-full py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-tech text-xs uppercase tracking-widest hover:bg-white/10 transition-all"
                >
                  Return to Dashboard
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MasterClasses;
