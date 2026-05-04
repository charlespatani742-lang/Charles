import { 
  ClipboardCheck, 
  Star, 
  MessageSquare, 
  Save, 
  FileCheck,
  CheckCircle,
  XCircle,
  AlertTriangle
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

const criteria = [
  { id: 'presentation', label: 'Presentation Skills', description: 'Clarity, delivery, and command of the topic.' },
  { id: 'documentation', label: 'Documentation Quality', description: 'Manuscript completeness, grammar, and formatting.' },
  { id: 'technicalQuality', label: 'Technical Quality', description: 'Code robustness, algorithm efficiency, and architecture.' },
  { id: 'innovation', label: 'Innovation & Impact', description: 'Originality and societal relevance of the solution.' },
  { id: 'qaResponse', label: 'Q&A Response', description: 'Ability to answer panelist questions effectively.' },
];

export default function EvaluationModule() {
  const [scores, setScores] = useState<Record<string, number>>({
    presentation: 0,
    documentation: 0,
    technicalQuality: 0,
    innovation: 0,
    qaResponse: 0,
  });

  const [verdict, setVerdict] = useState<string>('');

  const calculateTotal = () => {
    const values = Object.values(scores) as number[];
    const sum = values.reduce((a, b) => a + b, 0);
    return (sum / (values.length * 5)) * 100;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header className="flex justify-between items-center bg-brand-primary text-white p-8 rounded-3xl shadow-xl shadow-brand-primary/20">
        <div>
          <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-60">Evaluation Form</span>
          <h1 className="text-3xl font-bold mt-1">Smart Irrigation System</h1>
          <p className="text-blue-200 mt-1">Group A-24 • Final Defense Phase</p>
        </div>
        <div className="text-right">
          <div className="text-4xl font-black">{calculateTotal().toFixed(1)}%</div>
          <p className="text-xs font-medium text-blue-300 uppercase tracking-widest mt-1">Weighted Score</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <div className="glass-card p-8">
            <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
              <Star className="w-6 h-6 text-amber-500" />
              Scoring Rubrics (1-5)
            </h3>

            <div className="space-y-8">
              {criteria.map((item) => (
                <div key={item.id} className="space-y-3">
                  <div className="flex justify-between items-end">
                    <div>
                      <h4 className="font-bold text-slate-800">{item.label}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">{item.description}</p>
                    </div>
                    <span className="text-2xl font-black text-brand-primary">{scores[item.id]}</span>
                  </div>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((val) => (
                      <button
                        key={val}
                        onClick={() => setScores(prev => ({ ...prev, [item.id]: val }))}
                        className={cn(
                          "flex-1 h-12 rounded-xl border-2 font-bold transition-all flex items-center justify-center",
                          scores[item.id] === val 
                            ? "bg-brand-primary border-brand-primary text-white shadow-lg" 
                            : "bg-white border-slate-100 text-slate-400 hover:border-slate-200"
                        )}
                      >
                        {val}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-8">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
              <MessageSquare className="w-6 h-6 text-brand-accent" />
              Final Remarks
            </h3>
            <textarea 
              placeholder="Provide constructive feedback for the students..."
              className="w-full h-40 p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-brand-accent/20 transition-all text-slate-700 resize-none"
            ></textarea>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-8 sticky top-28">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
              <ClipboardCheck className="w-6 h-6 text-brand-primary" />
              Verdict
            </h3>

            <div className="space-y-3">
              {[
                { id: 'passed', label: 'Passed', icon: CheckCircle, color: 'text-emerald-600 bg-emerald-50 border-emerald-100 hover:bg-emerald-100' },
                { id: 'revision', label: 'Revision', icon: AlertTriangle, color: 'text-amber-600 bg-amber-50 border-amber-100 hover:bg-amber-100' },
                { id: 'failed', label: 'Failed', icon: XCircle, color: 'text-red-600 bg-red-50 border-red-100 hover:bg-red-100' },
              ].map((v) => (
                <button
                  key={v.id}
                  onClick={() => setVerdict(v.id)}
                  className={cn(
                    "w-full p-4 rounded-2xl border-2 flex items-center gap-4 transition-all font-bold",
                    verdict === v.id ? v.color.replace('hover:', '') + " ring-4 ring-slate-100" : "bg-white border-slate-50 text-slate-400 hover:bg-slate-50 grayscale opacity-60"
                  )}
                >
                  <v.icon className="w-6 h-6" />
                  {v.label}
                </button>
              ))}
            </div>

            <div className="mt-10 space-y-3">
              <button className="w-full flex items-center justify-center gap-2 bg-brand-primary text-white py-4 rounded-2xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-brand-primary/20">
                <Save className="w-5 h-5" />
                Submit Evaluation
              </button>
              <button className="w-full flex items-center justify-center gap-2 bg-white text-slate-600 border border-slate-200 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-all">
                <FileCheck className="w-5 h-5" />
                Preview PDF
              </button>
            </div>
            <p className="text-[10px] text-slate-400 mt-4 text-center">Your evaluation will be logged and shared with the research coordinator.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
