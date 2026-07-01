import { useState, useRef } from 'react';
import {
  Search, Plus, Upload, Link2, Trash2, Check, X,
  Shirt, CreditCard, Box, Image
} from 'lucide-react';

interface Marker {
  id: number;
  name: string;
  type: 'card' | 'shirt' | 'hoodie' | 'other';
  targetImage: string | null;
  linkedTo: string;
  status: 'active' | 'inactive';
  scans: number;
}

const mockMarkers: Marker[] = [
  { id: 1, name: 'Business Card #1', type: 'card', targetImage: '/marker1.jpg', linkedTo: 'John Smith', status: 'active', scans: 1240 },
  { id: 2, name: 'AR T-Shirt #7', type: 'shirt', targetImage: '/marker2.jpg', linkedTo: 'Mike Chen', status: 'active', scans: 890 },
  { id: 3, name: 'Hoodie #3', type: 'hoodie', targetImage: null, linkedTo: 'Sarah Johnson', status: 'inactive', scans: 0 },
  { id: 4, name: 'Business Card #2', type: 'card', targetImage: '/marker4.jpg', linkedTo: 'Emily Davis', status: 'active', scans: 567 },
  { id: 5, name: 'Sticker Pack A', type: 'other', targetImage: '/marker5.jpg', linkedTo: 'Alex Kim', status: 'active', scans: 342 },
];

const typeIcons = {
  card: CreditCard,
  shirt: Shirt,
  hoodie: Box,
  other: Image,
};

export default function Markers() {
  const [search, setSearch] = useState('');
  const [markers, setMarkers] = useState<Marker[]>(mockMarkers);
  const [uploadingId, setUploadingId] = useState<number | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filtered = markers.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.linkedTo.toLowerCase().includes(search.toLowerCase())
  );

  const toggleStatus = (id: number) => {
    setMarkers(prev => prev.map(m => m.id === id ? { ...m, status: m.status === 'active' ? 'inactive' : 'active' } : m));
  };

  const deleteMarker = (id: number) => {
    setMarkers(prev => prev.filter(m => m.id !== id));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">AR Markers</h1>
          <p className="text-slate-400 text-sm mt-1">Manage physical-to-digital markers</p>
        </div>
        <button
          onClick={() => setShowCreate(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-[#0a0a0f] rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Marker
        </button>
      </div>

      <div className="glass rounded-xl p-4 border border-white/5">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search markers..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-primary/50"
          />
        </div>
      </div>

      {/* Markers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(marker => {
          const Icon = typeIcons[marker.type];
          return (
            <div key={marker.id} className="glass rounded-xl border border-white/5 p-5 group hover:border-white/10 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    marker.type === 'card' ? 'bg-primary/10 text-primary' :
                    marker.type === 'shirt' ? 'bg-accent/10 text-accent' :
                    marker.type === 'hoodie' ? 'bg-secondary/10 text-secondary' :
                    'bg-slate-700/30 text-slate-400'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-200">{marker.name}</p>
                    <p className="text-xs text-slate-500 capitalize">{marker.type}</p>
                  </div>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => deleteMarker(marker.id)}
                    className="p-2.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-400/10 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Target Image */}
              <div className="mb-4">
                {marker.targetImage ? (
                  <div className="w-full h-32 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center relative overflow-hidden">
                    <div className="text-center">
                      <Image className="w-8 h-8 mx-auto text-slate-500 mb-2" />
                      <p className="text-xs text-slate-500">Target image uploaded</p>
                    </div>
                    <div className="absolute top-2 right-2">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs">Ready</span>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => { setUploadingId(marker.id); fileInputRef.current?.click(); }}
                    className="w-full h-32 rounded-lg border border-dashed border-white/10 flex flex-col items-center justify-center gap-2 hover:border-primary/30 hover:bg-white/[0.02] transition-all"
                  >
                    <Upload className="w-6 h-6 text-slate-500" />
                    <span className="text-xs text-slate-500">Upload target image</span>
                  </button>
                )}
              </div>

              {/* Linked To */}
              <div className="flex items-center gap-2 mb-3 text-sm">
                <Link2 className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-slate-400">Linked to:</span>
                <span className="text-slate-200 font-medium">{marker.linkedTo}</span>
              </div>

              {/* Stats + Toggle */}
              <div className="flex items-center justify-between pt-3 border-t border-white/5">
                <span className="text-xs text-slate-500">{marker.scans.toLocaleString()} scans</span>
                <button
                  onClick={() => toggleStatus(marker.id)}
                  className={`toggle ${marker.status === 'active' ? 'active' : ''}`}
                />
              </div>
            </div>
          );
        })}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.[0] && uploadingId) {
            setMarkers(prev => prev.map(m => m.id === uploadingId ? { ...m, targetImage: URL.createObjectURL(e.target.files![0]) } : m));
            setUploadingId(null);
          }
        }}
      />

      {/* Create Modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={() => setShowCreate(false)}>
          <div className="glass-strong rounded-2xl p-6 border border-white/10 w-full max-w-md mx-4" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-semibold text-white">Create Marker</h3>
              <button onClick={() => setShowCreate(false)} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-slate-400 mb-1.5 block">Marker Name</label>
                <input type="text" className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-primary/50" placeholder="e.g. Business Card #3" />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1.5 block">Type</label>
                <div className="grid grid-cols-4 gap-2">
                  {(['card', 'shirt', 'hoodie', 'other'] as const).map(t => {
                    const I = typeIcons[t];
                    return (
                      <button key={t} className="p-3 rounded-lg border border-white/10 hover:border-primary/30 hover:bg-white/[0.02] transition-all text-center">
                        <I className="w-5 h-5 mx-auto text-slate-400 mb-1" />
                        <span className="text-xs text-slate-500 capitalize">{t}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1.5 block">Link to Card/Employee</label>
                <select className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-primary/50">
                  <option>John Smith</option>
                  <option>Sarah Johnson</option>
                  <option>Mike Chen</option>
                  <option>Emily Davis</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1.5 block">Target Image</label>
                <div className="w-full h-28 rounded-lg border border-dashed border-white/10 flex flex-col items-center justify-center gap-2 hover:border-primary/30 transition-all cursor-pointer">
                  <Upload className="w-6 h-6 text-slate-500" />
                  <span className="text-xs text-slate-500">Drop image or click to upload</span>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={() => setShowCreate(false)} className="flex-1 px-4 py-2.5 rounded-lg border border-white/10 text-sm text-slate-300 hover:bg-white/5">Cancel</button>
                <button onClick={() => setShowCreate(false)} className="flex-1 px-4 py-2.5 rounded-lg bg-primary text-[#0a0a0f] text-sm font-medium hover:bg-primary/90">Create Marker</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
