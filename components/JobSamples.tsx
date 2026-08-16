
import React, { useEffect, useState, useRef } from 'react';
import { Terminal, Code2, Clock, Globe, Zap, Palette, Smartphone, Layout, Megaphone, Video } from 'lucide-react';

const JobSamples: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeJob, setActiveJob] = useState(0);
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

  const jobExamples = [
    {
      category: "Full Stack",
      icon: <Code2 />,
      title: "PHP Laravel Developer Needed for Bug Fixing & Frontend Redesign",
      posted: "2h ago",
      level: "Expert",
      budget: "$50/hr+",
      description: "\"I'm looking for an experienced PHP Laravel developer to fix some backend bugs in my existing web application. Additionally, I want a fresh and modern redesign of the frontend to improve user experience. The design should be clean, responsive, and aligned with current UI/UX standards.\"",
      tags: ["Laravel 11.x", "Tailwind CSS", "UI/UX Redesign"]
    },
    {
      category: "Digital Marketing",
      icon: <Globe />,
      title: "SEO & SEM Strategist for E-commerce Growth",
      posted: "5h ago",
      level: "Intermediate",
      budget: "$2,500/mo",
      description: "\"We need a digital marketing expert to handle our Google Ads and SEO strategy. Goal is to increase organic traffic by 40% and optimize conversion rates. Must have experience with high-budget campaigns and technical SEO audits for large stores.\"",
      tags: ["SEO Audit", "Google Ads", "Conversion Rate"]
    },
    {
      category: "Shopify",
      icon: <Layout />,
      title: "Shopify Expert for Custom Liquid Theme Development",
      posted: "1d ago",
      level: "Expert",
      budget: "$3,000+",
      description: "\"Looking for a Shopify specialist to build a custom Liquid theme from scratch. We have the Figma designs ready. Must be able to implement complex app integrations and ensure lightning-fast page load speeds (90+ mobile score).\"",
      tags: ["Liquid", "Shopify API", "Figma to Shopify"]
    },
    {
      category: "WordPress",
      icon: <Layout />,
      title: "Corporate Website Development (Elementor & Custom CSS)",
      posted: "3h ago",
      level: "Intermediate",
      budget: "$800",
      description: "\"Help us build a professional 10-page corporate website using WordPress. We prefer Elementor but need custom CSS for unique styling. Security optimization and speed are top priorities for this project.\"",
      tags: ["WordPress", "Elementor Pro", "Performance"]
    },
    {
      category: "AI Automation",
      icon: <Zap />,
      title: "AI Integration & Workflow Automation Expert",
      posted: "45m ago",
      level: "Expert",
      budget: "$80/hr",
      description: "\"Need someone to automate our customer support using OpenAI's API and Zapier. You should be able to create custom agents that interact with our database to provide real-time shipping updates to customers without human intervention.\"",
      tags: ["OpenAI API", "Python", "Zapier/Make"]
    },
    {
      category: "SMM",
      icon: <Megaphone />,
      title: "Social Media Manager & Ad Strategist",
      posted: "6h ago",
      level: "Intermediate",
      budget: "$1,500/mo",
      description: "\"Seeking a creative SMM to manage our Instagram, LinkedIn, and TikTok. You will be responsible for content planning, community management, and running Meta Ad campaigns to drive lead generation for our B2B services.\"",
      tags: ["Meta Ads", "Content Strategy", "Analytics"]
    },
    {
      category: "3D Animation",
      icon: <Video />,
      title: "3D Product Video Animator (Blender/Cinema 4D)",
      posted: "12h ago",
      level: "Expert",
      budget: "$1,200",
      description: "\"We need a 30-second high-end 3D animation for our new mechanical keyboard. High focus on textures, lighting, and realistic physics. Final output must be 4K resolution at 60fps for social media promotions.\"",
      tags: ["Blender", "3D Rendering", "Product Design"]
    },
    {
      category: "Web Frontend",
      icon: <Code2 />,
      title: "HTML/CSS/JS Developer for Interactive Landing Page",
      posted: "1h ago",
      level: "Intermediate",
      budget: "$400",
      description: "\"I need a highly interactive, animated landing page built using pure HTML, CSS, and Vanilla JavaScript (or GSAP). No frameworks needed. The page must be perfectly responsive and feature smooth scroll effects.\"",
      tags: ["GSAP", "Modern CSS", "JavaScript"]
    },
    {
      category: "React",
      icon: <Code2 />,
      title: "Senior React Developer for Dashboard UI",
      posted: "2h ago",
      level: "Expert",
      budget: "$60/hr",
      description: "\"Looking for a React expert to build a complex data visualization dashboard. Must be proficient with Tailwind, TanStack Query, and Recharts. The backend is already built with a REST API ready for integration.\"",
      tags: ["React 19", "TanStack Query", "Recharts"]
    },
    {
      category: "Mobile App",
      icon: <Smartphone />,
      title: "Mobile App Developer (React Native / Flutter)",
      posted: "1d ago",
      level: "Expert",
      budget: "$5,000+",
      description: "\"We are looking to develop a cross-platform fitness tracking app. Features include real-time location tracking, integration with wearable devices, and social sharing. Experience with Firebase and native modules is required.\"",
      tags: ["React Native", "Firebase", "Cross-Platform"]
    }
  ];

  const currentJob = jobExamples[activeJob];

  return (
    <div ref={sectionRef} className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-12">
        {/* Premium Masked Animation for Title */}
        <div className="overflow-hidden mb-4">
          <h2 className={`text-3xl md:text-5xl font-bold font-tech glow-effect transition-all duration-[1200ms] cubic-bezier(0.23, 1, 0.32, 1) ${
            isVisible ? 'translate-y-0 opacity-100 tracking-tight' : 'translate-y-full opacity-0 tracking-[0.2em]'
          }`}>
            REAL JOB EXAMPLES
          </h2>
        </div>
        
        <p className={`text-gray-500 transition-all duration-1000 delay-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          Explore how high-value clients post requirements in 2027 across different niches
        </p>
      </div>

      {/* Category Tabs */}
      <div className={`flex flex-wrap justify-center gap-2 mb-10 transition-all duration-1000 delay-400 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}>
        {jobExamples.map((job, idx) => (
          <button
            key={idx}
            onClick={() => setActiveJob(idx)}
            className={`px-4 py-2 rounded-full text-xs font-tech tracking-wider uppercase border transition-all duration-300 ${
              activeJob === idx 
              ? 'bg-[#00CC66] border-[#00CC66] text-white shadow-[0_0_15px_rgba(0,204,102,0.3)]' 
              : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:border-white/20'
            }`}
          >
            {job.category}
          </button>
        ))}
      </div>

      <div className={`relative group max-w-4xl mx-auto transition-all duration-1000 delay-500 ${
        isVisible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-10'
      }`}>
        <div className="absolute -inset-1 bg-gradient-to-r from-[#00CC66] to-[#1E90FF] rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
        <div className="relative bg-[#050814] rounded-2xl border border-white/10 overflow-hidden min-h-[500px] flex flex-col">
          {/* Mock Window Header */}
          <div className="bg-white/5 px-6 py-4 flex items-center justify-between border-b border-white/10 shrink-0">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="flex items-center gap-2 text-xs font-tech text-gray-500 uppercase tracking-widest">
              <Terminal size={12} /> {currentJob.category.toLowerCase().replace(' ', '_')}_job_2027.log
            </div>
          </div>

          <div className="p-8 md:p-12 space-y-8 flex-grow">
            <div className="space-y-4">
              <h3 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-3 animate-in fade-in slide-in-from-left-4 duration-500">
                <span className="text-[#00CC66]">{currentJob.icon}</span>
                {currentJob.title}
              </h3>
              <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1"><Clock size={14} /> {currentJob.posted}</span>
                <span className="bg-[#1E90FF]/10 text-[#1E90FF] px-3 py-1 rounded-full border border-[#1E90FF]/20 font-tech text-[10px] uppercase">{currentJob.level}</span>
                <span className="bg-[#00CC66]/10 text-[#00CC66] px-3 py-1 rounded-full border border-[#00CC66]/20 font-bold">{currentJob.budget}</span>
              </div>
            </div>

            <div className="space-y-6">
              <div className="h-px bg-white/5 w-full"></div>
              <div className="text-lg text-gray-400 leading-relaxed font-light animate-in fade-in slide-in-from-bottom-2 duration-700">
                <p className="mb-4 whitespace-pre-line">
                  {currentJob.description}
                </p>
                <p className="text-gray-500 italic border-l-2 border-[#1E90FF]/30 pl-4 mt-8">
                  "Only apply if you have relevant experience. Please share your portfolio and estimated timeline."
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-6">
               {currentJob.tags.map((tag, i) => (
                 <div key={i} className="px-5 py-2 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center text-gray-300 text-xs font-tech uppercase tracking-wider hover:bg-[#1E90FF]/10 hover:border-[#1E90FF]/30 transition-colors">
                   {tag}
                 </div>
               ))}
            </div>
          </div>
          
          {/* Footer Info */}
          <div className="p-6 bg-white/5 border-t border-white/5 flex justify-between items-center text-[10px] font-tech text-gray-600 uppercase tracking-[0.2em]">
             <span>Source: Premium Marketplace 2027</span>
             <span>Ref: {Math.random().toString(36).substring(7).toUpperCase()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobSamples;
