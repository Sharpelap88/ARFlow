import { useState } from 'react';
import {
  Search, Plus, Edit2, Trash2, Mail, Phone, MapPin,
  Star, Briefcase, GraduationCap, Shirt, Link2
} from 'lucide-react';

interface Employee {
  id: number;
  name: string;
  role: string;
  department: string;
  email: string;
  phone: string;
  location: string;
  avatar: string;
  skills: string[];
  markerLinked: boolean;
  projects: number;
}

const mockEmployees: Employee[] = [
  { id: 1, name: 'John Smith', role: 'CEO', department: 'Executive', email: 'john@techcorp.com', phone: '+1 555-0101', location: 'San Francisco, CA', avatar: 'JS', skills: ['Leadership', 'Strategy', 'Sales'], markerLinked: true, projects: 12 },
  { id: 2, name: 'Sarah Johnson', role: 'Marketing Director', department: 'Marketing', email: 'sarah@techcorp.com', phone: '+1 555-0102', location: 'New York, NY', avatar: 'SJ', skills: ['SEO', 'Content', 'Analytics'], markerLinked: true, projects: 8 },
  { id: 3, name: 'Mike Chen', role: 'Sales Lead', department: 'Sales', email: 'mike@techcorp.com', phone: '+1 555-0103', location: 'Austin, TX', avatar: 'MC', skills: ['Negotiation', 'CRM', 'Presentation'], markerLinked: true, projects: 15 },
  { id: 4, name: 'Emily Davis', role: 'Product Manager', department: 'Product', email: 'emily@techcorp.com', phone: '+1 555-0104', location: 'Seattle, WA', avatar: 'ED', skills: ['Agile', 'UX', 'Roadmapping'], markerLinked: false, projects: 6 },
  { id: 5, name: 'Alex Kim', role: 'Engineering Lead', department: 'Engineering', email: 'alex@techcorp.com', phone: '+1 555-0105', location: 'Remote', avatar: 'AK', skills: ['React', 'Node.js', 'Architecture'], markerLinked: true, projects: 9 },
];

export default function Employees() {
  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  const [employees] = useState<Employee[]>(mockEmployees);
  const [showDetail, setShowDetail] = useState<Employee | null>(null);

  const departments = ['All', ...Array.from(new Set(employees.map(e => e.department)))];

  const filtered = employees.filter(e => {
    const matchesSearch = e.name.toLowerCase().includes(search.toLowerCase()) ||
                          e.role.toLowerCase().includes(search.toLowerCase());
    const matchesDept = selectedDept === 'All' || e.department === selectedDept;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Employees</h1>
          <p className="text-slate-400 text-sm mt-1">Team directory & AR marker linking</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-[#0a0a0f] rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors">
          <Plus className="w-4 h-4" />
          Add Employee
        </button>
      </div>

      {/* Filters */}
      <div className="glass rounded-xl p-4 border border-white/5 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search employees..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-primary/50"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {departments.map(dept => (
            <button
              key={dept}
              onClick={() => setSelectedDept(dept)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                selectedDept === dept
                  ? 'bg-primary/15 text-primary border border-primary/30'
                  : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      {/* Employee Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(emp => (
          <div
            key={emp.id}
            onClick={() => setShowDetail(emp)}
            className="glass rounded-xl border border-white/5 p-5 cursor-pointer hover:border-white/10 transition-all group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/30 via-accent/30 to-secondary/30 flex items-center justify-center text-sm font-bold text-white">
                  {emp.avatar}
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-200">{emp.name}</p>
                  <p className="text-xs text-slate-400">{emp.role}</p>
                </div>
              </div>
              {emp.markerLinked && (
                <div className="px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 flex items-center gap-1">
                  <Shirt className="w-3 h-3 text-primary" />
                  <span className="text-xs text-primary">AR</span>
                </div>
              )}
            </div>

            <div className="space-y-2 mb-4">
              <p className="text-xs text-slate-400 flex items-center gap-1.5">
                <Mail className="w-3 h-3" /> {emp.email}
              </p>
              <p className="text-xs text-slate-400 flex items-center gap-1.5">
                <Phone className="w-3 h-3" /> {emp.phone}
              </p>
              <p className="text-xs text-slate-400 flex items-center gap-1.5">
                <MapPin className="w-3 h-3" /> {emp.location}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {emp.skills.map(skill => (
                <span key={skill} className="px-2 py-0.5 rounded-full bg-white/5 text-[10px] text-slate-400 border border-white/5">
                  {skill}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-white/5">
              <span className="text-xs text-slate-500">{emp.projects} projects</span>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-2.5 rounded-lg text-slate-400 hover:text-accent hover:bg-accent/10">
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button className="p-2.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-400/10">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {showDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={() => setShowDetail(null)}>
          <div className="glass-strong rounded-2xl p-6 border border-white/10 w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/30 via-accent/30 to-secondary/30 flex items-center justify-center text-lg font-bold text-white">
                {showDetail.avatar}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">{showDetail.name}</h3>
                <p className="text-sm text-slate-400">{showDetail.role} · {showDetail.department}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-lg bg-white/5 border border-white/5">
                  <p className="text-xs text-slate-500 mb-1">Email</p>
                  <p className="text-sm text-slate-200">{showDetail.email}</p>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-white/5">
                  <p className="text-xs text-slate-500 mb-1">Phone</p>
                  <p className="text-sm text-slate-200">{showDetail.phone}</p>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-white/5 border border-white/5">
                <p className="text-xs text-slate-500 mb-2">Skills</p>
                <div className="flex flex-wrap gap-2">
                  {showDetail.skills.map(s => (
                    <span key={s} className="px-2.5 py-1 rounded-full bg-accent/10 text-accent text-xs border border-accent/20">{s}</span>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-lg bg-white/5 border border-white/5">
                <p className="text-xs text-slate-500 mb-2">AR Marker Status</p>
                <div className="flex items-center gap-3">
                  {showDetail.markerLinked ? (
                    <>
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Shirt className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-200">Linked to AR marker</p>
                        <p className="text-xs text-slate-500">Business card + T-shirt active</p>
                      </div>
                      <span className="ml-auto px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs border border-emerald-500/20">Active</span>
                    </>
                  ) : (
                    <>
                      <div className="w-8 h-8 rounded-lg bg-slate-700/30 flex items-center justify-center">
                        <Link2 className="w-4 h-4 text-slate-500" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-200">No marker linked</p>
                        <p className="text-xs text-slate-500">Link an AR marker to activate</p>
                      </div>
                      <button className="ml-auto px-3 py-1.5 rounded-lg bg-primary/15 text-primary text-xs border border-primary/30 hover:bg-primary/25 transition-colors">
                        Link
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="p-3 rounded-lg bg-white/5 border border-white/5">
                <p className="text-xs text-slate-500 mb-2">Portfolio & Projects</p>
                <div className="space-y-2">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/[0.02] transition-colors">
                      <Briefcase className="w-4 h-4 text-slate-500" />
                      <div className="flex-1">
                        <p className="text-sm text-slate-300">Project {i + 1}</p>
                        <p className="text-xs text-slate-500">Completed 2026</p>
                      </div>
                      <Star className="w-3.5 h-3.5 text-amber-400" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowDetail(null)}
              className="w-full mt-5 px-4 py-2.5 rounded-lg border border-white/10 text-sm text-slate-300 hover:bg-white/5 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
