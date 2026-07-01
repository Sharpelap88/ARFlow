import { useState, useEffect } from "react";
import { Zap, Scan, Globe, ChevronRight } from "lucide-react";
import { useStore } from "../store";

interface LandingScreenProps {
  onStart: () => void;
}

export function LandingScreen({ onStart }: LandingScreenProps) {
  const [showEnter, setShowEnter] = useState(false);
  const { cardData } = useStore();
  
  useEffect(() => {
    const timer = setTimeout(() => setShowEnter(true), 1500);
    return () => clearTimeout(timer);
  }, []);
  
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-black relative overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-[#00f0ff] rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              opacity: Math.random() * 0.5 + 0.2,
            }}
          />
        ))}
      </div>
      
      {/* Main content */}
      <div className="z-10 text-center px-6">
        {/* Logo */}
        <div className="mb-8 relative">
          <div className="w-24 h-24 mx-auto relative">
            <div className="absolute inset-0 border-2 border-[#00f0ff]/30 rounded-full animate-ping" />
            <div className="absolute inset-2 border border-[#00f0ff]/50 rounded-full animate-spin" style={{ animationDuration: '8s' }} />
            <div className="absolute inset-0 flex items-center justify-center">
              <Zap className="w-10 h-10 text-[#00f0ff]" />
            </div>
          </div>
        </div>
        
        {/* Title */}
        <h1 className="text-4xl font-bold mb-2 xaip-text-glow">
          <span className="text-[#00f0ff]">XEQT</span>
          <span className="text-white"> AI</span>
        </h1>
        <p className="text-[#00f0ff]/70 text-sm mb-1">AR Identity Platform</p>
        
        {/* Card owner info */}
        {cardData && (
          <div className="mt-6 mb-8 xaip-glass p-4 max-w-sm mx-auto">
            <p className="text-white font-semibold text-lg">{cardData.name}</p>
            <p className="text-[#00f0ff]/80 text-sm">{cardData.title}</p>
            {cardData.company && (
              <p className="text-white/60 text-sm mt-1">{cardData.company}</p>
            )}
          </div>
        )}
        
        {/* Features */}
        <div className="flex items-center justify-center gap-6 mb-8 text-xs text-white/50">
          <div className="flex items-center gap-1">
            <Scan className="w-4 h-4 text-[#00f0ff]" />
            <span>Scan</span>
          </div>
          <div className="flex items-center gap-1">
            <Globe className="w-4 h-4 text-[#00f0ff]" />
            <span>No App</span>
          </div>
          <div className="flex items-center gap-1">
            <Zap className="w-4 h-4 text-[#00f0ff]" />
            <span>Instant</span>
          </div>
        </div>
        
        {/* Enter button */}
        {showEnter && (
          <button
            onClick={onStart}
            className="xaip-btn text-lg px-8 py-3 animate-pulse-slow flex items-center gap-2 mx-auto"
          >
            Enter Experience
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
        
        {/* Footer */}
        <p className="mt-8 text-white/30 text-xs">
          Powered by XEQT AI
        </p>
      </div>
    </div>
  );
}
