import { 
  Users, 
  UserPlus, 
  Mail, 
  GraduationCap, 
  Search, 
  ExternalLink,
  ChevronRight,
  TrendingUp,
  MoreVertical
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

export default function GroupManager() {
  const [filter, setFilter] = useState('all');

  const groups = [
    { 
      id: '1', 
      title: 'Real-time Flood Monitoring with SMS Alerts', 
      members: ['Alice Doe', 'Bob Smith', 'Charlie Brown'],
      adviser: 'Dr. Maria Clara',
      progress: 85,
      status: 'mock'
    },
    { 
      id: '2', 
      title: 'AI-Based Crop Disease Classifier', 
      members: ['John Doe', 'Jane Doe'],
      adviser: 'Prof. Juan Dela Cruz',
      progress: 45,
      status: 'chapter'
    },
    { 
      id: '3', 
      title: 'Blockchain for Academic Records', 
      members: ['Peter Parker', 'Gwen Stacy'],
      adviser: 'Dr. Tony Stark',
      progress: 100,
      status: 'completed'
    },
  ];

  const statusMap: Record<string, { label: string, color: string }> = {
    'proposal': { label: 'Proposal', color: 'bg-slate-100 text-slate-500' },
    'chapter': { label: 'Chapter Writing', color: 'bg-blue-100 text-blue-600' },
    'mock': { label: 'Mock Defense', color: 'bg-amber-100 text-amber-600' },
    'final': { label: 'Final Defense', color: 'bg-brand-primary bg-opacity-10 text-brand-primary' },
    'revision': { label: 'Revisions', color: 'bg-purple-100 text-purple-600' },
    'completed': { label: 'Completed', color: 'bg-emerald-100 text-emerald-600' },
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Research Groups</h1>
          <p className="text-slate-500 mt-1">Oversee groups, track milestones, and assign advisers.</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-primary text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-brand-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
          <UserPlus className="w-5 h-5" />
          Create New Group
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between mb-2">
            <div className="relative w-full max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search groups, titles, or members..." 
                className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl shadow-sm outline-none focus:ring-2 focus:ring-brand-accent/20 transition-all"
              />
            </div>
            <div className="flex gap-2 ml-4">
              <button className="p-3 bg-white border border-slate-200 rounded-xl text-slate-500 hover:bg-slate-50 hover:text-brand-accent transition-all shadow-sm">
                <TrendingUp className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {groups.map((group) => (
              <motion.div 
                key={group.id} 
                className="glass-card p-6 flex flex-col md:flex-row gap-6 items-start md:items-center hover:shadow-lg hover:translate-y-[-2px] transition-all cursor-pointer group"
              >
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-300 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                  <Users className="w-8 h-8" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="text-lg font-bold text-slate-800 tracking-tight truncate">{group.title}</h3>
                    <span className={cn("px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest", statusMap[group.status].color)}>
                      {statusMap[group.status].label}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
                    <div className="flex -space-x-2">
                      {group.members.map((m, idx) => (
                        <div key={idx} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200" title={m}></div>
                      ))}
                    </div>
                    <span className="font-medium">•</span>
                    <span className="flex items-center gap-1.5 font-medium">
                      <GraduationCap className="w-4 h-4 text-brand-accent" />
                      {group.adviser}
                    </span>
                  </div>

                  <div className="mt-4 w-full max-w-sm">
                    <div className="flex justify-between text-[10px] font-black uppercase text-slate-400 mb-1.5">
                      <span>Milestone Progress</span>
                      <span>{group.progress}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={cn("h-full transition-all duration-1000 rounded-full", group.progress === 100 ? "bg-emerald-500" : "bg-brand-accent")} 
                        style={{ width: `${group.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button className="p-3 hover:bg-slate-100 rounded-xl transition-all text-slate-400 hover:text-brand-accent">
                    <Mail className="w-5 h-5" />
                  </button>
                  <button className="p-3 hover:bg-slate-100 rounded-xl transition-all text-slate-400">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                  <ChevronRight className="w-5 h-5 text-slate-200 group-hover:text-brand-accent group-hover:translate-x-1 transition-all" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <aside className="space-y-8">
          <div className="glass-card p-8 bg-slate-900 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-brand-accent" />
              Quick Stats
            </h3>
            <div className="space-y-6">
              <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors cursor-default">
                <span className="text-slate-400 text-sm font-medium">Active Advisers</span>
                <span className="text-2xl font-black">24</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors cursor-default">
                <span className="text-slate-400 text-sm font-medium">Pending Approvals</span>
                <span className="text-2xl font-black text-amber-400">08</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors cursor-default">
                <span className="text-slate-400 text-sm font-medium">Total Graduates</span>
                <span className="text-2xl font-black text-emerald-400">412</span>
              </div>
            </div>
            
            <button className="w-full mt-8 py-4 bg-brand-accent text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-600 transition-all group">
              Export Annual Report
              <ExternalLink className="w-4 h-4 opacity-70 group-hover:opacity-100" />
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
