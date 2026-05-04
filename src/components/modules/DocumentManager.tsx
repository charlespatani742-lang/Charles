import { 
  FileText, 
  Upload, 
  Folder, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Download,
  Trash2,
  Paperclip,
  MoreHorizontal
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

export default function DocumentManager() {
  const [activeType, setActiveType] = useState('all');

  const files = [
    { id: '1', name: 'Manuscript_Final_v1.pdf', type: 'manuscript', size: '2.4 MB', status: 'approved', date: '2024-05-01', version: 3 },
    { id: '2', name: 'Plagiarism_Report_GroupA.pdf', type: 'plagiarism', size: '1.1 MB', status: 'pending', date: '2024-05-10', version: 1 },
    { id: '3', name: 'Revision_Notes_May.docx', type: 'revision', size: '542 KB', status: 'rejected', date: '2024-05-05', version: 2 },
  ];

  const types = [
    { id: 'all', label: 'All Files', icon: Folder },
    { id: 'manuscript', label: 'Manuscripts', icon: FileText },
    { id: 'plagiarism', label: 'Plagiarism', icon: ShieldCheck },
    { id: 'revision', label: 'Revisions', icon: Clock },
  ];

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">File Repository</h1>
          <p className="text-slate-500 mt-1">Manage, upload, and track versions of your project documents.</p>
        </div>
        <button className="flex items-center gap-3 bg-brand-accent text-white px-8 py-3 rounded-2xl font-bold shadow-xl shadow-brand-accent/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
          <Upload className="w-5 h-5" />
          Upload New File
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="space-y-2">
          {types.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveType(t.id)}
              className={cn(
                "w-full flex items-center justify-between p-4 rounded-2xl transition-all font-medium",
                activeType === t.id ? "bg-white text-brand-primary shadow-sm ring-1 ring-slate-100" : "text-slate-500 hover:bg-slate-100"
              )}
            >
              <div className="flex items-center gap-3">
                <t.icon className={cn("w-5 h-5", activeType === t.id ? "text-brand-accent" : "text-slate-400")} />
                <span>{t.label}</span>
              </div>
              <span className="text-xs bg-slate-100 px-2 py-1 rounded-full text-slate-400">12</span>
            </button>
          ))}

          <div className="mt-8 p-6 glass-card bg-brand-primary/5 border-brand-primary/10">
            <h4 className="text-sm font-bold text-brand-primary uppercase tracking-widest mb-3">Storage Usage</h4>
            <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
              <div className="h-full bg-brand-accent w-[45%] rounded-full"></div>
            </div>
            <p className="text-xs text-slate-500 mt-2 font-medium">4.5 GB of 10 GB used</p>
          </div>
        </aside>

        <div className="lg:col-span-3 space-y-4">
          {files.map((file) => (
            <div 
              key={file.id} 
              className="glass-card p-5 flex items-center gap-6 hover:shadow-md transition-all group border-l-4 border-l-transparent hover:border-l-brand-accent"
            >
              <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-brand-accent/5 group-hover:text-brand-accent transition-colors">
                <FileText className="w-8 h-8" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3">
                  <h4 className="font-bold text-slate-800 truncate">{file.name}</h4>
                  <span className="px-2 py-0.5 bg-slate-100 text-[10px] font-black text-slate-400 rounded uppercase">v{file.version}</span>
                </div>
                <div className="flex items-center gap-4 mt-1">
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Paperclip className="w-3 h-3" />
                    {file.size}
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1 uppercase font-bold tracking-tighter">
                    <Clock className="w-3 h-3" />
                    {file.date}
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-end gap-2">
                {file.status === 'approved' && (
                  <span className="flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                    <CheckCircle className="w-3 h-3" />
                    Approved
                  </span>
                )}
                {file.status === 'pending' && (
                  <span className="flex items-center gap-1 text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                    <Clock className="w-3 h-3" />
                    Pending
                  </span>
                )}
                {file.status === 'rejected' && (
                  <span className="flex items-center gap-1 text-red-600 bg-red-50 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                    <XCircle className="w-3 h-3" />
                    Rejected
                  </span>
                )}
                
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-brand-accent transition-all" title="Download">
                    <Download className="w-4 h-4" />
                  </button>
                  <button className="p-2 hover:bg-red-50 rounded-lg text-slate-400 hover:text-red-500 transition-all" title="Delete">
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 transition-all">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="border-2 border-dashed border-slate-200 rounded-3xl p-12 flex flex-col items-center justify-center text-slate-400 bg-slate-50/50 hover:bg-slate-50 transition-colors cursor-pointer group">
            <div className="w-16 h-16 rounded-full bg-white border-2 border-slate-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-sm">
              <Upload className="w-8 h-8 text-slate-300 group-hover:text-brand-accent transition-colors" />
            </div>
            <p className="text-sm font-bold text-slate-500">Drop files to upload</p>
            <p className="text-xs mt-1">Files up to 50MB are supported</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Required icon for Plagiarism
import { ShieldCheck } from 'lucide-react';
