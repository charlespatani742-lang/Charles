import { 
  Users, 
  CalendarCheck, 
  Clock, 
  CheckCircle2, 
  ArrowUpRight,
  ClipboardList
} from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { motion } from 'motion/react';

export default function Dashboard() {
  const { user } = useAuth();

  const stats = [
    { label: 'Registered Groups', value: '42', icon: Users, color: 'bg-blue-500' },
    { label: 'Upcoming Defenses', value: '18', icon: CalendarCheck, color: 'bg-emerald-500' },
    { label: 'Pending Docs', value: '07', icon: Clock, color: 'bg-amber-500' },
    { label: 'Completed', value: '124', icon: CheckCircle2, color: 'bg-brand-primary' },
  ];

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Welcome back, {user?.fullname.split(' ')[0]}!</h1>
          <p className="text-slate-500 mt-1">Here is what's happening with the CITE thesis portal today.</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-slate-400 uppercase tracking-widest">System Status</p>
          <div className="flex items-center gap-2 mt-1 justify-end">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            <span className="text-sm font-bold text-slate-700">Online & Secure</span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card p-6 border-b-4 border-b-transparent hover:border-b-brand-accent transition-all cursor-default"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={cn("p-3 rounded-xl text-white shadow-lg", stat.color)}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className="text-slate-400">
                <ArrowUpRight className="w-5 h-5 hover:text-brand-accent" />
              </span>
            </div>
            <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <CalendarCheck className="w-5 h-5 text-brand-accent" />
                Recent & Upcoming Defenses
              </h3>
              <button className="text-sm font-semibold text-brand-accent hover:underline">View Calendar</button>
            </div>
            
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 group">
                  <div className="w-12 h-12 bg-slate-100 rounded-lg flex flex-col items-center justify-center text-slate-500 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                    <span className="text-xs font-bold uppercase">MAY</span>
                    <span className="text-lg font-bold leading-none">{14 + i}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-800">Advanced AI Irrigation System</h4>
                    <p className="text-xs text-slate-500">Room 304, CIT Building • 10:00 AM</p>
                  </div>
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((p) => (
                      <div key={p} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200" title="Panelist Name"></div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6">
            <h3 className="text-lg font-bold flex items-center gap-2 mb-6">
              <ClipboardList className="w-5 h-5 text-amber-500" />
              Activity Feed
            </h3>
            <div className="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-0 before:w-px before:bg-slate-200">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="relative pl-8">
                  <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-white border-4 border-amber-100 shadow-sm z-10" />
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">2 hours ago</p>
                  <p className="text-sm text-slate-700">
                    <span className="font-bold">Faculty Member</span> approved the <span className="font-medium text-brand-accent">Manuscript v2.0</span> for Group A-24.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper needed because I'm using cn in Dashboard
import { cn } from '../../lib/utils';
