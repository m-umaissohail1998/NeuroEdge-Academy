
import React from 'react';
import { LogoSVG } from '../constants.tsx';

interface NavbarProps {
  activeSection?: string;
}

const Navbar: React.FC<NavbarProps> = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-4 py-4 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3 pointer-events-auto">
        <div className="flex items-center gap-3 cursor-default group">
          <div className="relative">
            <LogoSVG className="w-8 h-8 transition-all duration-500 ease-out group-hover:rotate-6 group-hover:scale-110" />
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#00CC66] rounded-full border-2 border-[#0a0e27] animate-pulse"></div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold font-tech tracking-tight leading-none text-white drop-shadow-md">
              NeuroEdge <span className="text-[#00CC66]">Academy</span>
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
               <span className="w-1 h-1 rounded-full bg-[#00CC66]"></span>
               <span className="text-[7px] font-tech text-gray-400 uppercase tracking-widest text-nowrap">Live Enrollment Open</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;