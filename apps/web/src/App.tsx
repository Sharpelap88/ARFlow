import { useState, useEffect } from "react";
import { ARScene } from "./scenes/ARScene";
import { LandingScreen } from "./components/LandingScreen";
import { LoadingOverlay } from "./components/LoadingOverlay";
import { FloatingUI } from "./components/FloatingUI";
import { AIAssistant } from "./components/AIAssistant";
import { useStore } from "./store";

function App() {
  const [phase, setPhase] = useState<"landing" | "loading" | "ar" | "experience">("landing");
  const { cardData, setCardData } = useStore();

  useEffect(() => {
    // Check for card ID in URL
    const params = new URLSearchParams(window.location.search);
    const cardId = params.get("card");
    
    if (cardId) {
      setPhase("loading");
      // Fetch card data
      fetch(`${import.meta.env.VITE_API_URL}/api/cards/${cardId}`)
        .then((r) => r.json())
        .then((data) => {
          setCardData(data);
          setPhase("ar");
        })
        .catch(() => setPhase("landing"));
    }
  }, [setCardData]);

  const handleStartAR = () => {
    setPhase("loading");
    setTimeout(() => setPhase("ar"), 2000);
  };

  return (
    <div className="w-full h-screen bg-black overflow-hidden">
      {phase === "landing" && <LandingScreen onStart={handleStartAR} />}
      {phase === "loading" && <LoadingOverlay />}
      {phase === "ar" && (
        <>
          <ARScene />
          <FloatingUI />
          <AIAssistant />
        </>
      )}
    </div>
  );
}

export default App;
