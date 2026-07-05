import React, { useState } from 'react';
import { useDatabase } from '@nozbe/watermelondb/react';
import { ArrowUpRight, ArrowDownRight, CheckCircle2, CircleDashed, Users, Plus } from 'lucide-react';

export const FinancialLedger = () => {
  const [activeTab, setActiveTab] = useState<'ledger' | 'salaries'>('ledger');
  
  // Mock data for immediate visual render. Later hook up to watermelondb observables
  const mockTransactions = [
    { id: 'TRX-1092', type: 'out', category: 'Feed', amount: 12500, timestamp: 'Today, 08:30 AM', loggedBy: 'Manager', synced: true },
    { id: 'TRX-1093', type: 'out', category: 'Medicine', amount: 3200, timestamp: 'Today, 09:15 AM', loggedBy: 'Manager', synced: false },
    { id: 'TRX-1094', type: 'in', category: 'Sales', amount: 45000, timestamp: 'Yesterday', loggedBy: 'Owner', synced: true },
    { id: 'TRX-1095', type: 'out', category: 'Fuel', amount: 800, timestamp: 'Yesterday', loggedBy: 'Worker', synced: true },
  ];

  const mockWorkers = [
    { id: 'W-01', name: 'John Doe', daysLogged: 12, dailyRate: 150 },
    { id: 'W-02', name: 'Jane Smith', daysLogged: 14, dailyRate: 150 },
    { id: 'W-03', name: 'Mike Ross', daysLogged: 8, dailyRate: 120 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Financial Ledger</h2>
          <p className="text-zinc-400 text-sm mt-1">Dual-entry accounting register and payroll.</p>
        </div>
        <div className="flex bg-zinc-900 border border-zinc-800 rounded-lg p-1">
          <button 
            onClick={() => setActiveTab('ledger')}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${activeTab === 'ledger' ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-400 hover:text-zinc-200'}`}
          >
            Cash Register
          </button>
          <button 
            onClick={() => setActiveTab('salaries')}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors flex items-center gap-2 ${activeTab === 'salaries' ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-400 hover:text-zinc-200'}`}
          >
            <Users size={14} /> Payroll
          </button>
        </div>
      </div>

      {activeTab === 'ledger' && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b border-zinc-800">
            <h3 className="font-medium text-zinc-100">Recent Transactions</h3>
            <button className="flex items-center gap-2 text-sm bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 px-3 py-1.5 rounded-md transition-colors font-medium">
              <Plus size={16} /> New Entry
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-zinc-400 uppercase bg-zinc-950/50">
                <tr>
                  <th className="px-6 py-3 font-medium">Transaction ID</th>
                  <th className="px-6 py-3 font-medium">Category</th>
                  <th className="px-6 py-3 font-medium">Amount</th>
                  <th className="px-6 py-3 font-medium">Timestamp</th>
                  <th className="px-6 py-3 font-medium">Logged By</th>
                  <th className="px-6 py-3 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {mockTransactions.map((trx) => (
                  <tr key={trx.id} className="hover:bg-zinc-800/50 transition-colors">
                    <td className="px-6 py-4 font-mono text-xs text-zinc-300">{trx.id}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {trx.type === 'in' ? (
                          <ArrowUpRight size={16} className="text-emerald-500" />
                        ) : (
                          <ArrowDownRight size={16} className="text-rose-500" />
                        )}
                        <span className="font-medium">{trx.category}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`font-mono font-medium ${trx.type === 'in' ? 'text-emerald-400' : 'text-zinc-100'}`}>
                        {trx.type === 'in' ? '+' : '-'}${trx.amount.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-zinc-400">{trx.timestamp}</td>
                    <td className="px-6 py-4">
                      <span className="bg-zinc-800 px-2 py-1 rounded text-xs text-zinc-300">{trx.loggedBy}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {trx.synced ? (
                        <span className="inline-flex items-center gap-1.5 text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded-full text-xs font-medium">
                          <CheckCircle2 size={12} /> Synced
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-full text-xs font-medium">
                          <CircleDashed size={12} className="animate-spin-slow" /> Pending
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'salaries' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-4">
            {mockWorkers.map((worker) => {
              const totalWages = worker.daysLogged * worker.dailyRate;
              return (
                <div key={worker.id} className="bg-zinc-900 border border-zinc-800 p-5 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-300 font-medium">
                      {worker.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h4 className="font-medium text-zinc-100">{worker.name}</h4>
                      <p className="text-sm text-zinc-400 font-mono text-xs mt-0.5">{worker.id}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-8 text-sm">
                    <div className="text-right">
                      <p className="text-zinc-400 mb-0.5">Days Logged</p>
                      <p className="font-medium text-zinc-200">{worker.daysLogged}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-zinc-400 mb-0.5">Daily Rate</p>
                      <p className="font-medium text-zinc-200">${worker.dailyRate}</p>
                    </div>
                    <div className="text-right w-24">
                      <p className="text-zinc-400 mb-0.5">Accrued Wage</p>
                      <p className="font-mono text-emerald-400 font-medium">${totalWages.toLocaleString()}</p>
                    </div>
                    <button className="bg-zinc-800 hover:bg-zinc-700 text-zinc-200 px-4 py-2 rounded-lg font-medium transition-colors">
                      Push to Outlay
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 h-fit">
            <h3 className="font-medium text-zinc-100 mb-4 flex items-center gap-2">
              <Users size={18} className="text-zinc-400" />
              Payroll Summary
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-400">Total Accrued</span>
                <span className="font-mono text-zinc-100">${mockWorkers.reduce((acc, w) => acc + (w.daysLogged * w.dailyRate), 0).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-400">Workers Active</span>
                <span className="font-medium text-zinc-100">{mockWorkers.length}</span>
              </div>
              <hr className="border-zinc-800 my-4" />
              <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-zinc-950 font-semibold py-2.5 rounded-lg transition-colors shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                Execute Mass Payout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
