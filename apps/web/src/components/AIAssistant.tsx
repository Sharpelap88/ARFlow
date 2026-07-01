import { useEffect, useState, useRef } from "react";
import { useStore } from "../store";
import { Bot, Volume2, VolumeX, X } from "lucide-react";

const WELCOME_MESSAGE = "Welcome to XEQT AI. I'm your holographic guide. Let me show you what we build.";

export function AIAssistant() {
  const [isVisible, setIsVisible] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [message, setMessage] = useState("");
  const { cardData } = useStore();
  const hasSpoken = useRef(false);

  useEffect(() => {
    // Show assistant after 3 seconds
    const showTimer = setTimeout(() => setIsVisible(true), 3000);
    return () => clearTimeout(showTimer);
  }, []);

  useEffect(() => {
    if (isVisible && !hasSpoken.current && !isMuted) {
      hasSpoken.current = true;
      speak(WELCOME_MESSAGE);
    }
  }, [isVisible, isMuted]);

  const speak = (text: string) => {
    if (isMuted) return;

    // Use Web Speech API
    if ("speechSynthesis" in window) {
      setIsSpeaking(true);
      setMessage(text);

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1.1;
      utterance.volume = 0.8;

      // Try to find a good voice
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(
        (v) => v.name.includes("Google UK English Male") || v.name.includes("Daniel")
      );
      if (preferredVoice) utterance.voice = preferredVoice;

      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleMuteToggle = () => {
    setIsMuted(!isMuted);
    if (!isMuted) {
      window.speechSynthesis?.cancel();
      setIsSpeaking(false);
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-24 left-6 z-50 max-w-xs">
      {/* Avatar */}
      <div className="flex items-end gap-3">
        <div className="relative">
          {/* Hologram circle */}
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#00f0ff]/20 to-[#7000ff]/20 border border-[#00f0ff]/30 flex items-center justify-center xaip-glow">
            <Bot className="w-7 h-7 text-[#00f0ff]" />
          </div>

          {/* Pulse ring */}
          {isSpeaking && (
            <div className="absolute inset-0 rounded-full border-2 border-[#00f0ff] animate-ping opacity-30" />
          )}

          {/* Sound wave indicator */}
          {isSpeaking && (
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex gap-0.5">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-0.5 bg-[#00f0ff] rounded-full animate-pulse"
                  style={{
                    height: `${4 + Math.random() * 8}px`,
                    animationDelay: `${i * 0.1}s`,
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Message bubble */}
        <div className="xaip-glass p-3 rounded-xl rounded-bl-sm flex-1">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[#00f0ff] text-xs font-medium">XEQT AI Assistant</span>
            <div className="flex items-center gap-1">
              <button
                onClick={handleMuteToggle}
                className="w-5 h-5 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                {isMuted ? (
                  <VolumeX className="w-3 h-3 text-white/50" />
                ) : (
                  <Volume2 className="w-3 h-3 text-[#00f0ff]" />
                )}
              </button>
              <button
                onClick={() => setIsVisible(false)}
                className="w-5 h-5 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <X className="w-3 h-3 text-white/50" />
              </button>
            </div>
          </div>
          <p className="text-white/80 text-xs leading-relaxed">
            {message || WELCOME_MESSAGE}
          </p>
        </div>
      </div>
    </div>
  );
}
