import { useState } from 'react';
import {
  Search, Plus, QrCode, Edit2, Trash2, Eye, Check, X,
  Link, Phone, Mail, Globe, Linkedin, Twitter, Github
} from 'lucide-react';

interface CardItem {
  id: number;
  name: string;
  title: string;
  company: string;
  email: string;
  phone: string;
  active: boolean;
  scans: number;
  created: string;
}

const mockCards: CardItem[] = [
  { id: 1, name: 'John Smith', title: 'CEO', company: 'TechCorp', email: 'john@techcorp.com', phone: '+1 555-0101', active: true, scans: 3420, created: '2026-06-15' },
  { id: 2, name: 'Sarah Johnson', title: 'Marketing Director', company: 'TechCorp', email: 'sarah@techcorp.com', phone: '+1 555-0102', active: true, scans: 2891, created: '2026-06-14' },
  { id: 3, name: 'Mike Chen', title: 'Sales Lead', company: 'TechCorp', email: 'mike@techcorp.com', phone: '+1 555-0103', active: true, scans: 2156, created: '2026-06-10' },
  { id: 4, name: 'Emily Davis', title: 'Product Manager', company: 'Innovate Inc', email: 'emily@innovate.com', phone: '+1 555-0104', active: false, scans: 1834, created: '2026-06-08' },
  { id: 5, name: 'Alex Kim', title: 'Engineering Lead', company: 'Innovate Inc', email: 'alex@innovate.com', phone: '+1 555-0105', active: true, scans: 1542, created: '2026-06-05' },
];

export default function Cards() {
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [cards, setCards] = useState<CardItem[]>(mockCards);
  const [previewId, setPreviewId] = useState<number | null>(null);

  const filtered = cards.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    c.company.toLowerCase().includes(search.toLowerCase())
  );

  const toggleActive = (id: number) => {
    setCards(prev => prev.map(c => c.id === id ? { ...c, active: !c.active } : c));
  };

  const deleteCard = (id: number) => {
    setCards(prev => prev.filter(c => c.id !== id));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Cards</h1>
          <p className="text-slate-400 text-sm mt-1">Manage digital business cards</p>
        </div>
        <button
          onClick={() => { setShowForm(true); setEditingId(null); }}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-[#0a0a0f] rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Card
        </button>
      </div>

      {/* Search */}
      <div className="glass rounded-xl p-4 border border-white/5">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search cards..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20"
          />
        </div>
      </div>

      {/* Cards Table */}
      <div className="glass rounded-xl border border-white/5 overflow-hidden">
        <div className="overflow-x-auto -mx-px">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="text-xs text-slate-500 border-b border-white/5">
                <th className="text-left px-5 py-3 font-medium">Card</th>
                <th className="text-left px-5 py-3 font-medium">Contact</th>
                <th className="text-right px-5 py-3 font-medium">Scans</th>
                <th className="text-center px-5 py-3 font-medium">Status</th>
                <th className="text-right px-5 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(card => (
                <tr key={card.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center text-sm font-bold">
                        {card.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-sm text-slate-200 font-medium">{card.name}</p>
                        <p className="text-xs text-slate-400">{card.title} · {card.company}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <div className="space-y-1">
                      <p className="text-xs text-slate-400 flex items-center gap-1">
                        <Mail className="w-3 h-3" /> {card.email}
                      </p>
                      <p className="text-xs text-slate-400 flex items-center gap-1">
                        <Phone className="w-3 h-3" /> {card.phone}
                      </p>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-sm text-slate-200 text-right font-medium">{card.scans.toLocaleString()}</td>
                  <td className="px-5 py-3 text-center">
                    <button
                      onClick={() => toggleActive(card.id)}
                      className={`toggle mx-auto ${card.active ? 'active' : ''}`}
                    />
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => setPreviewId(previewId === card.id ? null : card.id)}
                        className="p-2.5 rounded-lg text-slate-400 hover:text-primary hover:bg-primary/10 transition-colors"
                        title="QR Preview"
                      >
                        <QrCode className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => { setEditingId(card.id); setShowForm(true); }}
                        className="p-2.5 rounded-lg text-slate-400 hover:text-accent hover:bg-accent/10 transition-colors"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteCard(card.id)}
                        className="p-2.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-400/10 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="p-10 text-center text-slate-500">
            <Search className="w-8 h-8 mx-auto mb-2 opacity-30" />
            <p>No cards found</p>
          </div>
        )}
      </div>

      {/* QR Preview Modal */}
      {previewId !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={() => setPreviewId(null)}>
          <div className="glass-strong rounded-2xl p-8 border border-white/10 text-center" onClick={e => e.stopPropagation()}>
            <div className="w-48 h-48 mx-auto mb-4 rounded-xl bg-white p-3 flex items-center justify-center">
              {/* Simulated QR code */}
              <div className="w-full h-full grid grid-cols-8 grid-rows-8 gap-[2px]">
                {Array.from({ length: 64 }).map((_, i) => (
                  <div key={i} className={`rounded-sm ${Math.random() > 0.5 ? 'bg-black' : 'bg-transparent'}`} />
                ))}
              </div>
            </div>
            <p className="text-white font-medium">{cards.find(c => c.id === previewId)?.name}</p>
            <p className="text-xs text-slate-400 mt-1">Scan to view digital card</p>
            <button
              onClick={() => setPreviewId(null)}
              className="mt-4 px-4 py-2 text-sm text-slate-400 hover:text-white transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Create/Edit Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={() => setShowForm(false)}>
          <div className="glass-strong rounded-2xl p-6 border border-white/10 w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-semibold text-white">{editingId ? 'Edit Card' : 'Create New Card'}</h3>
              <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-slate-400 mb-1.5 block">Full Name</label>
                <input type="text" className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-primary/50" placeholder="John Smith" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-400 mb-1.5 block">Title</label>
                  <input type="text" className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-primary/50" placeholder="CEO" />
                </div>
                <div>
                  <label className="text-xs text-slate-400 mb-1.5 block">Company</label>
                  <input type="text" className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-primary/50" placeholder="TechCorp" />
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1.5 block">Email</label>
                <input type="email" className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-primary/50" placeholder="john@company.com" />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1.5 block">Phone</label>
                <input type="tel" className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-primary/50" placeholder="+1 555-0100" />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1.5 block">Social Links</label>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Linkedin className="w-4 h-4 text-slate-500" />
                    <input type="text" className="flex-1 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-primary/50" placeholder="LinkedIn URL" />
                  </div>
                  <div className="flex items-center gap-2">
                    <Twitter className="w-4 h-4 text-slate-500" />
                    <input type="text" className="flex-1 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-primary/50" placeholder="Twitter/X URL" />
                  </div>
                  <div className="flex items-center gap-2">
                    <Github className="w-4 h-4 text-slate-500" />
                    <input type="text" className="flex-1 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-primary/50" placeholder="GitHub URL" />
                  </div>
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1.5 block">Content Selection</label>
                <div className="flex flex-wrap gap-2">
                  {['News', 'Products', 'Videos', 'Case Studies', 'Portfolio'].map(tag => (
                    <button key={tag} className="px-3 py-1 rounded-full text-xs border border-white/10 text-slate-300 hover:border-primary/50 hover:text-primary transition-colors">
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowForm(false)}
                  className="flex-1 px-4 py-2.5 rounded-lg border border-white/10 text-sm text-slate-300 hover:bg-white/5 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setShowForm(false)}
                  className="flex-1 px-4 py-2.5 rounded-lg bg-primary text-[#0a0a0f] text-sm font-medium hover:bg-primary/90 transition-colors"
                >
                  {editingId ? 'Save Changes' : 'Create Card'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
