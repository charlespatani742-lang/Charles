import { motion } from 'motion/react';
import { LogIn, GraduationCap, ShieldCheck } from 'lucide-react';
import { signInWithGoogle } from '../../lib/firebase';

export default function Login() {
  const handleLogin = async () => {
    try {
      await signInWithGoogle();
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-0 -left-20 w-80 h-80 bg-brand-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 -right-20 w-80 h-80 bg-brand-accent/10 rounded-full blur-3xl" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md p-8 glass-card relative z-10"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-primary text-white mb-6">
            <GraduationCap className="w-10 h-10" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">NVSU CITE</h1>
          <p className="text-slate-500 mt-2">Capstone & Thesis Management System</p>
        </div>

        <div className="space-y-6">
          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex gap-3 text-sm text-blue-700">
            <ShieldCheck className="w-5 h-5 shrink-0" />
            <p>Access is restricted to Authorized NVSU Faculty, Students, and Admin Personnel only.</p>
          </div>

          <button
            onClick={handleLogin}
            className="w-full flex items-center justify-center gap-3 bg-white border border-slate-200 py-3 rounded-xl font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm active:scale-[0.98]"
          >
            <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
            Continue with University Email
          </button>
        </div>

        <div className="mt-10 pt-8 border-t border-slate-100 text-center text-xs text-slate-400">
          © 2024 Nueva Vizcaya State University. All Rights Reserved.
        </div>
      </motion.div>
    </div>
  );
}
