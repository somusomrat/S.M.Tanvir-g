
import React from 'react';
import { Menu, Search } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-[100] flex justify-between items-center px-8 py-10 pointer-events-none">
      <div className="flex items-center gap-4 pointer-events-auto cursor-pointer group">
        <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-cyan-400 transition-colors">
          <div className="w-2 h-2 bg-white group-hover:bg-cyan-400 transition-colors"></div>
        </div>
        <span className="font-syncopate text-xs tracking-[0.4em] font-bold">AETHERIS</span>
      </div>

      <div className="hidden md:flex gap-12 text-[10px] font-syncopate tracking-[0.3em] pointer-events-auto">
        <a href="#" className="hover:text-cyan-400 transition-colors">PROJECTS</a>
        <a href="#" className="hover:text-cyan-400 transition-colors">LABS</a>
        <a href="#" className="hover:text-cyan-400 transition-colors">STUDIO</a>
      </div>

      <div className="flex items-center gap-6 pointer-events-auto">
        <Search className="w-4 h-4 opacity-50 hover:opacity-100 cursor-pointer transition-opacity" />
        <Menu className="w-5 h-5 opacity-50 hover:opacity-100 cursor-pointer transition-opacity" />
      </div>
    </nav>
  );
};

export default Navbar;
