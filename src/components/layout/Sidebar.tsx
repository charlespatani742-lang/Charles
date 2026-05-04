import { 
  LayoutDashboard, 
  Calendar, 
  FileText, 
  UserSquare, 
  Settings, 
  LogOut, 
  ChevronRight,
  ClipboardCheck,
  TrendingUp,
  FolderOpen
} from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

interface SidebarProps {
  currentTab: string;
  setTab: (tab: string) => void;
}

export default function Sidebar({ currentTab, setTab }: SidebarProps) {
  const { user, signOut } = useAuth();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['admin', 'faculty', 'student'] },
    { id: 'schedule', label: 'Schedules', icon: Calendar, roles: ['admin', 'faculty', 'student'] },
    { id: 'evaluation', label: 'Evaluations', icon: ClipboardCheck, roles: ['admin', 'faculty'] },
    { id: 'documents', label: 'File Repository', icon: FolderOpen, roles: ['admin', 'faculty', 'student'] },
    { id: 'groups', label: 'Research Groups', icon: UserSquare, roles: ['admin', 'faculty'] },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp, roles: ['admin'] },
  ];

  const filteredMenu = menuItems.filter(item => user && item.roles.includes(user.role));

  return (
    <div className="w-72 h-screen bg-slate-900 text-slate-100 flex flex-col fixed left-0 top-0 z-50">
      <div className="p-8">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 bg-brand-accent rounded-xl flex items-center justify-center">
            <LayoutDashboard className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-lg leading-tight">CITE SYSTEM</h2>
            <p className="text-[10px] text-slate-400 tracking-widest uppercase">Academic Excellence</p>
          </div>
        </div>

        <nav className="space-y-2">
          {filteredMenu.map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={cn(
                "w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group",
                currentTab === item.id 
                  ? "bg-brand-accent text-white shadow-lg shadow-brand-accent/20" 
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              )}
            >
              <div className="flex items-center gap-3">
                <item.icon className={cn("w-5 h-5", currentTab === item.id ? "text-white" : "text-slate-500 group-hover:text-white")} />
                <span className="font-medium text-sm">{item.label}</span>
              </div>
              {currentTab === item.id && (
                <motion.div layoutId="active-indicator">
                  <ChevronRight className="w-4 h-4" />
                </motion.div>
              )}
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-4 border-t border-slate-800">
        <div className="bg-slate-800/50 p-4 rounded-2xl flex items-center gap-4 mb-4">
          <div className="w-10 h-10 rounded-full bg-slate-700 overflow-hidden">
            {user?.avatarUrl ? (
              <img src={user.avatarUrl} alt={user.fullname} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-400">
                <UserSquare className="w-6 h-6" />
              </div>
            )}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-semibold truncate">{user?.fullname}</p>
            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">{user?.role}</p>
          </div>
        </div>

        <button 
          onClick={signOut}
          className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors font-medium text-sm"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </div>
  );
}
