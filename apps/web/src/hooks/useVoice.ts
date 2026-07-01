import { useState, useCallback, useRef } from "react";

interface UseVoiceReturn {
  isSpeaking: boolean;
  isSupported: boolean;
  speak: (text: string) => void;
  stop: () => void;
  voices: SpeechSynthesisVoice[];
  selectedVoice: SpeechSynthesisVoice | null;
  setVoice: (voice: SpeechSynthesisVoice) => void;
}

export function useVoice(): UseVoiceReturn {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSupported, setIsSupported] = useState(() => "speechSynthesis" in window);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Load voices when available
  const loadVoices = useCallback(() => {
    if ("speechSynthesis" in window) {
      const availableVoices = window.speechSynthesis.getVoices();
      setVoices(availableVoices);
      // Select a good default voice (prefer English, try to find a natural one)
      const defaultVoice =
        availableVoices.find((v) => v.name.includes("Google US English")) ||
        availableVoices.find((v) => v.name.includes("Samantha")) ||
        availableVoices.find((v) => v.lang.startsWith("en") && v.default) ||
        availableVoices.find((v) => v.lang.startsWith("en")) ||
        availableVoices[0];
      if (defaultVoice && !selectedVoice) {
        setSelectedVoice(defaultVoice);
      }
    }
  }, [selectedVoice]);

  // Ensure voices are loaded
  useState(() => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
      loadVoices();
    }
  });

  const speak = useCallback(
    (text: string) => {
      if (!isSupported || !selectedVoice) return;

      // Cancel any ongoing speech
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.voice = selectedVoice;
      utterance.rate = 0.95;
      utterance.pitch = 1.05;
      utterance.volume = 1;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      utteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    },
    [isSupported, selectedVoice]
  );

  const stop = useCallback(() => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, []);

  const setVoice = useCallback((voice: SpeechSynthesisVoice) => {
    setSelectedVoice(voice);
  }, []);

  return {
    isSpeaking,
    isSupported,
    speak,
    stop,
    voices,
    selectedVoice,
    setVoice,
  };
}
