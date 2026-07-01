import { useState, useEffect, useCallback, useRef } from "react";

interface UseARReturn {
  isSupported: boolean;
  isInitialized: boolean;
  isMarkerDetected: boolean;
  error: string | null;
  videoRef: React.RefObject<HTMLVideoElement>;
  startAR: () => Promise<void>;
  stopAR: () => void;
}

export function useAR(): UseARReturn {
  const [isSupported, setIsSupported] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [isMarkerDetected, setIsMarkerDetected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const streamRef = useRef<MediaStream | null>(null);
  const detectionIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    // Check if AR is supported
    const hasGetUserMedia = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
    const hasWebGL = !!window.WebGLRenderingContext;
    setIsSupported(hasGetUserMedia && hasWebGL);
  }, []);

  const startAR = useCallback(async () => {
    setError(null);

    if (!isSupported) {
      setError("AR is not supported on this device. Using simulated mode.");
      setIsInitialized(true);
      // Simulate marker detection after a delay for demo
      setTimeout(() => setIsMarkerDetected(true), 3000);
      return;
    }

    try {
      // Try to initialize MindAR if available
      const mindARModule = await import("mind-ar").catch(() => null);

      if (mindARModule && videoRef.current) {
        // Real MindAR initialization would go here
        // For now, we use the camera stream with simulated detection
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
          audio: false,
        });
        streamRef.current = stream;

        const video = videoRef.current;
        video.srcObject = stream;
        await video.play();

        setIsInitialized(true);

        // Simulate marker detection for demo
        // In real implementation, MindAR would handle this
        detectionIntervalRef.current = window.setInterval(() => {
          // Simulate detection based on time for demo
          if (Math.random() > 0.7) {
            setIsMarkerDetected((prev) => !prev);
          }
        }, 2000);
      } else {
        // Fallback: camera stream without MindAR
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
          audio: false,
        });
        streamRef.current = stream;

        const video = videoRef.current;
        if (video) {
          video.srcObject = stream;
          await video.play();
        }

        setIsInitialized(true);

        // Simulate marker detection
        setTimeout(() => setIsMarkerDetected(true), 2500);
      }
    } catch (err) {
      setError("Failed to initialize AR. Using simulation mode.");
      setIsInitialized(true);
      setTimeout(() => setIsMarkerDetected(true), 2000);
    }
  }, [isSupported]);

  const stopAR = useCallback(() => {
    if (detectionIntervalRef.current) {
      clearInterval(detectionIntervalRef.current);
      detectionIntervalRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsInitialized(false);
    setIsMarkerDetected(false);
  }, []);

  useEffect(() => {
    return () => stopAR();
  }, [stopAR]);

  return {
    isSupported,
    isInitialized,
    isMarkerDetected,
    error,
    videoRef,
    startAR,
    stopAR,
  };
}
