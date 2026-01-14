
import React from 'react';

const UIOverlay: React.FC = () => {
  return (
    <div className="w-screen flex flex-col items-center">
      {/* SECTION 1: HERO */}
      <section className="h-screen w-full flex flex-col justify-center px-10 md:px-20 max-w-7xl">
        <div className="space-y-4">
          <h2 className="text-cyan-400 font-syncopate text-xs tracking-[0.5em] uppercase opacity-70">
            Next Generation Studio
          </h2>
          <h1 className="text-6xl md:text-8xl font-syncopate font-bold leading-none tracking-tighter">
            AETHERIS<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">
              SPATIAL
            </span>
          </h1>
          <p className="max-w-md text-gray-400 text-sm md:text-base font-light leading-relaxed pt-4">
            Reimagining architectural boundaries through digital synthesis and reactive environments. 
            We build the impossible in the spaces between reality and code.
          </p>
          <div className="flex gap-4 pt-8">
            <button className="px-8 py-3 bg-white text-black font-syncopate text-[10px] tracking-widest hover:bg-cyan-400 transition-colors duration-300">
              EXPLORE CASE
            </button>
            <button className="px-8 py-3 border border-white/20 backdrop-blur-md text-white font-syncopate text-[10px] tracking-widest hover:border-white transition-colors duration-300">
              OUR VISION
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 2: PHILOSOPHY */}
      <section className="h-screen w-full flex items-center justify-end px-10 md:px-20 max-w-7xl">
        <div className="max-w-xl p-8 md:p-12 border border-white/10 bg-white/5 backdrop-blur-2xl rounded-sm">
          <h3 className="text-2xl font-syncopate mb-6 flex items-center gap-4">
            <span className="w-8 h-[1px] bg-cyan-400"></span>
            PHILOSOPHY
          </h3>
          <p className="text-gray-300 leading-relaxed mb-6 font-light">
            Architecture is no longer static. In the age of fluidity, our structures breathe, adapt, and evolve. 
            Aetheris leverages generative algorithms to create spaces that respond to human presence.
          </p>
          <ul className="space-y-4 text-xs font-syncopate tracking-widest text-cyan-400">
            <li className="flex items-center gap-3">
              <span className="w-1 h-1 bg-cyan-400 rounded-full"></span>
              KINETIC ADAPTATION
            </li>
            <li className="flex items-center gap-3">
              <span className="w-1 h-1 bg-cyan-400 rounded-full"></span>
              NEURAL INTERFACING
            </li>
            <li className="flex items-center gap-3">
              <span className="w-1 h-1 bg-cyan-400 rounded-full"></span>
              BIOMIMETIC GROWTH
            </li>
          </ul>
        </div>
      </section>

      {/* SECTION 3: TECH */}
      <section className="h-screen w-full flex items-center justify-start px-10 md:px-20 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-6">
            <h3 className="text-4xl font-syncopate font-bold">DIGITAL<br/>FABRICATION</h3>
            <p className="text-gray-400 font-light">
              From pixel to matter. Our workflow integrates seamless translation of parametric design 
              into carbon-neutral 3D printed structures.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-square bg-white/5 border border-white/10 flex flex-col justify-end p-6 group hover:border-cyan-400/50 transition-all cursor-crosshair">
              <span className="text-[10px] opacity-40 mb-2">01.</span>
              <span className="text-[10px] font-syncopate">PRECISION</span>
            </div>
            <div className="aspect-square bg-white/5 border border-white/10 flex flex-col justify-end p-6 group hover:border-purple-400/50 transition-all cursor-crosshair">
              <span className="text-[10px] opacity-40 mb-2">02.</span>
              <span className="text-[10px] font-syncopate">SCALE</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: CONTACT */}
      <section className="h-screen w-full flex flex-col items-center justify-center px-10 md:px-20 text-center">
        <h2 className="text-5xl md:text-7xl font-syncopate font-bold mb-10 tracking-tighter italic">
          READY FOR THE<br/>SHIFT?
        </h2>
        <div className="flex flex-col gap-6 w-full max-w-md">
          <input 
            type="email" 
            placeholder="ENTER YOUR COORDINATES (EMAIL)" 
            className="bg-transparent border-b border-white/20 py-4 font-syncopate text-[10px] outline-none focus:border-cyan-400 transition-colors uppercase tracking-widest"
          />
          <button className="mt-4 px-12 py-5 bg-white text-black font-syncopate text-xs tracking-[0.3em] hover:bg-cyan-400 transition-all duration-500 transform hover:scale-105">
            INITIATE CONTACT
          </button>
        </div>
        <div className="mt-20 flex gap-8 opacity-30 text-[10px] font-syncopate tracking-[0.2em]">
          <a href="#" className="hover:opacity-100 transition-opacity">INSTAGRAM</a>
          <a href="#" className="hover:opacity-100 transition-opacity">X.CORP</a>
          <a href="#" className="hover:opacity-100 transition-opacity">BEHANCE</a>
        </div>
      </section>
    </div>
  );
};

export default UIOverlay;
