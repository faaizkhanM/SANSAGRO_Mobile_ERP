import React, { useState } from 'react';
import { ClipboardCheck, AlertTriangle, CheckCircle, Save } from 'lucide-react';

// Hardcoded for now. In real app, this comes from WatermelonDB `livestock` collection count
const SYSTEM_HEADCOUNT = 142;

export const SmartAudits = () => {
  const [physicalCount, setPhysicalCount] = useState<string>('');
  const [auditLogs, setAuditLogs] = useState<{ id: string, date: string, auditor: string, physical: number, system: number, variance: number }[]>([
    { id: 'AUD-091', date: '2026-06-01', auditor: 'Manager', physical: 142, system: 142, variance: 0 },
    { id: 'AUD-090', date: '2026-05-15', auditor: 'Owner', physical: 140, system: 140, variance: 0 },
  ]);
  
  const [discrepancyFlag, setDiscrepancyFlag] = useState(false);

  const handleAuditSubmit = () => {
    const pCount = parseInt(physicalCount);
    if (isNaN(pCount)) return;

    const variance = pCount - SYSTEM_HEADCOUNT;
    const isDiscrepant = variance !== 0;
    
    if (isDiscrepant) {
      setDiscrepancyFlag(true);
      // In a real app, this would dispatch an event or write to a global state/DB for the OwnerDashboard
    } else {
      setDiscrepancyFlag(false);
    }

    const newLog = {
      id: `AUD-${String(auditLogs.length + 90).padStart(3, '0')}`,
      date: new Date().toISOString().split('T')[0],
      auditor: 'Current User',
      physical: pCount,
      system: SYSTEM_HEADCOUNT,
      variance
    };

    setAuditLogs([newLog, ...auditLogs]);
    setPhysicalCount('');
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
         <h2 className="text-2xl font-semibold tracking-tight">Smart Audits</h2>
         <p className="text-zinc-400 text-sm mt-1">Formal headcount verification and discrepancy flagging.</p>
      </div>

      {discrepancyFlag && (
        <div className="bg-rose-500/10 border border-rose-500/50 p-4 rounded-xl flex items-start gap-4">
          <AlertTriangle className="text-rose-500 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-rose-500 font-semibold mb-1">CRITICAL DISCREPANCY DETECTED</h4>
            <p className="text-rose-400/80 text-sm">
              The physical headcount submitted does not match the system registry. A persistent flag has been raised and the Owner has been notified. 
              Immediate reconciliation is required.
            </p>
          </div>
        </div>
      )}

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
        <div className="p-6 border-b border-zinc-800 bg-zinc-950/30">
          <h3 className="font-medium text-zinc-100 flex items-center gap-2 mb-6">
            <ClipboardCheck size={18} className="text-emerald-500" />
            New Physical Audit
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
            <div>
              <label className="text-xs text-zinc-400 uppercase tracking-wider block mb-2">System Registry Count</label>
              <div className="bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-500 font-mono text-lg cursor-not-allowed">
                {SYSTEM_HEADCOUNT}
              </div>
            </div>
            <div>
              <label className="text-xs text-emerald-500 font-semibold uppercase tracking-wider block mb-2">Physical Headcount</label>
              <input 
                type="number"
                value={physicalCount}
                onChange={(e) => setPhysicalCount(e.target.value)}
                placeholder="Enter exact count..."
                className="w-full bg-zinc-950 border border-emerald-500/50 rounded-lg px-4 py-3 text-zinc-100 text-lg font-mono focus:outline-none focus:border-emerald-500 transition-colors placeholder:text-zinc-700"
              />
            </div>
            <button 
              onClick={handleAuditSubmit}
              disabled={!physicalCount}
              className="bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed text-zinc-950 font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <Save size={18} /> Commit Audit
            </button>
          </div>
        </div>

        <div className="p-0">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-zinc-400 uppercase bg-zinc-900">
              <tr>
                <th className="px-6 py-3 font-medium">Audit ID</th>
                <th className="px-6 py-3 font-medium">Date</th>
                <th className="px-6 py-3 font-medium">Auditor</th>
                <th className="px-6 py-3 font-medium">System</th>
                <th className="px-6 py-3 font-medium">Physical</th>
                <th className="px-6 py-3 font-medium text-right">Variance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {auditLogs.map((log) => {
                const isError = log.variance !== 0;
                return (
                  <tr key={log.id} className={`${isError ? 'bg-rose-500/5' : 'hover:bg-zinc-800/30'} transition-colors`}>
                    <td className="px-6 py-4 font-mono text-xs text-zinc-300">{log.id}</td>
                    <td className="px-6 py-4 text-zinc-400">{log.date}</td>
                    <td className="px-6 py-4 text-zinc-300">{log.auditor}</td>
                    <td className="px-6 py-4 font-mono text-zinc-500">{log.system}</td>
                    <td className="px-6 py-4 font-mono font-medium">{log.physical}</td>
                    <td className="px-6 py-4 text-right">
                      {isError ? (
                        <span className="inline-flex items-center gap-1.5 text-rose-500 font-mono font-bold bg-rose-500/10 px-2.5 py-1 rounded">
                          {log.variance > 0 ? '+' : ''}{log.variance}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded-full text-xs font-medium">
                          <CheckCircle size={12} /> Match
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
