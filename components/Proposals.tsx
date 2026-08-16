
import React, { useState, useEffect, useRef } from 'react';
import { Copy, Check, FileText } from 'lucide-react';

const Proposals: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [copied, setCopied] = useState(false);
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

  const samples = [
    {
      title: "Technical & Direct",
      content: `Hey [Client's Name], I will fix all the backend bugs in your Laravel project step by step and update the code properly. I can also design a clean and modern frontend from scratch that works well on all devices. My plan is to keep things simple, clear, and fast so your site works perfectly.

Here's my past work. Please have a look:
www.sample.com
www.sample.com
www.sample.com

I would really appreciate it if you could connect with me in the chat. I will discuss the price and other details with you directly in the chat. Please come, I'll be waiting for you there.

I'll give you final delivery within 2-3 hours

Warm Regards,
Umais M.`
    },
    {
      title: "Soft & Conversational",
      content: `Hey [Client's Name], I understand you're looking for someone to fix backend bugs in Laravel and give your frontend a fresh new look. This is exactly the kind of work I do, and I've handled similar projects with both technical fixes and design improvements.

I can solve the backend issues step by step and build a clean, easy-to-use frontend that looks good on all devices. I'll make sure everything works smoothly so you don't have to worry about anything.

If you want, I can even share a quick layout idea to make things easier for you.

Let's connect in the chat whenever you're ready. No pressure, just happy to talk and help.

Warm Regards,
Umais M.`
    },
    {
      title: "E-commerce / Shopify",
      content: `Hi [Client's Name], I saw your post about needing a Shopify expert for a custom Liquid theme. I specialize in building high-conversion e-commerce stores that don't just look great but also load lightning fast (90+ mobile score).

I can handle the Figma-to-Liquid conversion, set up complex app integrations, and ensure your checkout process is seamless. I’ve launched 50+ stores that saw an immediate boost in conversion rates.

Check out these stores I recently built:
[Link 1]
[Link 2]

Let's jump on a quick 5-minute call to discuss your brand's specific needs.

Best regards,
Umais M.`
    },
    {
      title: "Marketing & Ads",
      content: `Hello [Client's Name], I noticed you're looking to scale your organic traffic and optimize your Google Ads ROI. I don't just "manage" accounts; I focus on actual revenue growth. 

I'll start with a deep technical SEO audit and a competitor analysis to see exactly where your gaps are. For the Ads, I’ll restructure your campaigns to lower your CPA and increase your click-through rate.

In my last project, I helped a B2B brand increase leads by 45% within the first 60 days. I'd love to do the same for you.

When are you available for a brief chat this week?

Cheers,
Umais M.`
    },
    {
      title: "AI & Automation",
      content: `Hey [Client's Name], automating customer support using OpenAI and Zapier is a game-changer for efficiency, and I can build this for you. I’ve developed custom AI agents that connect directly to business databases to handle 80% of routine queries automatically.

My approach:
1. Map your current manual workflows.
2. Build a custom GPT/Claude agent with your specific knowledge base.
3. Integrate with your existing CRM/Slack.

This will save your team roughly 15-20 hours every week.

I'm ready to discuss the technical architecture in the chat.

Warmly,
Umais M.`
    },
    {
      title: "Urgent / Bug Fix",
      content: `Hi [Client's Name], I can fix this specific bug for you right now. 

I've reviewed the issue description and it looks like a [State/Logic] conflict in your [React/Laravel] setup. I've handled this exact scenario multiple times and can have a clean fix pushed to your repo within the next 60-90 minutes.

I am online and available to start immediately. Let’s get this resolved so you can get back to business!

Best,
Umais M.`
    }
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(samples[activeTab].content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div ref={sectionRef} className="max-w-5xl mx-auto px-6">
      <div className="text-center mb-12">
        {/* Premium Masked Animation for Title */}
        <div className="overflow-hidden mb-4">
          <h2 className={`text-3xl md:text-5xl font-bold font-tech glow-effect transition-all duration-[1200ms] cubic-bezier(0.23, 1, 0.32, 1) ${
            isVisible ? 'translate-y-0 opacity-100 tracking-tight' : 'translate-y-full opacity-0 tracking-[0.2em]'
          }`}>
            PROPOSAL SAMPLES
          </h2>
        </div>
        <p className={`text-gray-500 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          High-performance templates curated for the 2027 global market
        </p>
      </div>

      <div className={`flex flex-wrap justify-center gap-3 mb-8 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        {samples.map((s, i) => (
          <button
            key={i}
            onClick={() => setActiveTab(i)}
            className={`px-5 py-2.5 rounded-full font-tech text-xs tracking-wider uppercase border transition-all duration-300 ${
              activeTab === i 
              ? 'bg-[#1E90FF] border-[#1E90FF] text-white shadow-[0_0_20px_rgba(30,144,255,0.4)] scale-105' 
              : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:border-white/20'
            }`}
          >
            {s.title}
          </button>
        ))}
      </div>

      <div className={`relative group transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        <div className="absolute inset-0 bg-gradient-to-br from-[#1E90FF] to-[#00CC66] rounded-3xl opacity-20 blur group-hover:opacity-30 transition-opacity"></div>
        <div className="relative glass-panel p-8 md:p-12 rounded-3xl overflow-hidden min-h-[450px] flex flex-col">
          <div className="flex justify-between items-center mb-8 shrink-0">
             <div className="flex items-center gap-2 text-[#1E90FF]">
               <FileText size={20} />
               <span className="font-tech text-sm tracking-widest uppercase">Template: {samples[activeTab].title}</span>
             </div>
             <button 
               onClick={handleCopy}
               className="px-4 py-2 bg-white/5 hover:bg-[#1E90FF]/20 border border-white/10 rounded-xl transition-all flex items-center gap-2 text-xs font-tech text-gray-300 uppercase tracking-widest"
             >
               {copied ? <Check size={14} className="text-[#00CC66]" /> : <Copy size={14} />}
               {copied ? 'Copied!' : 'Copy'}
             </button>
          </div>
          
          <div className="flex-grow">
            <pre className="whitespace-pre-wrap font-sans text-gray-300 leading-relaxed text-lg animate-in fade-in duration-500">
              {samples[activeTab].content}
            </pre>
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-500 text-[10px] font-tech uppercase tracking-[0.2em] italic">
            <span>Verified for High Response Rates</span>
            <div className="flex gap-4">
               <span className="text-[#1E90FF]">#ClientHunting</span>
               <span className="text-[#00CC66]">#CareerGrowth</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Proposals;
