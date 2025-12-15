
import React from 'react';
import { 
  Zap, ShieldCheck, Globe, BrainCircuit, Database, 
  Layers, Lock, ArrowLeft, Activity, Wallet, FileCheck
} from 'lucide-react';

interface FeaturesPageProps {
  onBack: () => void;
  onEnterApp: () => void;
}

const FeaturesPage: React.FC<FeaturesPageProps> = ({ onBack, onEnterApp }) => {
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
         <div className="max-w-4xl mx-auto text-center mb-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">The <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-light to-brand-dark">Financial OS</span> Spec.</h1>
            <p className="text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto">
               We replaced spreadsheets with a double-entry ledger database, integer arithmetic, and AI-driven auditing.
            </p>
         </div>

         {/* Core Tech Grid */}
         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
            <FeatureDetail 
               icon={Database}
               title="Double-Entry Ledger"
               desc="Every transaction creates balanced debit and credit entries. The accounting equation (Assets = Liabilities + Equity) is enforced at the database level."
            />
            <FeatureDetail 
               icon={BrainCircuit}
               title="Gemini AI Auditor"
               desc="Our forensic AI agent scans transaction logs in real-time to detect anomalies, categorize spending, and flag potential fraud."
            />
            <FeatureDetail 
               icon={Wallet}
               title="Multi-Currency & Crypto"
               desc="Native support for USD, IDR, and USDC (Polygon/Solana). Real-time FX conversion simulation and treasury management."
            />
            <FeatureDetail 
               icon={ShieldCheck}
               title="Compliance Engine"
               desc="Automated KYC verification status tracking (Tier 1/2) and tax withholding calculation for contractor payouts."
            />
            <FeatureDetail 
               icon={Layers}
               title="Smart Splits"
               desc="Define revenue sharing rules (e.g., 90/10) and execute automated journals that distribute funds instantly upon invoice payment."
            />
            <FeatureDetail 
               icon={FileCheck}
               title="Receipt OCR"
               desc="Multimodal vision AI extracts merchant data, line items, and tax info from blurry photos of physical receipts."
            />
         </div>

         {/* Deep Dive Section */}
         <section className="max-w-5xl mx-auto glass-panel p-8 md:p-12 rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900 to-black">
            <div className="flex flex-col md:flex-row gap-12 items-center">
               <div className="flex-1 space-y-6">
                  <h3 className="text-3xl font-bold text-white">Why "Integer Math"?</h3>
                  <p className="text-lg text-slate-400 leading-relaxed">
                     Floating point math (e.g., <code className="text-brand-light">0.1 + 0.2 = 0.30000000004</code>) is unacceptable in finance.
                  </p>
                  <p className="text-slate-400 leading-relaxed">
                     Smart Payroll stores every value as <span className="text-white font-bold">BigInt Cents</span>. 
                     $100.00 is stored as <code className="text-emerald-400 font-mono">10000n</code>. 
                     We use <strong>Dinero.js</strong> for all allocations to ensure not a single penny is lost in rounding.
                  </p>
               </div>
               <div className="flex-1 w-full bg-slate-950 p-6 rounded-xl border border-slate-800 font-mono text-sm overflow-hidden relative">
                  <div className="absolute top-0 right-0 p-2 text-xs text-slate-600">TypeScript</div>
                  <div className="space-y-2">
                     <p className="text-slate-500">// Dangerous JS Math</p>
                     <p className="text-red-400">0.1 + 0.2 === 0.3; // false</p>
                     <br />
                     <p className="text-slate-500">// Smart Payroll Math</p>
                     <p className="text-emerald-400">const price = 1000n; // $10.00</p>
                     <p className="text-emerald-400">const tax = price * 10n / 100n;</p>
                     <p className="text-brand-light">console.log(tax); // 100n ($1.00)</p>
                  </div>
               </div>
            </div>
         </section>

      </main>

      <footer className="py-12 border-t border-slate-800 text-center">
         <p className="text-slate-500 text-sm">&copy; 2024 Smart Payroll Inc.</p>
      </footer>
    </div>
  );
};

const FeatureDetail = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
   <div className="p-6 rounded-2xl bg-surface/50 border border-slate-800 hover:border-brand/40 hover:bg-surface transition-all group">
      <div className="w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center mb-4 text-brand-light group-hover:bg-brand group-hover:text-white transition-colors">
         <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{desc}</p>
   </div>
);

export default FeaturesPage;
