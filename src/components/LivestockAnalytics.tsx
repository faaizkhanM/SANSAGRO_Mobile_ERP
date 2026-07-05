import React, { useState } from 'react';
import { Activity, TrendingUp, Scale, AlertCircle } from 'lucide-react';

const mockLivestock = [
  { id: 'TAG-8821', birthdate: '2025-03-12', health: 'Healthy', weightHistory: [120, 145, 180, 210], feedCost: 450, medCost: 50 },
  { id: 'TAG-8822', birthdate: '2025-04-01', health: 'Observation', weightHistory: [110, 130, 150, 165], feedCost: 400, medCost: 120 },
  { id: 'TAG-8823', birthdate: '2025-02-18', health: 'Healthy', weightHistory: [150, 180, 220, 260], feedCost: 550, medCost: 20 },
];

export const LivestockAnalytics = () => {
  const [pricePerKg, setPricePerKg] = useState(3.50);
  
  const totalAggregateWeight = mockLivestock.reduce((acc, animal) => acc + animal.weightHistory[animal.weightHistory.length - 1], 0);
  const liveValuation = totalAggregateWeight * pricePerKg;

  return (
    <div className="space-y-6">
      <div>
         <h2 className="text-2xl font-semibold tracking-tight">Livestock Analytics</h2>
         <p className="text-zinc-400 text-sm mt-1">Inventory tracking, margin calculations, and live asset valuation.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Live Valuation Terminal */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-emerald-500 mb-6">
              <TrendingUp size={20} />
              <h3 className="font-medium text-zinc-100">Live Valuation Terminal</h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-xs text-zinc-400 font-mono uppercase tracking-wider mb-1.5 block">Market Price / KG ($)</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">$</span>
                  <input 
                    type="number"
                    step="0.10"
                    value={pricePerKg}
                    onChange={(e) => setPricePerKg(Number(e.target.value))}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-8 pr-4 py-2.5 text-zinc-100 focus:outline-none focus:border-emerald-500 transition-colors font-mono"
                  />
                </div>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-zinc-800 border-dashed">
                <span className="text-sm text-zinc-400">Aggregate Weight</span>
                <span className="font-mono text-zinc-200">{totalAggregateWeight} kg</span>
              </div>
            </div>
          </div>
          <div className="pt-6">
            <p className="text-xs text-zinc-500 mb-1">Total Farm Asset Value</p>
            <p className="text-4xl font-mono text-emerald-400 tracking-tight">${liveValuation.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
          </div>
        </div>

        {/* Inventory List & Margin Tracker */}
        <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden flex flex-col">
          <div className="p-4 border-b border-zinc-800 flex items-center justify-between">
            <h3 className="font-medium text-zinc-100 flex items-center gap-2">
              <Activity size={18} className="text-zinc-400" />
              Inventory & Margin Tracker
            </h3>
          </div>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-zinc-400 uppercase bg-zinc-950/50">
                <tr>
                  <th className="px-5 py-3 font-medium">Tag ID</th>
                  <th className="px-5 py-3 font-medium">Health</th>
                  <th className="px-5 py-3 font-medium">Current Wt</th>
                  <th className="px-5 py-3 font-medium">Overhead Cost</th>
                  <th className="px-5 py-3 font-medium">Forecast Val</th>
                  <th className="px-5 py-3 font-medium text-right">Net Margin</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {mockLivestock.map((animal) => {
                  const currentWeight = animal.weightHistory[animal.weightHistory.length - 1];
                  const totalCost = animal.feedCost + animal.medCost;
                  const forecastValue = currentWeight * pricePerKg;
                  const netMargin = forecastValue - totalCost;
                  const marginPct = (netMargin / totalCost) * 100;

                  return (
                    <tr key={animal.id} className="hover:bg-zinc-800/50 transition-colors group">
                      <td className="px-5 py-3.5">
                        <div className="font-mono font-medium text-zinc-200">{animal.id}</div>
                        <div className="text-[10px] text-zinc-500 font-mono mt-0.5">DOB: {animal.birthdate}</div>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-medium uppercase tracking-wider ${
                          animal.health === 'Healthy' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'
                        }`}>
                          {animal.health === 'Healthy' ? <CheckCircle2 size={10} /> : <AlertCircle size={10} />}
                          {animal.health}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2">
                          <Scale size={14} className="text-zinc-500" />
                          <span className="font-mono">{currentWeight} kg</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-zinc-400 font-mono">
                        ${totalCost.toLocaleString()}
                      </td>
                      <td className="px-5 py-3.5 text-zinc-200 font-mono">
                        ${forecastValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <div className={`font-mono font-medium ${netMargin > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {netMargin > 0 ? '+' : ''}${netMargin.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                        </div>
                        <div className={`text-[10px] mt-0.5 ${netMargin > 0 ? 'text-emerald-500/70' : 'text-rose-500/70'}`}>
                          {marginPct.toFixed(1)}% ROI
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

// Hacky import since we don't have checkcircle globally in this file
const CheckCircle2 = ({size}: {size: number}) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
);
