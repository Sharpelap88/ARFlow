import { useState } from 'react';
import {
  TrendingUp, Smartphone, Globe, Monitor, ArrowRight,
  MapPin, Users, Eye, MousePointer, ShoppingCart
} from 'lucide-react';

// Scan trends data
const trendData = [45, 52, 48, 65, 58, 72, 68, 85, 79, 92, 88, 105, 98, 112, 108, 125, 118, 135, 128, 142, 138, 155, 148, 165, 158, 172, 168, 185, 178, 195];
const maxTrend = Math.max(...trendData);

// Device breakdown
const deviceData = [
  { label: 'Mobile', value: 62, icon: Smartphone, color: '#00f0ff' },
  { label: 'Desktop', value: 28, icon: Monitor, color: '#7000ff' },
  { label: 'Tablet', value: 10, icon: Globe, color: '#ff00a0' },
];

// Browser breakdown
const browserData = [
  { label: 'Chrome', value: 58 },
  { label: 'Safari', value: 24 },
  { label: 'Firefox', value: 10 },
  { label: 'Edge', value: 5 },
  { label: 'Other', value: 3 },
];

// World map dots (simplified coordinates for demo)
const mapDots = [
  { x: 18, y: 32, city: 'New York', scans: 2340 },
  { x: 22, y: 38, city: 'London', scans: 1890 },
  { x: 48, y: 30, city: 'Tokyo', scans: 1560 },
  { x: 52, y: 55, city: 'Sydney', scans: 890 },
  { x: 26, y: 55, city: 'São Paulo', scans: 720 },
  { x: 44, y: 28, city: 'Shanghai', scans: 2100 },
  { x: 16, y: 42, city: 'San Francisco', scans: 1980 },
  { x: 24, y: 35, city: 'Berlin', scans: 1340 },
  { x: 50, y: 48, city: 'Singapore', scans: 1120 },
  { x: 35, y: 40, city: 'Dubai', scans: 980 },
];

// Conversion funnel
const funnelData = [
  { label: 'Scans', value: 24891, icon: Eye, color: 'bg-primary/20 text-primary' },
  { label: 'Card Views', value: 18642, icon: Users, color: 'bg-accent/20 text-accent' },
  { label: 'Clicks', value: 8940, icon: MousePointer, color: 'bg-secondary/20 text-secondary' },
  { label: 'Conversions', value: 3215, icon: ShoppingCart, color: 'bg-emerald-500/20 text-emerald-400' },
];

export default function Analytics() {
  const [timeRange, setTimeRange] = useState('30d');

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Analytics</h1>
          <p className="text-slate-400 text-sm mt-1">Deep dive into scan metrics & engagement</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {['7d', '30d', '90d', '1y'].map(r => (
            <button
              key={r}
              onClick={() => setTimeRange(r)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                timeRange === r
                  ? 'bg-primary/15 text-primary border border-primary/30'
                  : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Scan Trends */}
      <div className="glass rounded-xl p-5 border border-white/5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-white flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-primary" />
            Scan Trends
          </h3>
          <span className="text-xs text-slate-500">{trendData.reduce((a, b) => a + b, 0).toLocaleString()} total scans</span>
        </div>
        <div className="h-48 sm:h-56 flex items-end gap-[3px]">
          {trendData.map((v, i) => (
            <div key={i} className="flex-1 flex flex-col justify-end group relative">
              <div
                className="w-full rounded-t-sm transition-all duration-300 hover:opacity-80"
                style={{
                  height: `${(v / maxTrend) * 100}%`,
                  background: `linear-gradient(to top, #00f0ff44, ${i > trendData.length * 0.7 ? '#ff00a088' : i > trendData.length * 0.4 ? '#7000ff88' : '#00f0ff88'})`,
                }}
              />
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-2 py-1 rounded bg-black/80 text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                {v} scans
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-3 text-xs text-slate-500">
          <span>Jun 1</span>
          <span>Jun 10</span>
          <span>Jun 20</span>
          <span>Jun 30</span>
        </div>
      </div>

      {/* Device/Browser + Map */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Device & Browser */}
        <div className="space-y-6">
          <div className="glass rounded-xl p-5 border border-white/5">
            <h3 className="font-semibold text-white mb-4">Device Breakdown</h3>
            <div className="flex items-end justify-around h-40 gap-4">
              {deviceData.map(d => {
                const Icon = d.icon;
                return (
                  <div key={d.label} className="flex flex-col items-center gap-2 flex-1">
                    <div
                      className="w-full rounded-lg transition-all"
                      style={{
                        height: `${d.value * 2}px`,
                        background: `linear-gradient(to top, ${d.color}44, ${d.color}88)`,
                      }}
                    />
                    <Icon className="w-5 h-5" style={{ color: d.color }} />
                    <span className="text-xs text-slate-400">{d.label}</span>
                    <span className="text-sm font-medium text-white">{d.value}%</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="glass rounded-xl p-5 border border-white/5">
            <h3 className="font-semibold text-white mb-4">Browser Breakdown</h3>
            <div className="space-y-3">
              {browserData.map((b, i) => (
                <div key={b.label}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-slate-300">{b.label}</span>
                    <span className="text-xs text-slate-400">{b.value}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${b.value}%`,
                        background: i === 0 ? '#00f0ff' : i === 1 ? '#7000ff' : i === 2 ? '#ff00a0' : i === 3 ? '#f59e0b' : '#6b7280',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Geographic Map */}
        <div className="glass rounded-xl p-5 border border-white/5">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-secondary" />
            Geographic Distribution
          </h3>
          <div className="relative w-full aspect-[2/1] rounded-lg bg-white/[0.02] border border-white/5 overflow-hidden">
            {/* Simplified world map outline using SVG */}
            <svg viewBox="0 0 100 50" className="w-full h-full opacity-20">
              <path
                d="M10,15 Q15,10 20,12 T30,10 Q35,8 40,12 T50,10 Q55,12 60,10 T70,12 Q75,10 80,15 T90,12 M12,20 Q18,18 25,22 T35,20 Q40,18 45,22 T55,20 Q60,22 65,20 T75,22 Q80,20 85,22 M15,30 Q20,28 28,32 T38,30 Q42,28 48,32 T58,30 Q62,32 68,30 T78,32 M18,40 Q22,38 30,42 T40,40 Q44,38 50,42"
                stroke="currentColor"
                fill="none"
                className="text-slate-400"
                strokeWidth="0.5"
              />
              {/* Rough continent shapes */}
              <path d="M15,12 L22,10 L28,14 L26,20 L18,22 L14,18 Z" fill="currentColor" className="text-slate-600" />
              <path d="M30,10 L38,8 L42,12 L40,18 L34,20 L30,16 Z" fill="currentColor" className="text-slate-600" />
              <path d="M45,10 L55,8 L58,14 L54,20 L48,18 L44,14 Z" fill="currentColor" className="text-slate-600" />
              <path d="M48,30 L55,28 L58,35 L54,42 L48,40 L46,35 Z" fill="currentColor" className="text-slate-600" />
              <path d="M15,28 L22,26 L26,32 L22,38 L16,36 L14,32 Z" fill="currentColor" className="text-slate-600" />
            </svg>

            {/* Dots */}
            {mapDots.map((dot, i) => (
              <div
                key={i}
                className="absolute group cursor-pointer"
                style={{ left: `${dot.x}%`, top: `${dot.y}%` }}
              >
                <div className="map-dot" />
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 rounded-lg bg-black/80 backdrop-blur-sm border border-white/10 text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                  <p className="font-medium">{dot.city}</p>
                  <p className="text-slate-400">{dot.scans.toLocaleString()} scans</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {mapDots.slice(0, 4).map(d => (
              <div key={d.city} className="flex items-center gap-2 text-xs">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-slate-400">{d.city}</span>
                <span className="text-slate-200 ml-auto">{d.scans.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Conversion Funnel */}
      <div className="glass rounded-xl p-5 border border-white/5">
        <h3 className="font-semibold text-white mb-5">Conversion Funnel</h3>
        <div className="flex flex-col sm:flex-row items-stretch gap-3">
          {funnelData.map((step, i) => {
            const Icon = step.icon;
            const prevValue = i > 0 ? funnelData[i - 1].value : step.value;
            const conversion = i > 0 ? ((step.value / prevValue) * 100).toFixed(1) : '100';
            return (
              <div key={step.label} className="flex-1 flex items-center gap-3">
                <div className="flex-1 p-4 rounded-xl bg-white/[0.02] border border-white/5 text-center relative overflow-hidden">
                  <div className={`w-10 h-10 rounded-lg ${step.color} flex items-center justify-center mx-auto mb-2`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="text-lg font-bold text-white">{step.value.toLocaleString()}</p>
                  <p className="text-xs text-slate-400">{step.label}</p>
                  {i > 0 && (
                    <div className="absolute top-2 right-2 text-[10px] text-emerald-400">
                      {conversion}%
                    </div>
                  )}
                </div>
                {i < funnelData.length - 1 && (
                  <ArrowRight className="w-5 h-5 text-slate-600 flex-shrink-0 hidden sm:block" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
