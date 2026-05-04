/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AuthProvider, useAuth } from './components/auth/AuthContext';
import Login from './components/auth/Login';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';
import { motion, AnimatePresence } from 'motion/react';
import Dashboard from './components/modules/Dashboard';
import ScheduleManager from './components/modules/ScheduleManager';
import EvaluationModule from './components/modules/EvaluationModule';
import DocumentManager from './components/modules/DocumentManager';
import GroupManager from './components/modules/GroupManager';
import Analytics from './components/modules/Analytics';

function MainApp() {
  const { firebaseUser } = useAuth();
  const [currentTab, setCurrentTab] = useState('dashboard');

  if (!firebaseUser) {
    return <Login />;
  }

  const renderContent = () => {
    switch (currentTab) {
      case 'dashboard': return <Dashboard />;
      case 'schedule': return <ScheduleManager />;
      case 'evaluation': return <EvaluationModule />;
      case 'documents': return <DocumentManager />;
      case 'groups': return <GroupManager />;
      case 'analytics': return <Analytics />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar currentTab={currentTab} setTab={setCurrentTab} />
      <main className="flex-1 ml-72 relative flex flex-col min-h-screen">
        <Topbar />
        
        <div className="p-8 pb-16 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>

        <footer className="px-8 py-6 border-t border-slate-200 bg-white/50 text-slate-400 text-xs flex justify-between">
          <p>© 2024 Nueva Vizcaya State University CITE Thesis System</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-brand-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-accent transition-colors">Technical Support</a>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
