import { 
  Plus, 
  Calendar as CalendarIcon, 
  MapPin, 
  Clock, 
  Search,
  Filter,
  MoreVertical,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { useState } from 'react';
import { cn, formatDate } from '../../lib/utils';
import { motion } from 'motion/react';

export default function ScheduleManager() {
  const [view, setView] = useState<'list' | 'calendar'>('list');

  const mockSchedules = [
    { id: '1', group: 'AgriTech AI', date: '2024-05-15', time: '09:00 AM - 10:30 AM', room: 'Lab 1', status: 'completed', panels: ['Dr. Smith', 'Prof. Jones'] },
    { id: '2', group: 'BlockChain Voting', date: '2024-05-16', time: '01:00 PM - 02:30 PM', room: 'Room 302', status: 'scheduled', panels: ['Dr. Garcia', 'Prof. Lee'] },
    { id: '3', group: 'IoT Smart Home', date: '2024-05-20', time: '10:00 AM - 11:30 AM', room: 'Conference B', status: 'scheduled', panels: ['Prof. Davis', 'Dr. Wong'] },
  ];

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Defense Schedules</h1>
          <p className="text-slate-500 mt-1">Plan and coordinate defense sessions for all groups.</p>
        </div>
        <div className="flex gap-3">
          <div className="bg-white border border-slate-200 rounded-xl p-1 flex">
            <button 
              onClick={() => setView('list')}
              className={cn("px-4 py-2 text-sm font-medium rounded-lg transition-all", view === 'list' ? "bg-brand-accent text-white shadow-sm" : "text-slate-500 hover:bg-slate-50")}
            >
              List
            </button>
            <button 
              onClick={() => setView('calendar')}
              className={cn("px-4 py-2 text-sm font-medium rounded-lg transition-all", view === 'calendar' ? "bg-brand-accent text-white shadow-sm" : "text-slate-500 hover:bg-slate-50")}
            >
              Calendar
            </button>
          </div>
          <button className="flex items-center gap-2 bg-brand-primary text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-brand-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
            <Plus className="w-4 h-4" />
            New Schedule
          </button>
        </div>
      </header>

      <div className="glass-card overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Find a group or faculty..." 
                className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm w-64 focus:ring-2 focus:ring-brand-accent/20 outline-none"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl transition-all border border-transparent hover:border-slate-200">
              <Filter className="w-4 h-4" />
              Filters
            </button>
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{mockSchedules.length} Items Found</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 text-slate-500 text-[10px] uppercase font-bold tracking-widest border-b border-slate-100">
                <th className="px-8 py-4">Group / Title</th>
                <th className="px-6 py-4">Date & Time</th>
                <th className="px-6 py-4">Venue</th>
                <th className="px-6 py-4">Panelists</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-8 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockSchedules.map((schedule) => (
                <tr key={schedule.id} className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-brand-primary/5 flex items-center justify-center text-brand-primary font-bold">
                        {schedule.group.charAt(0)}
                      </div>
                      <span className="font-bold text-slate-800">{schedule.group}</span>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-slate-700 flex items-center gap-1.5">
                        <CalendarIcon className="w-3.5 h-3.5 text-slate-400" />
                        {formatDate(schedule.date)}
                      </span>
                      <span className="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {schedule.time}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-6 font-mono text-xs text-slate-500 uppercase tracking-tighter">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-red-400" />
                      {schedule.room}
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex flex-wrap gap-1">
                      {schedule.panels.map(p => (
                        <span key={p} className="px-2 py-1 bg-slate-100 text-[10px] font-bold text-slate-600 rounded-md uppercase tracking-tight">
                          {p}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex justify-center">
                      {schedule.status === 'completed' ? (
                        <span className="flex items-center gap-1 text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full text-xs font-bold ring-1 ring-emerald-500/20">
                          <CheckCircle2 className="w-3 h-3" />
                          Done
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-amber-600 bg-amber-50 px-3 py-1 rounded-full text-xs font-bold ring-1 ring-amber-500/20">
                          <AlertCircle className="w-3 h-3 animate-pulse" />
                          In Queue
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button className="p-2 hover:bg-white hover:shadow-sm rounded-lg transition-all text-slate-400 hover:text-slate-600 border border-transparent hover:border-slate-100">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
