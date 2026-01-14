
import React, { useRef } from 'react';
import { useFrame, ThreeElements } from '@react-three/fiber';
import { 
  Float, 
  MeshDistortMaterial, 
  useScroll, 
  Environment,
  ContactShadows,
} from '@react-three/drei';
import * as THREE from 'three';
import { Bloom, EffectComposer, Noise, Vignette } from '@react-three/postprocessing';

// Fix: Removed problematic triple-slash reference and added a declaration to fix JSX intrinsic element errors
declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}

const Scene: React.FC = () => {
  const scroll = useScroll();
  const coreRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const ringRef2 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const offset = scroll.offset; // 0 to 1
    
    if (coreRef.current) {
      // Rotation based on scroll and time
      coreRef.current.rotation.y = THREE.MathUtils.lerp(
        coreRef.current.rotation.y,
        offset * Math.PI * 4 + state.clock.getElapsedTime() * 0.2,
        0.1
      );
      
      coreRef.current.rotation.z = THREE.MathUtils.lerp(
        coreRef.current.rotation.z,
        offset * Math.PI,
        0.1
      );

      // Transition positions - increased depth for cinematic effect
      const yPos = THREE.MathUtils.lerp(0, -2.5, offset);
      const xPos = Math.sin(offset * Math.PI) * 2.5;
      coreRef.current.position.y = yPos;
      coreRef.current.position.x = xPos;

      // Scale pulse
      const s = 1 + Math.sin(state.clock.getElapsedTime()) * 0.05 + offset * 0.4;
      coreRef.current.scale.set(s, s, s);
    }

    if (ringRef.current) {
      ringRef.current.rotation.x += 0.01;
      ringRef.current.rotation.y += 0.005;
    }
    
    if (ringRef2.current) {
      ringRef2.current.rotation.z += 0.015;
      ringRef2.current.rotation.y -= 0.008;
    }
  });

  return (
    <>
      {/* Lighting adjusted for physically correct values in Three.js r150+ */}
      <ambientLight intensity={0.5} />
      <spotLight position={[10, 10, 10]} angle={0.2} penumbra={1} intensity={500} castShadow />
      <pointLight position={[-10, -10, -10]} intensity={200} color="#00ffff" />
      <pointLight position={[10, 5, 5]} intensity={300} color="#ff00ff" />

      <group ref={coreRef}>
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          {/* Core Shape - Dark, metallic distorting geometry */}
          <mesh castShadow receiveShadow>
            <icosahedronGeometry args={[1, 15]} />
            <MeshDistortMaterial 
              color="#0a0a0a" 
              speed={3} 
              distort={0.4} 
              metalness={1}
              roughness={0.05}
              emissive="#111"
            />
          </mesh>
          
          {/* Outer Rings - slightly thicker for better presence */}
          <mesh ref={ringRef}>
            <torusGeometry args={[1.5, 0.02, 16, 100]} />
            <meshStandardMaterial color="#00f3ff" emissive="#00f3ff" emissiveIntensity={5} />
          </mesh>
          
          <mesh ref={ringRef2} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.8, 0.01, 16, 100]} />
            <meshStandardMaterial color="#ff00e1" emissive="#ff00e1" emissiveIntensity={5} />
          </mesh>
        </Float>
      </group>

      <ContactShadows 
        position={[0, -3.5, 0]} 
        opacity={0.5} 
        scale={20} 
        blur={2.5} 
        far={5} 
      />

      <Environment preset="night" />

      <EffectComposer disableNormalPass multisampling={4}>
        <Bloom luminanceThreshold={1} mipmapBlur intensity={1.2} radius={0.3} />
        <Noise opacity={0.08} />
        <Vignette eskil={false} offset={0.1} darkness={1.2} />
      </EffectComposer>
    </>
  );
};

export default Scene;
