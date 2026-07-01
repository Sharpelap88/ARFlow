import { useState } from 'react';
import {
  Search, Plus, Edit2, Trash2, Image, Video, FileText, Newspaper,
  Box, Eye, Upload, Bold, Italic, List, Link
} from 'lucide-react';

interface ContentItem {
  id: number;
  title: string;
  type: 'news' | 'product' | 'video' | 'case_study' | 'doc';
  status: 'published' | 'draft';
  views: number;
  created: string;
  author: string;
}

const mockContent: ContentItem[] = [
  { id: 1, title: 'Product Launch: XAIP v2.0', type: 'news', status: 'published', views: 1240, created: '2026-06-28', author: 'Sarah J' },
  { id: 2, title: 'Enterprise Solution Overview', type: 'product', status: 'published', views: 890, created: '2026-06-25', author: 'John S' },
  { id: 3, title: 'Getting Started with AR Cards', type: 'video', status: 'published', views: 2341, created: '2026-06-20', author: 'Mike C' },
  { id: 4, title: 'TechCorp Case Study', type: 'case_study', status: 'published', views: 567, created: '2026-06-15', author: 'Emily D' },
  { id: 5, title: 'API Documentation', type: 'doc', status: 'draft', views: 0, created: '2026-06-10', author: 'Alex K' },
  { id: 6, title: 'Q3 Marketing Plan', type: 'news', status: 'draft', views: 0, created: '2026-06-05', author: 'Sarah J' },
];

const typeConfig = {
  news: { icon: Newspaper, color: 'text-primary bg-primary/10 border-primary/20', label: 'News' },
  product: { icon: Box, color: 'text-accent bg-accent/10 border-accent/20', label: 'Product' },
  video: { icon: Video, color: 'text-secondary bg-secondary/10 border-secondary/20', label: 'Video' },
  case_study: { icon: FileText, color: 'text-amber-400 bg-amber-400/10 border-amber-400/20', label: 'Case Study' },
  doc: { icon: FileText, color: 'text-slate-400 bg-slate-400/10 border-slate-400/20', label: 'Document' },
};

export default function Content() {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [content, setContent] = useState<ContentItem[]>(mockContent);
  const [showEditor, setShowEditor] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [markdownText, setMarkdownText] = useState('# Hello World\n\nWrite your content here using **markdown**...\n\n- Point one\n- Point two\n- Point three');

  const filtered = content.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === 'all' || c.type === filterType;
    return matchesSearch && matchesType;
  });

  const deleteContent = (id: number) => {
    setContent(prev => prev.filter(c => c.id !== id));
  };

  // Simple markdown preview renderer
  const renderMarkdown = (text: string) => {
    return text
      .replace(/^# (.*$)/gim, '<h1 class="text-xl font-bold text-white mb-3">$1</h1>')
      .replace(/^## (.*$)/gim, '<h2 class="text-lg font-semibold text-slate-200 mb-2">$1</h2>')
      .replace(/\*\*(.*?)\*\*/gim, '<strong class="text-white">$1</strong>')
      .replace(/\*(.*?)\*/gim, '<em class="text-slate-300">$1</em>')
      .replace(/^- (.*$)/gim, '<li class="text-slate-300 ml-4 mb-1">$1</li>')
      .replace(/\n/gim, '<br/>');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Content</h1>
          <p className="text-slate-400 text-sm mt-1">Manage news, products, videos & more</p>
        </div>
        <button
          onClick={() => { setShowEditor(true); setEditingId(null); }}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-[#0a0a0f] rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Content
        </button>
      </div>

      {/* Filters */}
      <div className="glass rounded-xl p-4 border border-white/5 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search content..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-primary/50"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['all', 'news', 'product', 'video', 'case_study', 'doc'].map(t => (
            <button
              key={t}
              onClick={() => setFilterType(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filterType === t
                  ? 'bg-primary/15 text-primary border border-primary/30'
                  : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              {t === 'all' ? 'All' : t === 'case_study' ? 'Case Study' : t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(item => {
          const cfg = typeConfig[item.type];
          const Icon = cfg.icon;
          return (
            <div key={item.id} className="glass rounded-xl border border-white/5 p-5 group hover:border-white/10 transition-all">
              <div className="flex items-start justify-between mb-3">
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border flex items-center gap-1 ${cfg.color}`}>
                  <Icon className="w-3 h-3" />
                  {cfg.label}
                </span>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => { setEditingId(item.id); setShowEditor(true); }}
                    className="p-2.5 rounded-lg text-slate-400 hover:text-accent hover:bg-accent/10"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => deleteContent(item.id)}
                    className="p-2.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-400/10"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <h3 className="text-sm font-medium text-slate-200 mb-2 line-clamp-2">{item.title}</h3>

              <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
                <span className="flex items-center gap-1">
                  <Eye className="w-3 h-3" /> {item.views.toLocaleString()}
                </span>
                <span>{item.created}</span>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/5">
                <span className="text-xs text-slate-500">By {item.author}</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                  item.status === 'published'
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                }`}>
                  {item.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Editor Modal */}
      {showEditor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={() => setShowEditor(false)}>
          <div className="glass-strong rounded-2xl border border-white/10 w-full max-w-3xl mx-4 max-h-[90vh] overflow-hidden flex flex-col" onClick={e => e.stopPropagation()}>
            {/* Editor Header */}
            <div className="p-4 border-b border-white/5 flex items-center justify-between flex-shrink-0">
              <h3 className="text-lg font-semibold text-white">{editingId ? 'Edit Content' : 'Create Content'}</h3>
              <button onClick={() => setShowEditor(false)} className="text-slate-400 hover:text-white">
                <span className="text-xl">&times;</span>
              </button>
            </div>

            <div className="p-4 space-y-4 overflow-y-auto flex-1">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-400 mb-1.5 block">Title</label>
                  <input type="text" className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-primary/50" placeholder="Content title..." />
                </div>
                <div>
                  <label className="text-xs text-slate-400 mb-1.5 block">Type</label>
                  <select className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-primary/50">
                    <option>News</option>
                    <option>Product</option>
                    <option>Video</option>
                    <option>Case Study</option>
                    <option>Document</option>
                  </select>
                </div>
              </div>

              {/* Toolbar */}
              <div className="flex items-center gap-1 p-2 rounded-lg bg-white/5 border border-white/5">
                <button className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-white/5"><Bold className="w-4 h-4" /></button>
                <button className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-white/5"><Italic className="w-4 h-4" /></button>
                <div className="w-px h-5 bg-white/10 mx-1" />
                <button className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-white/5"><List className="w-4 h-4" /></button>
                <button className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-white/5"><Link className="w-4 h-4" /></button>
                <div className="w-px h-5 bg-white/10 mx-1" />
                <button className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-white/5"><Image className="w-4 h-4" /></button>
                <button className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-white/5"><Video className="w-4 h-4" /></button>
              </div>

              {/* Split Editor */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-[300px]">
                <div>
                  <label className="text-xs text-slate-400 mb-1.5 block">Markdown</label>
                  <textarea
                    value={markdownText}
                    onChange={e => setMarkdownText(e.target.value)}
                    className="w-full h-full min-h-[280px] px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-200 font-mono focus:outline-none focus:border-primary/50 resize-none"
                    placeholder="# Write in markdown..."
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 mb-1.5 block">Preview</label>
                  <div
                    className="w-full h-full min-h-[280px] px-3 py-2 bg-white/[0.02] border border-white/5 rounded-lg text-sm overflow-y-auto"
                    dangerouslySetInnerHTML={{ __html: renderMarkdown(markdownText) }}
                  />
                </div>
              </div>

              {/* Media Upload */}
              <div>
                <label className="text-xs text-slate-400 mb-1.5 block">Media</label>
                <div className="w-full h-28 rounded-lg border border-dashed border-white/10 flex flex-col items-center justify-center gap-2 hover:border-primary/30 hover:bg-white/[0.02] transition-all cursor-pointer">
                  <Upload className="w-6 h-6 text-slate-500" />
                  <span className="text-xs text-slate-500">Drop images/videos or click to upload</span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-white/5 flex gap-3 flex-shrink-0">
              <button onClick={() => setShowEditor(false)} className="flex-1 px-4 py-2.5 rounded-lg border border-white/10 text-sm text-slate-300 hover:bg-white/5">Cancel</button>
              <button className="px-4 py-2.5 rounded-lg bg-white/5 text-sm text-slate-300 border border-white/10 hover:bg-white/10">Save Draft</button>
              <button onClick={() => setShowEditor(false)} className="flex-1 px-4 py-2.5 rounded-lg bg-primary text-[#0a0a0f] text-sm font-medium hover:bg-primary/90">Publish</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
