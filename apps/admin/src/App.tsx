import { BrowserRouter, Routes, Route, NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, CreditCard, Scan, Users, FileText,
  BarChart3, Settings, Menu, X, Zap, LogIn, Eye, EyeOff,
  ArrowRight
} from 'lucide-react';
import { useState, useEffect } from 'react';

import Dashboard from './pages/Dashboard';
import Cards from './pages/Cards';
import Markers from './pages/Markers';
import Employees from './pages/Employees';
import Content from './pages/Content';
import Analytics from './pages/Analytics';
import SettingsPage from './pages/Settings';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/cards', label: 'Cards', icon: CreditCard },
  { path: '/markers', label: 'Markers', icon: Scan },
  { path: '/employees', label: 'Employees', icon: Users },
  { path: '/content', label: 'Content', icon: FileText },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/settings', label: 'Settings', icon: Settings },
];

const API_URL = import.meta.env.VITE_API_URL || '';

/* ─── Login Screen ─── */
function LoginScreen({ onLogin, onSkip }: { onLogin: (token: string) => void; onSkip: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Login failed');

      localStorage.setItem('xaip_admin_token', data.token);
      onLogin(data.token);
    } catch (err: any) {
      setError(err.message || 'Login failed. Try demo mode.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0a0a0f] px-6">
      {/* Background blobs */}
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
          <span className="text-[#00f0ff]">XAIP</span>{' '}
          <span className="text-white/60 text-base font-normal">Admin</span>
        </h1>
        <p className="text-sm text-slate-400 mt-1">Management Console</p>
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
            placeholder="admin@xeqt.co.za"
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00f0ff]/50 focus:ring-1 focus:ring-[#00f0ff]/20 transition-all"
            required
          />
        </div>

        <div>
          <label className="text-xs text-slate-400 mb-1.5 block">Password</label>
          <div className="relative">
            <input
              type={showPw ? 'text' : 'password'}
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

/* ─── App Shell ─── */
function AppShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('xaip_admin_token'));
  const [isDemo, setIsDemo] = useState(() => localStorage.getItem('xaip_admin_demo') === 'true');
  const navigate = useNavigate();

  useEffect(() => {
    // Close sidebar on route change on mobile
    const handleResize = () => {
      if (window.innerWidth >= 1024) setSidebarOpen(true);
      else setSidebarOpen(false);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogin = (t: string) => {
    setToken(t);
    setIsDemo(false);
    localStorage.removeItem('xaip_admin_demo');
  };

  const handleSkip = () => {
    setIsDemo(true);
    localStorage.setItem('xaip_admin_demo', 'true');
  };

  const handleLogout = () => {
    localStorage.removeItem('xaip_admin_token');
    localStorage.removeItem('xaip_admin_demo');
    setToken(null);
    setIsDemo(false);
    navigate('/');
  };

  if (!token && !isDemo) {
    return <LoginScreen onLogin={handleLogin} onSkip={handleSkip} />;
  }

  return (
    <div className="flex h-screen bg-[#0a0a0f] text-slate-200">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 transition-transform duration-300 w-64 flex-shrink-0 glass-strong border-r border-white/5 flex flex-col`}
      >
        <div className="p-5 flex items-center gap-3 border-b border-white/5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">
            <span className="gradient-text">XAIP</span>{' '}
            <span className="text-white/60 text-sm font-normal">Admin</span>
          </span>
          <button
            onClick={() => setSidebarOpen(false)}
            className="ml-auto lg:hidden p-2 rounded-lg hover:bg-white/5 text-slate-400"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              onClick={() => window.innerWidth < 1024 && setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200 min-h-[44px] ${
                  isActive
                    ? 'bg-primary/10 text-primary border border-primary/20'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
                }`
              }
            >
              <item.icon className="w-[18px] h-[18px] flex-shrink-0" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5 space-y-3">
          {isDemo && (
            <div className="px-3 py-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs text-center">
              Demo Mode
            </div>
          )}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:text-red-400 hover:bg-red-400/10 transition-colors"
          >
            <LogIn className="w-4 h-4 rotate-180" />
            {isDemo ? 'Exit Demo' : 'Logout'}
          </button>
          <div className="text-xs text-slate-500 text-center">
            v1.0.0 — XAIP Platform
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-14 glass border-b border-white/5 flex items-center justify-between px-4 flex-shrink-0">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2.5 rounded-lg hover:bg-white/5 text-slate-400 transition-colors lg:hidden"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-4 ml-auto">
            {isDemo && (
              <span className="hidden sm:inline px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs">
                Demo
              </span>
            )}
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-xs font-bold">
              EA
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/cards" element={<Cards />} />
            <Route path="/markers" element={<Markers />} />
            <Route path="/employees" element={<Employees />} />
            <Route path="/content" element={<Content />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
