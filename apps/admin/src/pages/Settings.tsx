import { useState } from 'react';
import {
  Palette, Volume2, Globe, Bell, Moon, Sun, Monitor,
  ChevronRight, Check, User, Shield, Database
} from 'lucide-react';

interface SettingSection {
  id: string;
  label: string;
  icon: React.ElementType;
  description: string;
}

const sections: SettingSection[] = [
  { id: 'theme', label: 'Theme', icon: Palette, description: 'Colors, dark mode, branding' },
  { id: 'voice', label: 'Voice Settings', icon: Volume2, description: 'AI avatar voice selection' },
  { id: 'language', label: 'Language', icon: Globe, description: 'Platform language & localization' },
  { id: 'notifications', label: 'Notifications', icon: Bell, description: 'Alert rules & delivery' },
];

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState('theme');
  const [darkMode, setDarkMode] = useState(true);
  const [primaryColor, setPrimaryColor] = useState('#00f0ff');
  const [accentColor, setAccentColor] = useState('#7000ff');
  const [secondaryColor, setSecondaryColor] = useState('#ff00a0');
  const [voice, setVoice] = useState('nova');
  const [language, setLanguage] = useState('en');
  const [notifications, setNotifications] = useState({
    scanAlerts: true,
    newCards: true,
    weeklyReports: true,
    markerIssues: false,
    emailDigest: true,
  });

  const colorPresets = [
    { name: 'Cyan', primary: '#00f0ff', accent: '#7000ff', secondary: '#ff00a0' },
    { name: 'Neon', primary: '#39ff14', accent: '#ff00ff', secondary: '#00ffff' },
    { name: 'Sunset', primary: '#ff6b35', accent: '#f7931e', secondary: '#ff006e' },
    { name: 'Ocean', primary: '#00d4ff', accent: '#0066ff', secondary: '#00ff88' },
  ];

  const voices = [
    { id: 'nova', name: 'Nova', desc: 'Bright, energetic female' },
    { id: 'echo', name: 'Echo', desc: 'Deep, authoritative male' },
    { id: 'onyx', name: 'Onyx', desc: 'Warm, conversational male' },
    { id: 'shimmer', name: 'Shimmer', desc: 'Clear, professional female' },
  ];

  const languages = [
    { id: 'en', name: 'English', flag: '🇺🇸' },
    { id: 'zh', name: 'Chinese', flag: '🇨🇳' },
    { id: 'es', name: 'Spanish', flag: '🇪🇸' },
    { id: 'fr', name: 'French', flag: '🇫🇷' },
    { id: 'de', name: 'German', flag: '🇩🇪' },
    { id: 'ja', name: 'Japanese', flag: '🇯🇵' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-slate-400 text-sm mt-1">Configure your XAIP platform</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar - horizontal scroll on mobile, vertical on desktop */}
        <div className="lg:col-span-1">
          <div className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0">
            {sections.map(s => {
              const Icon = s.icon;
              return (
                <button
                  key={s.id}
                  onClick={() => setActiveSection(s.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all flex-shrink-0 lg:w-full ${
                    activeSection === s.id
                      ? 'bg-primary/10 text-primary border border-primary/20'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium whitespace-nowrap">{s.label}</p>
                    <p className="text-xs opacity-60 truncate hidden lg:block">{s.description}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 ml-auto flex-shrink-0 opacity-40 hidden lg:block" />
                </button>
              );
            })}
          </div>

          <div className="hidden lg:block pt-4 border-t border-white/5 space-y-2 mt-4">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-slate-400 hover:text-slate-200 hover:bg-white/5 transition-all">
              <User className="w-5 h-5" />
              <span className="text-sm">Account</span>
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-slate-400 hover:text-slate-200 hover:bg-white/5 transition-all">
              <Shield className="w-5 h-5" />
              <span className="text-sm">Security</span>
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-slate-400 hover:text-slate-200 hover:bg-white/5 transition-all">
              <Database className="w-5 h-5" />
              <span className="text-sm">Data & Export</span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {activeSection === 'theme' && (
            <div className="space-y-6">
              <div className="glass rounded-xl p-6 border border-white/5">
                <h3 className="text-lg font-semibold text-white mb-5">Appearance</h3>

                {/* Dark Mode Toggle */}
                <div className="flex items-center justify-between p-4 rounded-lg bg-white/[0.02] border border-white/5 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                      {darkMode ? <Moon className="w-5 h-5 text-accent" /> : <Sun className="w-5 h-5 text-amber-400" />}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-200">Dark Mode</p>
                      <p className="text-xs text-slate-500">Switch between light and dark themes</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className={`toggle ${darkMode ? 'active' : ''}`}
                  />
                </div>

                {/* Color Presets */}
                <div className="mb-6">
                  <p className="text-sm text-slate-300 mb-3">Color Presets</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {colorPresets.map(preset => (
                      <button
                        key={preset.name}
                        onClick={() => { setPrimaryColor(preset.primary); setAccentColor(preset.accent); setSecondaryColor(preset.secondary); }}
                        className={`p-3 rounded-xl border transition-all ${
                          primaryColor === preset.primary
                            ? 'border-primary/50 bg-primary/5'
                            : 'border-white/5 hover:border-white/10'
                        }`}
                      >
                        <div className="flex gap-1.5 mb-2 justify-center">
                          <div className="w-5 h-5 rounded-full" style={{ background: preset.primary }} />
                          <div className="w-5 h-5 rounded-full" style={{ background: preset.accent }} />
                          <div className="w-5 h-5 rounded-full" style={{ background: preset.secondary }} />
                        </div>
                        <p className="text-xs text-slate-300">{preset.name}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Colors */}
                <div>
                  <p className="text-sm text-slate-300 mb-3">Custom Colors</p>
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { label: 'Primary', value: primaryColor, setter: setPrimaryColor },
                      { label: 'Accent', value: accentColor, setter: setAccentColor },
                      { label: 'Secondary', value: secondaryColor, setter: setSecondaryColor },
                    ].map(c => (
                      <div key={c.label}>
                        <label className="text-xs text-slate-400 mb-1.5 block">{c.label}</label>
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={c.value}
                            onChange={e => c.setter(e.target.value)}
                            className="w-10 h-10 rounded-lg bg-transparent border border-white/10 cursor-pointer"
                          />
                          <input
                            type="text"
                            value={c.value}
                            onChange={e => c.setter(e.target.value)}
                            className="flex-1 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-xs text-slate-200 font-mono focus:outline-none focus:border-primary/50"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Preview */}
              <div className="glass rounded-xl p-6 border border-white/5">
                <h3 className="text-sm font-medium text-slate-300 mb-4">Preview</h3>
                <div className="flex gap-4">
                  <div className="px-4 py-2 rounded-lg text-sm font-medium" style={{ background: `${primaryColor}20`, color: primaryColor, border: `1px solid ${primaryColor}30` }}>
                    Primary Button
                  </div>
                  <div className="px-4 py-2 rounded-lg text-sm font-medium" style={{ background: `${accentColor}20`, color: accentColor, border: `1px solid ${accentColor}30` }}>
                    Accent Badge
                  </div>
                  <div className="px-4 py-2 rounded-lg text-sm font-medium" style={{ background: `${secondaryColor}20`, color: secondaryColor, border: `1px solid ${secondaryColor}30` }}>
                    Secondary Tag
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'voice' && (
            <div className="space-y-6">
              <div className="glass rounded-xl p-6 border border-white/5">
                <h3 className="text-lg font-semibold text-white mb-5">AI Avatar Voice</h3>
                <div className="space-y-3">
                  {voices.map(v => (
                    <button
                      key={v.id}
                      onClick={() => setVoice(v.id)}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all text-left ${
                        voice === v.id
                          ? 'border-primary/30 bg-primary/5'
                          : 'border-white/5 hover:border-white/10 hover:bg-white/[0.02]'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        voice === v.id ? 'bg-primary/15' : 'bg-white/5'
                      }`}>
                        <Volume2 className={`w-6 h-6 ${voice === v.id ? 'text-primary' : 'text-slate-500'}`} />
                      </div>
                      <div className="flex-1">
                        <p className={`text-sm font-medium ${voice === v.id ? 'text-primary' : 'text-slate-200'}`}>{v.name}</p>
                        <p className="text-xs text-slate-500">{v.desc}</p>
                      </div>
                      {voice === v.id && <Check className="w-5 h-5 text-primary" />}
                    </button>
                  ))}
                </div>

                <div className="mt-6 p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <div className="flex items-center gap-3 mb-3">
                    <Monitor className="w-4 h-4 text-slate-500" />
                    <span className="text-sm text-slate-300">Voice Preview</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center text-primary hover:bg-primary/25 transition-colors">
                      <Volume2 className="w-5 h-5" />
                    </button>
                    <div className="flex-1 h-8 flex items-center gap-[2px]">
                      {Array.from({ length: 30 }).map((_, i) => (
                        <div
                          key={i}
                          className="w-1 rounded-full bg-primary/40"
                          style={{ height: `${20 + Math.random() * 60}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'language' && (
            <div className="space-y-6">
              <div className="glass rounded-xl p-6 border border-white/5">
                <h3 className="text-lg font-semibold text-white mb-5">Platform Language</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {languages.map(lang => (
                    <button
                      key={lang.id}
                      onClick={() => setLanguage(lang.id)}
                      className={`p-4 rounded-xl border transition-all text-left ${
                        language === lang.id
                          ? 'border-primary/30 bg-primary/5'
                          : 'border-white/5 hover:border-white/10 hover:bg-white/[0.02]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{lang.flag}</span>
                        <div>
                          <p className={`text-sm font-medium ${language === lang.id ? 'text-primary' : 'text-slate-200'}`}>{lang.name}</p>
                          <p className="text-xs text-slate-500">{lang.id.toUpperCase()}</p>
                        </div>
                        {language === lang.id && <Check className="w-4 h-4 text-primary ml-auto" />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeSection === 'notifications' && (
            <div className="space-y-6">
              <div className="glass rounded-xl p-6 border border-white/5">
                <h3 className="text-lg font-semibold text-white mb-5">Notification Rules</h3>
                <div className="space-y-1">
                  {[
                    { key: 'scanAlerts', label: 'High Scan Alerts', desc: 'Notify when scan activity spikes' },
                    { key: 'newCards', label: 'New Card Creation', desc: 'Alert when new cards are created' },
                    { key: 'weeklyReports', label: 'Weekly Reports', desc: 'Send summary every Monday' },
                    { key: 'markerIssues', label: 'Marker Issues', desc: 'Alert when markers fail to load' },
                    { key: 'emailDigest', label: 'Daily Email Digest', desc: 'Daily summary of activity' },
                  ].map(item => (
                    <div key={item.key} className="flex items-center justify-between p-4 rounded-lg hover:bg-white/[0.02] transition-colors">
                      <div>
                        <p className="text-sm text-slate-200">{item.label}</p>
                        <p className="text-xs text-slate-500">{item.desc}</p>
                      </div>
                      <button
                        onClick={() => setNotifications(prev => ({ ...prev, [item.key]: !prev[item.key as keyof typeof prev] }))}
                        className={`toggle ${notifications[item.key as keyof typeof notifications] ? 'active' : ''}`}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass rounded-xl p-6 border border-white/5">
                <h3 className="text-sm font-medium text-slate-300 mb-4">Delivery Channels</h3>
                <div className="space-y-3">
                  {['Email', 'In-app', 'Slack', 'Webhook'].map(channel => (
                    <div key={channel} className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/5">
                      <Bell className="w-4 h-4 text-slate-500" />
                      <span className="text-sm text-slate-300">{channel}</span>
                      <button className="ml-auto px-3 py-1 rounded-lg text-xs border border-white/10 text-slate-400 hover:text-primary hover:border-primary/30 transition-colors">
                        Configure
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
