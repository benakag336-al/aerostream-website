import React from 'react';
import { Plane } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="bg-aero-blue/80 backdrop-blur-md border-b border-aero-yellow/20 sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="bg-aero-yellow p-2 rounded-lg shadow-[0_0_25px_rgba(250,204,21,0.8)] animate-pulse">
          <Plane className="text-aero-blue w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold tracking-tighter text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
          AERO <span className="text-aero-yellow drop-shadow-[0_0_12px_rgba(250,204,21,0.6)]">STREAM</span>
        </h1>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium">
        <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 rounded-full border border-green-500/20">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
          <span className="text-[10px] text-green-500 font-mono">SYSTEM ACTIVE</span>
        </div>
        <a href="#" className="hover:text-aero-yellow transition-colors">RANKINGS</a>
        <a href="#" className="hover:text-aero-yellow transition-colors">MILITARY</a>
        <a href="#" className="hover:text-aero-yellow transition-colors">PRIVATE</a>
      </div>
    </nav>
  );
};

export default Navbar;
