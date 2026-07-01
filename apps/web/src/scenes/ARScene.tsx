import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { useStore } from "../store";
import { HolographicScene } from "./HolographicScene";
import { ContentModeScene } from "./ContentModeScene";

export function ARScene() {
  const { isMarkerDetected, activeMode } = useStore();
  const [showContent, setShowContent] = useState(false);

  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00f0ff" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#7000ff" />
        <pointLight position={[0, 5, -5]} intensity={0.3} color="#ff00a0" />
        
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        {activeMode ? (
          <ContentModeScene mode={activeMode} />
        ) : (
          <HolographicScene />
        )}
        
        <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.5} />
      </Canvas>
      
      {/* Marker detection overlay */}
      {!isMarkerDetected && !activeMode && (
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
