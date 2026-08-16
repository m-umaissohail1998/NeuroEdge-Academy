
import React, { useState, useEffect, useRef } from 'react';
import { 
  Wrench, 
  Cpu, 
  Layout, 
  Search, 
  Zap, 
  MousePointer2, 
  Sparkles,
  Target,
  Rocket,
  MessageSquare,
  Globe,
  Palette,
  CreditCard,
  BarChart3,
  Hash
} from 'lucide-react';

const Tools: React.FC = () => {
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

  const toolCategories = [
    {
      title: "Lead Generation",
      icon: <Target size={24} />,
      tools: [
        { name: "Apollo.io", desc: "Precision B2B contact database" },
        { name: "Hunter.io", desc: "Find professional email addresses" },
        { name: "Wappalyzer", desc: "Identify client technology stacks" },
        { name: "Snov.io", desc: "Email verification & drip campaigns" }
      ],
      color: "from-[#1E90FF]/20 to-blue-500/20",
      accent: "#1E90FF"
    },
    {
      title: "Sales & Proposals",
      icon: <Rocket size={24} />,
      tools: [
        { name: "Text Blaze", desc: "Speed up proposals with snippets" },
        { name: "Bidman", desc: "Smart Upwork bidding assistant" },
        { name: "Loom", desc: "High-conversion video pitches" },
        { name: "Calendly", desc: "Automated client meeting scheduling" }
      ],
      color: "from-[#00CC66]/20 to-emerald-500/20",
      accent: "#00CC66"
    },
    {
      title: "Project Operations",
      icon: <Layout size={24} />,
      tools: [
        { name: "Notion", desc: "Custom CRM & Knowledge Base" },
        { name: "ClickUp", desc: "Advanced task & workflow management" },
        { name: "Trello", desc: "Visual pipeline & board tracking" },
        { name: "Asana", desc: "Team collaboration & timelines" }
      ],
      color: "from-purple-500/20 to-pink-500/20",
      accent: "#A855F7"
    },
    {
      title: "AI Strategy",
      icon: <Cpu size={24} />,
      tools: [
        { name: "Claude / GPT-4", desc: "Context-aware proposal drafting" },
        { name: "Perplexity", desc: "Real-time market & client research" },
        { name: "Zapier", desc: "Automate leads to CRM workflows" },
        { name: "Fireflies.ai", desc: "AI meeting notes & transcriptions" }
      ],
      color: "from-cyan-500/20 to-blue-600/20",
      accent: "#06B6D4"
    },
    {
      title: "Design & Brand",
      icon: <Palette size={24} />,
      tools: [
        { name: "Figma", desc: "UI/UX & collaborative prototyping" },
        { name: "Canva Pro", desc: "Social media visual kit builder" },
        { name: "Midjourney", desc: "AI-generated realistic imagery" },
        { name: "Adobe Firefly", desc: "Generative AI for creative assets" }
      ],
      color: "from-orange-500/20 to-red-500/20",
      accent: "#F97316"
    },
    {
      title: "Communication",
      icon: <MessageSquare size={24} />,
      tools: [
        { name: "Slack", desc: "Standard client communication hub" },
        { name: "Discord", desc: "Community & dev collaboration" },
        { name: "Around", desc: "Lightweight video collaboration" },
        { name: "Telegram", desc: "Secure instant client messaging" }
      ],
      color: "from-blue-400/20 to-indigo-500/20",
      accent: "#6366F1"
    },
    {
      title: "Finance & Legal",
      icon: <CreditCard size={24} />,
      tools: [
        { name: "Wise", desc: "Global borderless business account" },
        { name: "Payoneer", desc: "Marketplace-friendly payments" },
        { name: "Stripe", desc: "Seamless SaaS & project billing" },
        { name: "Deel", desc: "Compliance & global contracting" }
      ],
      color: "from-green-400/20 to-teal-500/20",
      accent: "#10B981"
    },
    {
      title: "Growth Analytics",
      icon: <BarChart3 size={24} />,
      tools: [
        { name: "GA4", desc: "Next-gen web traffic analysis" },
        { name: "SEMRush", desc: "Advanced SEO & competitor tracking" },
        { name: "Hotjar", desc: "User behavior & heat mapping" },
        { name: "Mixpanel", desc: "Event-based product analytics" }
      ],
      color: "from-yellow-400/20 to-orange-600/20",
      accent: "#EAB308"
    }
  ];

  return (
    <div ref={sectionRef} className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-tech tracking-[0.2em] text-[#1E90FF] mb-6 uppercase transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <Wrench size={12} className="animate-pulse" /> The Complete 2027 Ecosystem
        </div>

        {/* Premium Masked Animation for Title */}
        <div className="overflow-hidden mb-6">
          <h2 className={`text-4xl md:text-6xl font-bold font-tech tracking-tight uppercase glow-effect transition-all duration-[1200ms] cubic-bezier(0.23, 1, 0.32, 1) ${
            isVisible ? 'translate-y-0 opacity-100 tracking-tight' : 'translate-y-full opacity-0 tracking-[0.2em]'
          }`}>
            SALES & <span className="bg-gradient-to-r from-[#1E90FF] to-[#00CC66] bg-clip-text text-transparent">HUNTING</span> TOOLKIT
          </h2>
        </div>

        <p className={`text-gray-400 max-w-2xl mx-auto font-light leading-relaxed transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          A deep-dive into the professional ecosystem of 2027. These tools are selected to automate acquisition, streamline delivery, and maximize your hourly rate.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {toolCategories.map((cat, i) => (
          <div 
            key={i}
            className={`group relative glass-panel p-8 rounded-[2rem] border border-white/5 transition-all duration-700 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] flex flex-col overflow-hidden`}
            style={{ 
              transitionDelay: `${(i % 4 * 100) + 400}ms`,
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(40px)'
            }}
          >
            {/* Holographic Scanning Line Animation */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent h-20 -translate-y-full group-hover:animate-[toolkit-scan_2s_linear_infinite] pointer-events-none opacity-0 group-hover:opacity-100"></div>

            {/* Background Glow */}
            <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2rem] -z-10`}></div>
            
            <div className="flex items-center justify-between mb-8 relative z-10">
              <div 
                className="p-3 rounded-xl bg-white/5 text-white transition-all duration-500 group-hover:rotate-[360deg] group-hover:scale-110 shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                style={{ color: cat.accent, boxShadow: `0 0 20px ${cat.accent}20` }}
              >
                {cat.icon}
              </div>
              <Sparkles className="text-gray-700 group-hover:text-white/40 transition-colors animate-pulse" size={20} />
            </div>

            <h3 className="text-xl font-bold font-tech mb-6 text-white group-hover:text-white transition-colors relative z-10">
              {cat.title}
            </h3>

            <div className="space-y-5 flex-grow relative z-10">
              {cat.tools.map((tool, idx) => (
                <div 
                  key={idx} 
                  className={`relative pl-4 border-l border-white/10 group/item transition-all duration-500 hover:border-l-2 transform ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'}`} 
                  style={{ 
                    borderLeftColor: idx % 2 === 0 ? '#1E90FF' : '#00CC66',
                    transitionDelay: `${(i * 100) + (idx * 100) + 600}ms`
                  }}
                >
                  <div className="absolute left-[-2px] top-1.5 w-[4px] h-[4px] rounded-full bg-white/20 group-hover/item:bg-white group-hover/item:scale-150 group-hover/item:shadow-[0_0_8px_#fff] transition-all"></div>
                  <div className="text-sm font-bold text-gray-200 group-hover/item:text-white transition-colors flex items-center gap-2">
                    {tool.name}
                    {(tool.name === "Text Blaze" || tool.name === "Bidman" || tool.name === "Apollo.io") ? (
                      <span className="text-[8px] bg-[#1E90FF]/20 text-[#1E90FF] px-1.5 py-0.5 rounded uppercase font-tech animate-pulse">Essential</span>
                    ) : null}
                  </div>
                  <div className="text-xs text-gray-500 mt-1 leading-relaxed group-hover/item:text-gray-400 transition-colors">{tool.desc}</div>
                </div>
              ))}
            </div>

            {/* Interactive Corner Decor */}
            <div className="mt-8 pt-4 border-t border-white/5 opacity-40 group-hover:opacity-100 transition-opacity flex justify-between items-center relative z-10">
              <span className="text-[10px] font-tech text-gray-500 uppercase tracking-widest">Stack v.2027</span>
              <MousePointer2 size={14} className="text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>

      {/* Integration Callout */}
      <div className={`mt-16 p-8 glass-panel rounded-3xl border border-[#1E90FF]/20 bg-gradient-to-r from-[#1E90FF]/5 to-transparent flex flex-col md:flex-row items-center justify-between gap-6 transition-all duration-1000 delay-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="absolute inset-0 bg-[#1E90FF]/20 blur-lg rounded-full animate-pulse"></div>
            <div className="relative w-12 h-12 rounded-full bg-[#1E90FF]/20 flex items-center justify-center text-[#1E90FF] border border-[#1E90FF]/30">
              <Globe size={24} className="animate-[spin_10s_linear_infinite]" />
            </div>
          </div>
          <div>
            <h4 className="text-lg font-bold text-white">Browser Ecosystem Integration</h4>
            <p className="text-sm text-gray-400">Sync these tools via Chrome and Edge extensions to automate your bidding directly on freelancer platforms.</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-[10px] font-tech text-gray-400 uppercase tracking-widest flex items-center gap-2 hover:bg-white/10 transition-colors">
            <Hash size={12} /> Tool ID: NE-8812
          </div>
          <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-[10px] font-tech text-[#00CC66] uppercase tracking-widest font-bold group flex items-center gap-2">
            <Zap size={10} className="fill-current group-hover:scale-125 transition-transform" /> Verified Stack
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes toolkit-scan {
          0% { transform: translateY(-100%); opacity: 0; }
          50% { opacity: 0.5; }
          100% { transform: translateY(400%); opacity: 0; }
        }
      `}} />
    </div>
  );
};

export default Tools;
