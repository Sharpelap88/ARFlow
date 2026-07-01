import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, Float, Text } from "@react-three/drei";
import * as THREE from "three";
import { useStore } from "../store";

function HolographicGrid() {
  const gridRef = useRef<THREE.GridHelper>(null);
  
  useFrame(({ clock }) => {
    if (gridRef.current) {
      gridRef.current.position.y = Math.sin(clock.getElapsedTime() * 0.5) * 0.2 - 1;
    }
  });
  
  return (
    <gridHelper
      ref={gridRef}
      args={[20, 20, "#00f0ff", "#00f0ff"]}
      position={[0, -1, 0]}
      rotation={[0, 0, 0]}
    />
  );
}

function FloatingParticles() {
  const particlesRef = useRef<THREE.Points>(null);
  
  useEffect(() => {
    if (!particlesRef.current) return;
    const count = 500;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    particlesRef.current.geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  }, []);
  
  useFrame(({ clock }) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = clock.getElapsedTime() * 0.05;
    }
  });
  
  return (
    <points ref={particlesRef}>
      <bufferGeometry />
      <pointsMaterial color="#00f0ff" size={0.02} transparent opacity={0.6} />
    </points>
  );
}

function XEQTLogo() {
  const logoRef = useRef<THREE.Group>(null);
  
  useFrame(({ clock }) => {
    if (logoRef.current) {
      logoRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.3) * 0.2;
      logoRef.current.position.y = Math.sin(clock.getElapsedTime() * 0.8) * 0.1;
    }
  });
  
  return (
    <group ref={logoRef} position={[0, 0, 0]}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh>
          <torusGeometry args={[1, 0.3, 16, 100]} />
          <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={0.5} transparent opacity={0.8} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.7, 0.2, 16, 100]} />
          <meshStandardMaterial color="#7000ff" emissive="#7000ff" emissiveIntensity={0.5} transparent opacity={0.8} />
        </mesh>
      </Float>
    </group>
  );
}

function NetworkGraph() {
  return (
    <group position={[2, 0, -2]}>
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh key={i} position={[Math.sin(i * 0.8) * 1.5, Math.cos(i * 0.8) * 1.5, 0]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={0.8} />
        </mesh>
      ))}
    </group>
  );
}

export function ARScene() {
  const { isMarkerDetected } = useStore();
  
  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00f0ff" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#7000ff" />
        
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        <HolographicGrid />
        <FloatingParticles />
        <XEQTLogo />
        <NetworkGraph />
        
        <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.5} />
      </Canvas>
      
      {/* Marker detection overlay */}
      {!isMarkerDetected && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <div className="w-64 h-64 border-2 border-dashed border-[#00f0ff]/30 rounded-lg animate-pulse-slow" />
            <p className="mt-4 text-[#00f0ff] text-sm xaip-text-glow">
              Point camera at marker to activate hologram
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
