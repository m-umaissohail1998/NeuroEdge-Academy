
import React, { useEffect, useState, useRef } from 'react';
import { ArrowRight, Globe, Share2, Rocket } from 'lucide-react';

const ClientHunting: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const sections = [
    {
      title: "Freelance Platforms",
      icon: <Globe className="text-[#1E90FF]" />,
      items: ["Freelancer.com", "Upwork.com", "Fiverr", "Guru", "Paklancer", "Toptal", "Pandalancer"]
    },
    {
      title: "Social Media",
      icon: <Share2 className="text-[#00CC66]" />,
      items: ["LinkedIn", "Facebook"]
    },
    {
      title: "Advanced",
      icon: <Rocket className="text-purple-500" />,
      items: ["PPC (Pay Per Click)", "Scraping"]
    }
  ];

  return (
    <div ref={sectionRef} className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-20">
        {/* Premium Masked Animation for Title */}
        <div className="overflow-hidden mb-2">
          <h2 className={`text-3xl md:text-5xl font-bold font-tech glow-effect transition-all duration-[1200ms] cubic-bezier(0.23, 1, 0.32, 1) ${
            isVisible ? 'translate-y-0 opacity-100 tracking-tight' : 'translate-y-full opacity-0 tracking-[0.2em]'
          }`}>
            CLIENT HUNTING METHODS
          </h2>
        </div>
        
        {/* Animated Accent Line */}
        <div className={`h-1 bg-gradient-to-r from-[#1E90FF] via-[#00CC66] to-[#1E90FF] mx-auto rounded-full transition-all duration-[1500ms] delay-300 ${
          isVisible ? 'w-32 opacity-100 scale-x-100' : 'w-0 opacity-0 scale-x-0'
        }`}></div>
      </div>

      <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-0">
        {sections.map((sec, i) => (
          <React.Fragment key={i}>
            <div 
              className={`w-full lg:flex-1 group transition-all duration-1000`}
              style={{ 
                transitionDelay: `${(i * 150) + 400}ms`,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(40px)'
              }}
            >
              <div className="relative glass-panel p-8 rounded-3xl border-b-4 border-b-transparent transition-all duration-300 group-hover:border-b-[#1E90FF] group-hover:scale-[1.02] h-full shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-white/5 rounded-lg group-hover:bg-[#1E90FF]/10 transition-colors duration-500">
                    {sec.icon}
                  </div>
                  <h3 className="text-xl font-bold font-tech uppercase tracking-wider group-hover:text-white transition-colors">
                    {sec.title}
                  </h3>
                </div>
                <ul className="space-y-3">
                  {sec.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-gray-400 group-hover:text-gray-200 transition-colors duration-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#1E90FF] group-hover:shadow-[0_0_8px_#1E90FF] transition-shadow" />
                      {item}
                    </li>
                  ))}
                </ul>
                {/* Background decorative number */}
                <div className="absolute top-4 right-4 text-white/5 text-6xl font-black transition-all duration-700 group-hover:opacity-20 group-hover:scale-110 select-none">
                  0{i + 1}
                </div>
              </div>
            </div>
            
            {/* Animated Connector Arrows */}
            {i < sections.length - 1 && (
              <div className={`lg:w-16 flex justify-center items-center py-4 lg:py-0 transition-all duration-1000 delay-1000 ${
                isVisible ? 'opacity-100 scale-100 translate-x-0' : 'opacity-0 scale-50 -translate-x-4'
              }`}>
                <ArrowRight className="text-gray-600 lg:rotate-0 rotate-90 w-8 h-8 animate-pulse" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default ClientHunting;
