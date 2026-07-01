import { useState, useEffect } from "react";
import { LogIn, Eye, EyeOff, Zap, ArrowRight } from "lucide-react";
import { ARScene } from "./scenes/ARScene";
import { LandingScreen } from "./components/LandingScreen";
import { LoadingOverlay } from "./components/LoadingOverlay";
import { FloatingUI } from "./components/FloatingUI";
import { AIAssistant } from "./components/AIAssistant";
import { useStore } from "./store";

const API_URL = import.meta.env.VITE_API_URL || "";

/* ─── Login Screen ─── */
function LoginScreen({ onLogin, onSkip }: { onLogin: (token: string) => void; onSkip: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");

      localStorage.setItem("xaip_token", data.token);
      onLogin(data.token);
    } catch (err: any) {
      setError(err.message || "Login failed. Try demo mode.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0a0a0f] px-6"
      style={{ paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }}>

      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-[#00f0ff]/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-[#7000ff]/5 blur-3xl" />
      </div>

      {/* Logo */}
      <div className="relative z-10 flex flex-col items-center mb-10">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00f0ff] to-[#7000ff] flex items-center justify-center mb-4 shadow-lg shadow-[#00f0ff]/20">
          <Zap className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-white tracking-tight">
          <span className="text-[#00f0ff]">XAIP</span>
        </h1>
        <p className="text-sm text-slate-400 mt-1">AR Identity Platform</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="relative z-10 w-full max-w-sm space-y-4">
        {error && (
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
            {error}
          </div>
        )}

        <div>
          <label className="text-xs text-slate-400 mb-1.5 block">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00f0ff]/50 focus:ring-1 focus:ring-[#00f0ff]/20 transition-all"
            required
          />
        </div>

        <div>
          <label className="text-xs text-slate-400 mb-1.5 block">Password</label>
          <div className="relative">
            <input
              type={showPw ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 pr-12 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00f0ff]/50 focus:ring-1 focus:ring-[#00f0ff]/20 transition-all"
              required
            />
            <button
              type="button"
              onClick={() => setShowPw(!showPw)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors p-1"
              aria-label="Toggle password"
            >
              {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#00f0ff] text-[#0a0a0f] rounded-xl font-semibold text-sm hover:bg-[#00f0ff]/90 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-[#0a0a0f]/20 border-t-[#0a0a0f] rounded-full animate-spin" />
          ) : (
            <>
              <LogIn className="w-4 h-4" />
              Sign In
            </>
          )}
        </button>
      </form>

      {/* Skip / Demo */}
      <button
        onClick={onSkip}
        className="relative z-10 mt-6 flex items-center gap-1 text-sm text-slate-500 hover:text-[#00f0ff] transition-colors"
      >
        Try Demo Mode
        <ArrowRight className="w-3.5 h-3.5" />
      </button>

      <p className="relative z-10 mt-auto pt-6 text-xs text-slate-600">
        © 2026 XEQT. All rights reserved.
      </p>
    </div>
  );
}

/* ─── Main App ─── */
function App() {
  const [phase, setPhase] = useState<"landing" | "loading" | "ar" | "experience">("landing");
  const [token, setToken] = useState<string | null>(() => localStorage.getItem("xaip_token"));
  const [isDemo, setIsDemo] = useState(false);
  const { cardData, setCardData } = useStore();

  useEffect(() => {
    // Check for card ID in URL
    const params = new URLSearchParams(window.location.search);
    const cardId = params.get("card");

    if (cardId && (token || isDemo)) {
      setPhase("loading");
      fetch(`${API_URL}/api/cards/${cardId}`)
        .then((r) => r.json())
        .then((data) => {
          setCardData(data);
          setPhase("ar");
        })
        .catch(() => setPhase("landing"));
    }
  }, [setCardData, token, isDemo]);

  const handleStartAR = () => {
    setPhase("loading");
    setTimeout(() => setPhase("ar"), 2000);
  };

  const handleLogin = (t: string) => {
    setToken(t);
    setIsDemo(false);
  };

  const handleSkip = () => {
    setIsDemo(true);
    localStorage.setItem("xaip_demo", "true");
  };

  const handleLogout = () => {
    localStorage.removeItem("xaip_token");
    localStorage.removeItem("xaip_demo");
    setToken(null);
    setIsDemo(false);
    setPhase("landing");
  };

  // Show login if not authenticated and not in demo
  if (!token && !isDemo) {
    return <LoginScreen onLogin={handleLogin} onSkip={handleSkip} />;
  }

  return (
    <div className="w-full h-screen bg-black overflow-hidden" style={{ paddingTop: "env(safe-area-inset-top)" }}>
      {phase === "landing" && <LandingScreen onStart={handleStartAR} />}
      {phase === "loading" && <LoadingOverlay />}
      {phase === "ar" && (
        <>
          <ARScene />
          <FloatingUI />
          <AIAssistant />
          {/* Demo mode indicator */}
          {isDemo && (
            <div className="absolute top-[max(16px,env(safe-area-inset-top))] right-4 z-50 px-3 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-medium">
              Demo Mode
            </div>
          )}
          {/* Logout button */}
          <button
            onClick={handleLogout}
            className="absolute top-[max(16px,env(safe-area-inset-top))] left-4 z-50 px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-slate-300 text-xs font-medium hover:bg-white/20 transition-colors"
          >
            {isDemo ? "Exit Demo" : "Logout"}
          </button>
        </>
      )}
    </div>
  );
}

export default App;
