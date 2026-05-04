import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { TrendingUp, Package, Users, Award } from 'lucide-react';

const data = [
  { name: 'BSIT', count: 45 },
  { name: 'BSCS', count: 32 },
  { name: 'BSIS', count: 18 },
  { name: 'BSEMC', count: 12 },
];

const statusData = [
  { name: 'Proposal', value: 40 },
  { name: 'Mock', value: 30 },
  { name: 'Final', value: 20 },
  { name: 'Finished', value: 10 },
];

const COLORS = ['#1e3a8a', '#3b82f6', '#10b981', '#f59e0b'];

export default function Analytics() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight font-sans">Research Analytics</h1>
        <p className="text-slate-500 mt-1 uppercase text-xs font-bold tracking-widest">Historical Performance & Trends</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card p-8">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
            <Package className="w-6 h-6 text-brand-primary" />
            Project Distribution by Course
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="count" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-8">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
            <TrendingUp className="w-6 h-6 text-emerald-500" />
            Progression Status
          </h3>
          <div className="h-[300px] w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-2 ml-4">
              {statusData.map((item, idx) => (
                <div key={item.name} className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></div>
                  <span className="text-slate-600 font-medium">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 bg-brand-primary text-white">
          <Award className="w-10 h-10 mb-4 opacity-50" />
          <h4 className="text-lg font-bold">Best Paper Awards</h4>
          <p className="text-3xl font-black mt-2">12</p>
          <p className="text-xs mt-2 opacity-70 italic font-mono text-slate-100">Academic Year 2023-2024</p>
        </div>
        <div className="glass-card p-6">
          <Users className="w-10 h-10 mb-4 text-slate-300" />
          <h4 className="text-lg font-bold text-slate-700">Participating Faculty</h4>
          <p className="text-3xl font-black mt-2 text-slate-900">48</p>
          <p className="text-xs mt-2 text-slate-400">Total active panel members</p>
        </div>
        <div className="glass-card p-6 border-2 border-dashed border-slate-200 bg-slate-50 flex items-center justify-center italic text-slate-400">
          Predictive analytics Coming Soon
        </div>
      </div>
    </div>
  );
}
