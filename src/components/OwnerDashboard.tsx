import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { AlertOctagon, TrendingDown, DollarSign, BrainCircuit } from 'lucide-react';
import { forecastNextMonth, checkBioSecurityThreat } from '../utils/predictive';

// Mock data
const monthlyFinancials = [
  { month: 'Jan', revenue: 120000, overhead: 85000 },
  { month: 'Feb', revenue: 135000, overhead: 88000 },
  { month: 'Mar', revenue: 142000, overhead: 91000 },
  { month: 'Apr', revenue: 138000, overhead: 95000 },
  { month: 'May', revenue: 155000, overhead: 94000 },
  { month: 'Jun', revenue: 162000, overhead: 98000 },
];

const currentFeedKg = 1200; // Low feed
const dailyFeedConsumptionRate = 350; // Total herd consumes 350kg/day

export const OwnerDashboard = () => {
  const isThreat = checkBioSecurityThreat(currentFeedKg, dailyFeedConsumptionRate);
  
  const overheadHistory = monthlyFinancials.map(d => d.overhead);
  const forecastedOverhead = forecastNextMonth(overheadHistory);
  
  const currentMonth = monthlyFinancials[monthlyFinancials.length - 1];
  const netProfit = currentMonth.revenue - currentMonth.overhead;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
         <div>
           <h2 className="text-2xl font-semibold tracking-tight">Executive Dashboard</h2>
           <p className="text-zinc-400 text-sm mt-1">P&L analytics, predictive modeling, and bio-security monitoring.</p>
         </div>
      </div>

      {isThreat && (
        <div className="bg-rose-500/10 border-l-4 border-rose-500 rounded-r-xl p-6 shadow-[0_0_30px_rgba(244,63,94,0.1)] flex items-start gap-5">
          <div className="w-12 h-12 bg-rose-500/20 rounded-full flex items-center justify-center shrink-0">
            <AlertOctagon size={24} className="text-rose-500" />
          </div>
          <div>
            <h3 className="text-rose-500 text-lg font-bold tracking-tight mb-1">CRITICAL BIO-SECURITY THREAT</h3>
            <p className="text-rose-400/90 font-medium">
              Inventory registers indicate feed resources ({currentFeedKg}kg) have dropped below the 5-day utilization runtime threshold. 
              At the current consumption rate ({dailyFeedConsumptionRate}kg/day), feed will deplete in <span className="font-bold underline">{(currentFeedKg/dailyFeedConsumptionRate).toFixed(1)} days</span>.
            </p>
            <button className="mt-4 bg-rose-500 hover:bg-rose-600 text-zinc-950 px-5 py-2 font-bold rounded-lg shadow-sm transition-colors text-sm">
              Authorize Emergency Procurement
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center gap-3 text-emerald-500 mb-4">
            <DollarSign size={20} />
            <h3 className="font-medium text-zinc-100">Current Month Net</h3>
          </div>
          <div className="text-4xl font-mono text-zinc-100 tracking-tight">${netProfit.toLocaleString()}</div>
          <div className="mt-4 pt-4 border-t border-zinc-800 flex justify-between text-sm">
            <span className="text-zinc-400">Gross Rev: <span className="text-emerald-400 font-mono">${currentMonth.revenue.toLocaleString()}</span></span>
            <span className="text-zinc-400">Overhead: <span className="text-rose-400 font-mono">${currentMonth.overhead.toLocaleString()}</span></span>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-700"></div>
          <div className="flex items-center gap-3 text-amber-500 mb-4 relative z-10">
            <BrainCircuit size={20} />
            <h3 className="font-medium text-zinc-100">AI Predictive Engine</h3>
          </div>
          <p className="text-xs text-zinc-400 mb-1">Forecasted Next Month Overhead</p>
          <div className="text-4xl font-mono text-zinc-100 tracking-tight">${forecastedOverhead.toLocaleString(undefined, {maximumFractionDigits:0})}</div>
          <div className="mt-4 pt-4 border-t border-zinc-800 text-xs text-zinc-500 font-mono leading-relaxed">
            Linear regression model executing over n=6 historical ledger arrays. Expect a {( (forecastedOverhead - currentMonth.overhead) / currentMonth.overhead * 100 ).toFixed(1)}% variance next cycle.
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center gap-3 text-rose-500 mb-4">
            <TrendingDown size={20} />
            <h3 className="font-medium text-zinc-100">Burn Rate Matrix</h3>
          </div>
          <div className="h-24 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyFinancials}>
                <Bar dataKey="overhead" fill="#f43f5e" radius={[2, 2, 0, 0]} />
                <Tooltip cursor={{fill: '#27272a'}} contentStyle={{backgroundColor: '#09090b', borderColor: '#27272a', color: '#f4f4f5'}} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 h-[400px]">
        <h3 className="font-medium text-zinc-100 mb-6">Revenue vs Overhead Trends</h3>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={monthlyFinancials} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorOver" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
            <XAxis dataKey="month" stroke="#71717a" tick={{fill: '#71717a', fontSize: 12}} tickLine={false} axisLine={false} />
            <YAxis stroke="#71717a" tick={{fill: '#71717a', fontSize: 12}} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val/1000}k`} />
            <Tooltip contentStyle={{backgroundColor: '#09090b', borderColor: '#27272a', borderRadius: '8px'}} itemStyle={{fontFamily: 'monospace'}} />
            <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
            <Area type="monotone" dataKey="overhead" stroke="#f43f5e" strokeWidth={2} fillOpacity={1} fill="url(#colorOver)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
};
