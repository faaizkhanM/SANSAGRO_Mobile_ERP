import React, { useState } from 'react';
import DatabaseProvider from '@nozbe/watermelondb/react/DatabaseProvider';
import { database } from './database';
import { AuthProvider, useAuth } from './components/RoleGuard';

import { FinancialLedger } from './components/FinancialLedger';
import { OperationsKanban } from './components/OperationsKanban';
import { LivestockAnalytics } from './components/LivestockAnalytics';
import { SmartAudits } from './components/SmartAudits';
import { OwnerDashboard } from './components/OwnerDashboard';

import './global.css';

const AppContent = () => {
  const { role } = useAuth();
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Set default tabs based on role if necessary, though Owner naturally goes to dashboard
  React.useEffect(() => {
    if (role === 'worker') setActiveTab('kanban');
    if (role === 'manager') setActiveTab('kanban');
    if (role === 'owner') setActiveTab('dashboard');
  }, [role]);

  const tabs = [];
  
  if (role === 'owner') {
    tabs.push({ id: 'dashboard', label: 'Executive Dashboard', component: <OwnerDashboard /> });
    tabs.push({ id: 'finance', label: 'Financial Ledger', component: <FinancialLedger /> });
    tabs.push({ id: 'livestock', label: 'Livestock Analytics', component: <LivestockAnalytics /> });
    tabs.push({ id: 'audits', label: 'Smart Audits', component: <SmartAudits /> });
  } else if (role === 'manager') {
    tabs.push({ id: 'kanban', label: 'Operations Kanban', component: <OperationsKanban /> });
    tabs.push({ id: 'finance', label: 'Financial Ledger', component: <FinancialLedger /> });
    tabs.push({ id: 'livestock', label: 'Livestock Metrics', component: <LivestockAnalytics /> });
    tabs.push({ id: 'audits', label: 'Smart Audits', component: <SmartAudits /> });
  } else if (role === 'worker') {
    tabs.push({ id: 'kanban', label: 'Task List', component: <OperationsKanban /> });
    tabs.push({ id: 'audits', label: 'Smart Audits', component: <SmartAudits /> });
  }

  const activeComponent = tabs.find(t => t.id === activeTab)?.component || tabs[0]?.component;

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="flex items-center gap-2 border-b border-zinc-800 pb-4 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === tab.id 
                ? 'bg-emerald-500 text-zinc-950 shadow-[0_0_15px_rgba(16,185,129,0.2)]' 
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      
      <div className="flex-1 pb-10">
        {activeComponent}
      </div>
    </div>
  );
};

const App = () => {
  return (
    <DatabaseProvider database={database}>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </DatabaseProvider>
  );
};

export default App;
