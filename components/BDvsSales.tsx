
import React, { useState, useEffect, useRef } from 'react';
import { TrendingUp, DollarSign } from 'lucide-react';

const BDvsSales: React.FC = () => {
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

  const bdPoints = [
    "Focuses on long-term growth and strategic opportunities",
    "Involves building partnerships, exploring new markets, and identifying business expansion areas",
    "Works on lead generation and relationship-building",
    "Often acts as the bridge between marketing, sales, and product teams",
    "Goal is to create opportunities that sales teams can convert"
  ];

  const salesPoints = [
    "Focuses on short-term revenue and closing deals",
    "Involves direct interaction with customers to sell products or services",
    "Converts leads into paying customers",
    "Works within defined sales targets and quotas",
    "Goal is to drive immediate business through transactions"
  ];

  return (
    <div ref={sectionRef} className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        {/* Premium Masked Animation for Title */}
        <div className="overflow-hidden mb-4">
          <h2 className={`text-3xl md:text-5xl font-bold font-tech glow-effect transition-all duration-[1200ms] cubic-bezier(0.23, 1, 0.32, 1) ${
            isVisible ? 'translate-y-0 opacity-100 tracking-tight' : 'translate-y-full opacity-0 tracking-[0.2em]'
          }`}>
            BUSINESS DEVELOPMENT VS SALES
          </h2>
        </div>
        
        <p className={`text-gray-500 italic transition-all duration-1000 delay-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          Understanding the core roles of growth
        </p>
      </div>

      <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12 transition-all duration-1000 delay-500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}>
        {/* BD Column */}
        <div className="relative group">
          <div className="absolute inset-0 bg-[#1E90FF]/5 rounded-3xl -z-10 group-hover:bg-[#1E90FF]/10 transition-colors"></div>
          <div className="p-10 border border-[#1E90FF]/20 rounded-3xl h-full shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
            <div className="flex items-center gap-4 mb-8">
               <div className="p-4 bg-[#1E90FF]/20 rounded-2xl text-[#1E90FF] group-hover:scale-110 transition-transform duration-500">
                 <TrendingUp size={32} />
               </div>
               <h3 className="text-2xl font-bold font-tech text-[#1E90FF]">Business Development</h3>
            </div>
            <ul className="space-y-6">
              {bdPoints.map((p, i) => (
                <li key={i} className="flex gap-4 items-start text-gray-300 group-hover:text-white transition-colors">
                  <div className="mt-1.5 w-2 h-2 rounded-full bg-[#1E90FF] flex-shrink-0 shadow-[0_0_8px_#1E90FF]" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sales Column */}
        <div className="relative group">
          <div className="absolute inset-0 bg-[#00CC66]/5 rounded-3xl -z-10 group-hover:bg-[#00CC66]/10 transition-colors"></div>
          <div className="p-10 border border-[#00CC66]/20 rounded-3xl h-full shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
            <div className="flex items-center gap-4 mb-8">
               <div className="p-4 bg-[#00CC66]/20 rounded-2xl text-[#00CC66] group-hover:scale-110 transition-transform duration-500">
                 <DollarSign size={32} />
               </div>
               <h3 className="text-2xl font-bold font-tech text-[#00CC66]">Sales</h3>
            </div>
            <ul className="space-y-6">
              {salesPoints.map((p, i) => (
                <li key={i} className="flex gap-4 items-start text-gray-300 group-hover:text-white transition-colors">
                  <div className="mt-1.5 w-2 h-2 rounded-full bg-[#00CC66] flex-shrink-0 shadow-[0_0_8px_#00CC66]" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className={`max-w-3xl mx-auto transition-all duration-1000 delay-700 ${
        isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
      }`}>
        <div className="relative p-6 bg-gradient-to-r from-[#1E90FF] to-[#00CC66] rounded-2xl shadow-xl overflow-hidden text-center transform transition-transform hover:scale-[1.02]">
           <div className="absolute top-0 left-0 w-full h-full bg-white/10 opacity-0 hover:opacity-100 transition-opacity"></div>
           <p className="text-lg md:text-2xl font-bold text-white tracking-wide">
             "Business Development creates opportunities, while Sales closes them."
           </p>
        </div>
      </div>
    </div>
  );
};

export default BDvsSales;
