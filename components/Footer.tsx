
import React from 'react';
import { LogoSVG } from '../constants.tsx';
import { Linkedin, Mail, Facebook, MessageCircle } from 'lucide-react';

const Footer: React.FC = () => {
  const socialLinks = [
    { 
      icon: <Linkedin size={20} />, 
      href: "https://www.linkedin.com/in/m-umais-sohail-396377284/", 
      label: "LinkedIn", 
      color: "hover:text-[#0077B5] hover:bg-[#0077B5]/10",
      aria: "LinkedIn"
    },
    { 
      icon: <Mail size={20} />, 
      href: "https://mail.google.com/mail/?view=cm&fs=1&to=solutionsneuroedge@gmail.com", 
      label: "Gmail", 
      color: "hover:text-[#00CC66] hover:bg-[#00CC66]/10",
      aria: "Email"
    },
    { 
      icon: <Facebook size={20} />, 
      href: "https://www.facebook.com/neuroedgesolutions", 
      label: "Facebook", 
      color: "hover:text-[#1877F2] hover:bg-[#1877F2]/10",
      aria: "Facebook"
    },
    { 
      icon: <MessageCircle size={20} />, 
      href: "https://wa.me/923111764098", 
      label: "WhatsApp", 
      color: "hover:text-[#25D366] hover:bg-[#25D366]/10",
      aria: "WhatsApp"
    }
  ];

  return (
    <footer className="bg-[#050814] pt-20 pb-10 border-t border-white/5 overflow-hidden relative">
      {/* Subtle Particles */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
         <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white rounded-full animate-ping"></div>
         <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white rounded-full animate-pulse"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-3">
              <LogoSVG className="w-10 h-10" />
              <span className="text-2xl font-bold font-tech">NeuroEdge <span className="text-[#00CC66]">Academy</span></span>
            </div>
            <p className="text-gray-500 max-w-sm text-center md:text-left">
              Empowering the next generation of freelancers with technical excellence and strategic business development.
            </p>
          </div>

          <div className="flex flex-col items-center gap-6">
            <p className="text-xl font-bold font-tech bg-gradient-to-r from-[#1E90FF] to-[#00CC66] bg-clip-text text-transparent">
              Presented by Muhammad Umais
            </p>
            <div className="flex gap-4">
              {socialLinks.map((link, index) => (
                <div key={index} className="group relative">
                  <a 
                    href={link.href} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className={`p-3 bg-white/5 rounded-full text-gray-400 ${link.color} transition-all duration-300 block`} 
                    aria-label={link.aria}
                  >
                    {link.icon}
                  </a>
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg text-[8px] font-tech text-white uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-300 pointer-events-none whitespace-nowrap z-50 shadow-xl">
                    {link.label}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-white/10"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="h-px bg-white/5 w-full mb-8"></div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500 font-tech uppercase tracking-widest">
          <p>© 2027 NeuroEdge Solutions | All Rights Reserved</p>
          <p>Thank you for exploring this guide</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;