// components/Radar3D.jsx
import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Line, Html } from '@react-three/drei';
import { motion } from 'framer-motion';

const RadarSphere = () => {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
      meshRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.2) * 0.2;
    }
  });
  
  return (
    <group>
      {/* Outer Ring */}
      <mesh ref={meshRef} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
        <sphereGeometry args={[1.8, 64, 64]} />
        <meshStandardMaterial 
          color="#00ffff" 
          wireframe 
          transparent 
          opacity={hovered ? 0.4 : 0.2}
          emissive="#00ffff"
          emissiveIntensity={hovered ? 0.6 : 0.3}
        />
      </mesh>
      
      {/* Middle Ring */}
      <mesh>
        <sphereGeometry args={[1.2, 64, 64]} />
        <meshStandardMaterial color="#ff00ff" wireframe transparent opacity={0.15} emissive="#ff00ff" />
      </mesh>
      
      {/* Core */}
      <mesh>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={0.8} />
      </mesh>
      
      {/* Floating Particles */}
      {[...Array(16)].map((_, i) => {
        const angle = (i / 16) * Math.PI * 2;
        const radius = 1.5;
        return (
          <mesh key={i} position={[Math.cos(angle) * radius, Math.sin(angle * 2) * 0.3, Math.sin(angle) * radius]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={0.5} />
          </mesh>
        );
      })}
      
      {/* Scanning Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.4, 2.0, 64]} />
        <meshStandardMaterial color="#00ffff" transparent opacity={0.3} side={2} />
      </mesh>
    </group>
  );
};

const Radar3D = () => {
  return (
    <div className="w-full h-96 rounded-xl overflow-hidden bg-gradient-to-br from-black/50 to-gray-900/50">
      <Canvas camera={{ position: [0, 2, 6], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} color="#00ffff" intensity={0.5} />
        <RadarSphere />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
      </Canvas>
    </div>
  );
};

export default Radar3D;