
import React from 'react';
import { 
  Zap, ArrowRight, Building2, Store, Server, 
  CheckCircle2, ArrowUpRight, Globe
} from 'lucide-react';

interface UseCasesPageProps {
  onBack: () => void;
  onEnterApp: () => void;
}

const UseCasesPage: React.FC<UseCasesPageProps> = ({ onBack, onEnterApp }) => {
  return (
    <div className="min-h-screen bg-background text-slate-300 font-sans selection:bg-brand selection:text-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 border-b border-slate-800 bg-background/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={onBack}>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center shadow-lg shadow-brand/20">
               <Zap className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-lg text-white tracking-tight">Smart Payroll</span>
          </div>
          <div className="flex items-center gap-4">
             <button onClick={onBack} className="text-sm font-medium hover:text-white transition-colors">Back to Home</button>
             <button 
              onClick={onEnterApp}
              className="bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium px-4 py-2 rounded-lg border border-slate-700 transition-all"
            >
              Dashboard
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-24 px-6">
         {/* Hero */}
         <div className="max-w-4xl mx-auto text-center mb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Built for the <span className="text-brand-light">New Economy</span>.</h1>
            <p className="text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto">
               From boutique agencies to decentralized protocols, Smart Payroll adapts its Funds Flow Engine to your business model.
            </p>
         </div>

         {/* Use Case 1: Agencies */}
         <section className="max-w-6xl mx-auto mb-32">
            <div className="glass-panel p-1 rounded-3xl bg-gradient-to-br from-blue-500/20 to-transparent">
               <div className="bg-slate-950 rounded-[22px] p-8 md:p-12 border border-slate-800 flex flex-col md:flex-row gap-12 items-center">
                  <div className="flex-1 space-y-6">
                     <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-2">
                        <Building2 className="w-8 h-8" />
                     </div>
                     <h2 className="text-3xl font-bold text-white">Digital Agencies</h2>
                     <p className="text-lg text-slate-400">
                        Stop manually calculating commissions. When a client pays an invoice ($10k), automatically route 80% to the talent and 20% to your operating account.
                     </p>
                     <ul className="space-y-3">
                        <li className="flex gap-3 items-center"><CheckCircle2 className="w-5 h-5 text-emerald-500" /> Automated Invoice-to-Payout flow</li>
                        <li className="flex gap-3 items-center"><CheckCircle2 className="w-5 h-5 text-emerald-500" /> Contractor KYC Management</li>
                        <li className="flex gap-3 items-center"><CheckCircle2 className="w-5 h-5 text-emerald-500" /> Cross-border settlement via USDC</li>
                     </ul>
                  </div>
                  <div className="flex-1 w-full bg-slate-900 rounded-xl border border-slate-800 p-6 shadow-2xl">
                      <div className="flex justify-between items-center mb-4 border-b border-slate-800 pb-4">
                         <span className="text-sm font-bold text-slate-400">FUNDS FLOW</span>
                         <span className="text-xs px-2 py-1 bg-blue-500/20 text-blue-400 rounded">Automatic</span>
                      </div>
                      <div className="space-y-4">
                         <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                            <span>Client Payment</span>
                            <span className="text-white font-mono">+$10,000</span>
                         </div>
                         <div className="flex justify-center"><ArrowRight className="w-4 h-4 text-slate-600 rotate-90" /></div>
                         <div className="flex gap-4">
                             <div className="flex-1 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-center">
                                <span className="block text-xs text-emerald-500 mb-1">Freelancer (80%)</span>
                                <span className="font-mono text-white">$8,000</span>
                             </div>
                             <div className="flex-1 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg text-center">
                                <span className="block text-xs text-blue-400 mb-1">Agency (20%)</span>
                                <span className="font-mono text-white">$2,000</span>
                             </div>
                         </div>
                      </div>
                  </div>
               </div>
            </div>
         </section>

         {/* Use Case 2: Marketplaces */}
         <section className="max-w-6xl mx-auto mb-32">
            <div className="glass-panel p-1 rounded-3xl bg-gradient-to-br from-purple-500/20 to-transparent">
               <div className="bg-slate-950 rounded-[22px] p-8 md:p-12 border border-slate-800 flex flex-col md:flex-row-reverse gap-12 items-center">
                  <div className="flex-1 space-y-6">
                     <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-2">
                        <Store className="w-8 h-8" />
                     </div>
                     <h2 className="text-3xl font-bold text-white">Marketplaces</h2>
                     <p className="text-lg text-slate-400">
                        Manage multi-vendor payouts with escrow-like holding accounts. Ensure funds are only released when milestones are verified.
                     </p>
                     <ul className="space-y-3">
                        <li className="flex gap-3 items-center"><CheckCircle2 className="w-5 h-5 text-emerald-500" /> Liability/Escrow Ledger Accounts</li>
                        <li className="flex gap-3 items-center"><CheckCircle2 className="w-5 h-5 text-emerald-500" /> Platform Fee deduction logic</li>
                        <li className="flex gap-3 items-center"><CheckCircle2 className="w-5 h-5 text-emerald-500" /> Batch Disburse API integration</li>
                     </ul>
                  </div>
                   <div className="flex-1 w-full flex items-center justify-center">
                      <div className="relative w-full max-w-sm">
                         <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-purple-500/20 rounded-full blur-xl"></div>
                         <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 relative z-10">
                            <h4 className="font-bold text-white mb-4">Vendor Payout #4492</h4>
                            <div className="space-y-3">
                               <div className="flex justify-between text-sm">
                                  <span className="text-slate-400">Gross Sale</span>
                                  <span className="text-white">$500.00</span>
                               </div>
                               <div className="flex justify-between text-sm">
                                  <span className="text-slate-400">Platform Fee (5%)</span>
                                  <span className="text-red-400">-$25.00</span>
                               </div>
                               <div className="flex justify-between text-sm">
                                  <span className="text-slate-400">Tax (VAT)</span>
                                  <span className="text-red-400">-$50.00</span>
                               </div>
                               <div className="pt-3 border-t border-slate-700 flex justify-between font-bold">
                                  <span className="text-emerald-400">Net Payout</span>
                                  <span className="text-emerald-400">$425.00</span>
                               </div>
                            </div>
                         </div>
                      </div>
                   </div>
               </div>
            </div>
         </section>

         {/* Use Case 3: SaaS / Crypto */}
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
             <div className="p-8 rounded-2xl bg-surface/30 border border-slate-800 hover:border-slate-700 transition-all">
                <Server className="w-10 h-10 text-emerald-500 mb-6" />
                <h3 className="text-2xl font-bold text-white mb-3">SaaS Platforms</h3>
                <p className="text-slate-400 mb-6">
                   Reconcile Stripe payouts against internal user database usage logs. Recognize revenue over time (deferred revenue).
                </p>
                <div className="flex items-center gap-2 text-emerald-400 font-medium text-sm">
                   Subscription Logic Ready <ArrowUpRight className="w-4 h-4" />
                </div>
             </div>
             <div className="p-8 rounded-2xl bg-surface/30 border border-slate-800 hover:border-slate-700 transition-all">
                <Globe className="w-10 h-10 text-brand-light mb-6" />
                <h3 className="text-2xl font-bold text-white mb-3">Web3 & DAOs</h3>
                <p className="text-slate-400 mb-6">
                   On-chain payroll without the headache. Pay contributors in USDC while maintaining a clean fiat-equivalent ledger for tax.
                </p>
                <div className="flex items-center gap-2 text-brand-light font-medium text-sm">
                   Cross-Border Ready <ArrowUpRight className="w-4 h-4" />
                </div>
             </div>
         </div>

      </main>

      <footer className="py-12 border-t border-slate-800 text-center">
         <p className="text-slate-500 text-sm">&copy; 2024 Smart Payroll Inc.</p>
      </footer>
    </div>
  );
};

export default UseCasesPage;
