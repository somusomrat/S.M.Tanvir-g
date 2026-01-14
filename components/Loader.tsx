
import React from 'react';
import { useProgress } from '@react-three/drei';

const Loader: React.FC = () => {
  const { progress } = useProgress();
  const active = progress < 100;
  
  return (
    <div className={`fixed inset-0 z-[200] bg-[#050505] flex flex-col items-center justify-center transition-opacity duration-1000 ease-in-out ${active ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <div className="w-48 h-[1px] bg-white/10 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cyan-400" 
          style={{ width: `${progress}%`, transition: 'width 0.4s ease-out' }}
        ></div>
      </div>
      <div className="mt-8 flex flex-col items-center gap-2">
        <span className="font-syncopate text-[10px] tracking-[0.5em] text-white/40 uppercase">
          Initializing Spatial Engine
        </span>
        <span className="font-syncopate text-[8px] tracking-[0.2em] text-cyan-400 opacity-60">
          {Math.round(progress)}%
        </span>
      </div>
    </div>
  );
};

export default Loader;
