import { useState } from 'react';
import {
  Scan, CreditCard, Users, TrendingUp, ArrowUpRight,
  ArrowDownRight, Activity, Eye, MousePointer
} from 'lucide-react';

const stats = [
  { label: 'Total Scans', value: '24,891', change: '+12.5%', up: true, icon: Scan, color: 'primary' as const },
  { label: 'Active Cards', value: '156', change: '+8', up: true, icon: CreditCard, color: 'accent' as const },
  { label: 'Unique Visitors', value: '18,432', change: '+23.1%', up: true, icon: Users, color: 'secondary' as const },
  { label: 'Conversions', value: '3.2%', change: '-0.4%', up: false, icon: TrendingUp, color: 'primary' as const },
];

const colorMap = {
  primary: 'from-primary/20 to-primary/5 text-primary border-primary/20',
  accent: 'from-accent/20 to-accent/5 text-accent border-accent/20',
  secondary: 'from-secondary/20 to-secondary/5 text-secondary border-secondary/20',
};

const recentActivity = [
  { id: 1, action: 'Card scanned', detail: 'John Smith\'s card via QR', time: '2 min ago', type: 'scan' },
  { id: 2, action: 'New card created', detail: 'Sarah Johnson — Marketing', time: '15 min ago', type: 'create' },
  { id: 3, action: 'AR marker activated', detail: 'Business card #42', time: '32 min ago', type: 'marker' },
  { id: 4, action: 'Content updated', detail: 'Product showcase video', time: '1 hr ago', type: 'content' },
  { id: 5, action: 'Employee linked', detail: 'Mike Chen ↔ Marker #7', time: '2 hrs ago', type: 'link' },
  { id: 6, action: 'High traffic alert', detail: '1,200 scans in 1 hour', time: '3 hrs ago', type: 'alert' },
];

const topCards = [
  { name: 'John Smith', role: 'CEO', scans: 3420, ctr: '4.8%', trend: '+15%' },
  { name: 'Sarah Johnson', role: 'Marketing Director', scans: 2891, ctr: '3.9%', trend: '+22%' },
  { name: 'Mike Chen', role: 'Sales Lead', scans: 2156, ctr: '5.1%', trend: '+8%' },
  { name: 'Emily Davis', role: 'Product Manager', scans: 1834, ctr: '3.2%', trend: '+31%' },
  { name: 'Alex Kim', role: 'Engineering Lead', scans: 1542, ctr: '2.8%', trend: '+12%' },
];

// Simple SVG bar chart
function ScanChart() {
  const data = [45, 62, 38, 75, 55, 89, 72, 95, 68, 82, 58, 91, 77, 85, 63, 98, 71, 88, 54, 79, 66, 92, 48, 83, 70, 87, 59, 94, 73, 80];
  const max = Math.max(...data);
  const width = 100 / data.length;

  return (
    <div className="w-full h-48 flex items-end gap-[2px]">
      {data.map((v, i) => (
        <div
          key={i}
          className="rounded-t-sm transition-all duration-300 hover:opacity-80"
          style={{
            width: `${width}%`,
            height: `${(v / max) * 100}%`,
            background: `linear-gradient(to top, ${i % 3 === 0 ? '#00f0ff' : i % 3 === 1 ? '#7000ff' : '#ff00a0'}88, ${i % 3 === 0 ? '#00f0ff' : i % 3 === 1 ? '#7000ff' : '#ff00a0'}22)`,
          }}
        />
      ))}
    </div>
  );
}

export default function Dashboard() {
  const [timeRange, setTimeRange] = useState('7d');

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-slate-400 text-sm mt-1">Overview of your XAIP platform</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {['24h', '7d', '30d', '90d'].map((r) => (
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

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={`glass rounded-xl p-5 border bg-gradient-to-br ${colorMap[stat.color]} glow-${stat.color}`}
          >
            <div className="flex items-center justify-between mb-3">
              <stat.icon className="w-5 h-5 opacity-70" />
              <span className={`flex items-center gap-1 text-xs font-medium ${stat.up ? 'text-emerald-400' : 'text-red-400'}`}>
                {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.change}
              </span>
            </div>
            <div className="text-2xl font-bold text-white">{stat.value}</div>
            <div className="text-xs text-slate-400 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Chart + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Scan Activity Chart */}
        <div className="lg:col-span-2 glass rounded-xl p-5 border border-white/5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-primary" />
              Scan Activity
            </h3>
            <span className="text-xs text-slate-400">Last 30 days</span>
          </div>
          <ScanChart />
          <div className="flex justify-between mt-3 text-xs text-slate-500">
            <span>Jun 1</span>
            <span>Jun 15</span>
            <span>Jun 30</span>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="glass rounded-xl p-5 border border-white/5">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
            <Eye className="w-4 h-4 text-secondary" />
            Recent Activity
          </h3>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {recentActivity.map((a) => (
              <div key={a.id} className="flex items-start gap-3 group">
                <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                  a.type === 'scan' ? 'bg-primary' :
                  a.type === 'create' ? 'bg-accent' :
                  a.type === 'marker' ? 'bg-secondary' :
                  a.type === 'alert' ? 'bg-amber-400' : 'bg-slate-400'
                }`} />
                <div className="min-w-0">
                  <p className="text-sm text-slate-200 font-medium truncate">{a.action}</p>
                  <p className="text-xs text-slate-400 truncate">{a.detail}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Performing Cards */}
      <div className="glass rounded-xl border border-white/5 overflow-hidden">
        <div className="p-5 border-b border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <h3 className="font-semibold text-white flex items-center gap-2">
            <MousePointer className="w-4 h-4 text-accent" />
            Top Performing Cards
          </h3>
          <button className="text-xs text-primary hover:text-primary/80 transition-colors">
            View All →
          </button>
        </div>
        <div className="overflow-x-auto -mx-px">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="text-xs text-slate-500 border-b border-white/5">
                <th className="text-left px-5 py-3 font-medium">Name</th>
                <th className="text-left px-5 py-3 font-medium">Role</th>
                <th className="text-right px-5 py-3 font-medium">Scans</th>
                <th className="text-right px-5 py-3 font-medium">CTR</th>
                <th className="text-right px-5 py-3 font-medium">Trend</th>
              </tr>
            </thead>
            <tbody>
              {topCards.map((card, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center text-xs font-bold">
                        {card.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-sm text-slate-200 font-medium">{card.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-sm text-slate-400">{card.role}</td>
                  <td className="px-5 py-3 text-sm text-slate-200 text-right font-medium">{card.scans.toLocaleString()}</td>
                  <td className="px-5 py-3 text-sm text-primary text-right">{card.ctr}</td>
                  <td className="px-5 py-3 text-sm text-emerald-400 text-right">{card.trend}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
