
import React from 'react';
import { Account, AccountType, CurrencyCode } from '../types';
import { formatCurrency } from '../utils/currency';
import { BarChart3, PieChart, TrendingUp, ArrowUpRight, ArrowDownRight, DollarSign } from 'lucide-react';

interface ReportsPageProps {
  accounts: Record<string, Account>;
}

const ReportsPage: React.FC<ReportsPageProps> = ({ accounts }) => {
  
  // Calculations
  const accountList = Object.values(accounts) as Account[];

  const totalRevenue = accountList
    .filter(a => a.type === AccountType.REVENUE && a.currency === CurrencyCode.USD)
    .reduce((acc, curr) => acc + curr.balanceCents, 0n);

  const totalExpense = accountList
    .filter(a => a.type === AccountType.EXPENSE && a.currency === CurrencyCode.USD)
    .reduce((acc, curr) => acc + curr.balanceCents, 0n);

  const netIncome = totalRevenue - totalExpense;
  const margin = totalRevenue > 0n ? Number((netIncome * 10000n) / totalRevenue) / 100 : 0;

  // Mock bar chart data percentages
  const expenseAccounts = accountList.filter(a => a.type === AccountType.EXPENSE);
  const maxExpense = expenseAccounts.reduce((max, curr) => curr.balanceCents > max ? curr.balanceCents : max, 0n);
  
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
           <h2 className="text-2xl font-bold text-white tracking-tight">Financial Reports</h2>
           <p className="text-slate-400 text-sm mt-1">Real-time breakdown of cash flow and account standing.</p>
        </div>
        <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800">
           <button className="px-4 py-1.5 text-xs font-medium bg-slate-800 text-white rounded shadow-sm">This Month</button>
           <button className="px-4 py-1.5 text-xs font-medium text-slate-500 hover:text-slate-300">Last Quarter</button>
           <button className="px-4 py-1.5 text-xs font-medium text-slate-500 hover:text-slate-300">YTD</button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="glass-panel p-6 rounded-xl border border-slate-800 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 text-brand opacity-10"><TrendingUp className="w-12 h-12" /></div>
            <p className="text-slate-400 text-sm font-medium mb-1">Net Income</p>
            <h3 className="text-3xl font-bold text-white font-mono tracking-tight">{formatCurrency(netIncome, CurrencyCode.USD)}</h3>
            <div className="flex items-center gap-2 mt-4 text-xs">
                <span className="text-emerald-500 flex items-center font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded">
                    <ArrowUpRight className="w-3 h-3" /> +{margin.toFixed(1)}%
                </span>
                <span className="text-slate-500">Profit Margin</span>
            </div>
         </div>
         <div className="glass-panel p-6 rounded-xl border border-slate-800 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-6 text-emerald-500 opacity-10"><DollarSign className="w-12 h-12" /></div>
             <p className="text-slate-400 text-sm font-medium mb-1">Total Revenue</p>
             <h3 className="text-3xl font-bold text-emerald-400 font-mono tracking-tight">{formatCurrency(totalRevenue, CurrencyCode.USD)}</h3>
             <div className="w-full bg-slate-800 h-1.5 rounded-full mt-4 overflow-hidden">
                <div className="h-full bg-emerald-500 w-[75%]"></div>
             </div>
         </div>
         <div className="glass-panel p-6 rounded-xl border border-slate-800 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-6 text-amber-500 opacity-10"><ArrowDownRight className="w-12 h-12" /></div>
             <p className="text-slate-400 text-sm font-medium mb-1">Total Expenses</p>
             <h3 className="text-3xl font-bold text-white font-mono tracking-tight">{formatCurrency(totalExpense, CurrencyCode.USD)}</h3>
             <p className="text-xs text-slate-500 mt-2">Largest spend: Payroll</p>
         </div>
      </div>

      {/* Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         {/* Expense Breakdown */}
         <div className="glass-panel p-6 rounded-xl border border-slate-800">
             <div className="flex items-center gap-2 mb-6">
                 <div className="p-2 bg-slate-800 rounded-lg"><PieChart className="w-4 h-4 text-brand-light" /></div>
                 <h3 className="font-semibold text-white">Expense Breakdown</h3>
             </div>
             
             <div className="space-y-4">
                 {expenseAccounts.map(acct => {
                     const percent = maxExpense > 0n ? Number((acct.balanceCents * 100n) / (totalExpense > 0n ? totalExpense : 1n)) : 0;
                     return (
                         <div key={acct.id} className="space-y-1">
                             <div className="flex justify-between text-xs">
                                 <span className="text-slate-300 font-medium">{acct.name}</span>
                                 <span className="font-mono text-slate-400">{formatCurrency(acct.balanceCents, acct.currency)} ({percent}%)</span>
                             </div>
                             <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
                                 <div 
                                    className="h-full bg-brand rounded-full" 
                                    style={{ width: `${percent}%`, opacity: 0.6 + (percent/200) }}
                                 ></div>
                             </div>
                         </div>
                     );
                 })}
             </div>
         </div>

         {/* Cash Flow Mockup */}
         <div className="glass-panel p-6 rounded-xl border border-slate-800 flex flex-col">
             <div className="flex items-center gap-2 mb-6">
                 <div className="p-2 bg-slate-800 rounded-lg"><BarChart3 className="w-4 h-4 text-brand-light" /></div>
                 <h3 className="font-semibold text-white">Monthly Cash Flow</h3>
             </div>
             <div className="flex-1 flex items-end justify-between gap-2 h-48 px-2 pb-2 border-b border-slate-800 border-l border-dashed">
                  {[40, 65, 45, 80, 55, 90].map((h, i) => (
                      <div key={i} className="flex-1 flex flex-col justify-end items-center gap-2 group">
                          <div className="w-full bg-brand/20 group-hover:bg-brand/40 transition-colors rounded-t-sm relative" style={{ height: `${h}%` }}>
                              <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-slate-700">
                                  ${h}k
                              </div>
                          </div>
                          <span className="text-[10px] text-slate-500 font-mono uppercase">M{i+1}</span>
                      </div>
                  ))}
             </div>
         </div>
      </div>
    </div>
  );
};

export default ReportsPage;
