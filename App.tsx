
import React, { Suspense } from 'react';
import { Canvas, ThreeElements } from '@react-three/fiber';
import { ScrollControls, Scroll } from '@react-three/drei';
import Scene from './components/Scene';
import UIOverlay from './components/UIOverlay';
import Navbar from './components/Navbar';
import Loader from './components/Loader';

// Fix: Removed problematic triple-slash reference and added a declaration to fix JSX intrinsic element errors
declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}

const App: React.FC = () => {
  return (
    <div className="relative w-full h-screen bg-[#050505]">
      <Navbar />
      
      {/* Cinematic Loader overlay tracks progress of all 3D assets */}
      <Loader />
      
      <Canvas
        shadows
        camera={{ position: [0, 0, 5], fov: 35 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['#050505']} />
        <fog attach="fog" args={['#050505', 5, 15]} />
        
        {/* Suspense must be inside Canvas to catch Environment and texture loading */}
        <Suspense fallback={null}>
          <ScrollControls pages={4} damping={0.2}>
            <Scene />
            
            <Scroll html>
              <UIOverlay />
            </Scroll>
          </ScrollControls>
        </Suspense>
      </Canvas>

      <div className="fixed bottom-8 left-8 z-50 pointer-events-none">
        <div className="text-[10px] tracking-[0.3em] uppercase opacity-40 font-syncopate">
          Scroll to Explore / 01 - 04
        </div>
      </div>
    </div>
  );
};

export default App;
