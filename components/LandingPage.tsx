
import React from 'react';
import { 
  ArrowRight, ShieldCheck, Zap, Globe, BrainCircuit, 
  Layers, ChevronRight, BarChart3, Lock, Briefcase, 
  Store, Server, Check, Wallet
} from 'lucide-react';

interface LandingPageProps {
  onEnterApp: () => void;
  onViewDocs: () => void;
  onViewFeatures: () => void;
  onViewUseCases: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ 
  onEnterApp, onViewDocs, onViewFeatures, onViewUseCases 
}) => {
  return (
    <div className="min-h-screen bg-background text-white selection:bg-brand selection:text-white overflow-x-hidden">
      
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 border-b border-slate-800 bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center shadow-lg shadow-brand/20">
               <Zap className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-lg tracking-tight">Smart Payroll</span>
          </div>
          <div className="flex items-center gap-6">
            <button onClick={onViewFeatures} className="text-sm text-slate-400 hover:text-white transition-colors hidden md:block">Features</button>
            <button onClick={onViewUseCases} className="text-sm text-slate-400 hover:text-white transition-colors hidden md:block">Use Cases</button>
            <button onClick={onViewDocs} className="text-sm text-slate-400 hover:text-white transition-colors hidden md:block">Docs</button>
            <button 
              onClick={onEnterApp}
              className="bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium px-4 py-2 rounded-lg border border-slate-700 transition-all"
            >
              Log In
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-brand/20 rounded-full blur-[120px] -z-10 opacity-50"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700 mb-8 animate-fade-in-up">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-mono text-emerald-400">v2.1 Now Live: Stablecoin Settlements</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            Payroll that <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-light to-brand-dark">thinks</span> for itself.
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Automate payouts, enforce compliance, and catch anomalies in real-time. 
            The financial OS designed for modern agencies and global teams.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={onEnterApp}
              className="w-full sm:w-auto px-8 py-4 bg-brand hover:bg-brand-dark text-white rounded-xl font-semibold text-lg transition-all shadow-xl shadow-brand/25 hover:shadow-brand/40 flex items-center justify-center gap-2 group"
            >
              Start Automating
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
                onClick={onViewDocs}
                className="w-full sm:w-auto px-8 py-4 bg-surface hover:bg-surface-hover text-slate-200 border border-slate-700 rounded-xl font-medium text-lg transition-all flex items-center justify-center gap-2"
            >
              View Documentation
            </button>
          </div>

          {/* Social Proof */}
          <div className="mt-16 pt-8 border-t border-slate-800/50 flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
             <div className="flex items-center gap-2"><Globe className="w-5 h-5" /><span className="font-bold">GlobalTech</span></div>
             <div className="flex items-center gap-2"><Layers className="w-5 h-5" /><span className="font-bold">ScaleUp Inc</span></div>
             <div className="flex items-center gap-2"><ShieldCheck className="w-5 h-5" /><span className="font-bold">SecurePay</span></div>
             <div className="flex items-center gap-2"><Zap className="w-5 h-5" /><span className="font-bold">Bolt Systems</span></div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section id="features" className="py-24 bg-surface/30 border-y border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Built for the Ledger-First Era</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Stop using spreadsheets. Smart Payroll brings double-entry accounting integrity to your operations.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 cursor-pointer" onClick={onViewFeatures}>
            <FeatureCard 
              icon={BrainCircuit}
              title="AI Anomaly Detection"
              description="Our Gemini-powered engine audits every transaction in real-time, flagging irregular spending or mismatched currencies instantly."
            />
            <FeatureCard 
              icon={Layers}
              title="Smart Revenue Splits"
              description="Define rules once (e.g., 90/10 split) and let the engine execute perfectly balanced double-entry journals automatically."
            />
            <FeatureCard 
              icon={Wallet}
              title="Stablecoin Cross-Border"
              description="Native support for USDC and USDT on Polygon & Solana. Settle payments to international contractors in seconds, not days."
            />
          </div>
          
          <div className="mt-12 text-center">
             <button onClick={onViewFeatures} className="text-brand-light font-medium flex items-center gap-2 mx-auto hover:text-brand transition-colors">
                View All Features <ChevronRight className="w-4 h-4" />
             </button>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section id="use-cases" className="py-24 px-6 relative overflow-hidden">
         {/* Decorative Background Blob */}
         <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-brand/5 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

         <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
               <div className="max-w-2xl">
                  <span className="text-brand font-mono text-xs font-bold uppercase tracking-wider mb-2 block">Workflow Engine</span>
                  <h2 className="text-3xl md:text-4xl font-bold">One Engine. Infinite Workflows.</h2>
                  <p className="text-slate-400 mt-4 text-lg">
                     From boutique agencies to high-volume marketplaces, Smart Payroll adapts its Funds Flow Engine to your business model.
                  </p>
               </div>
               <button onClick={onViewUseCases} className="flex items-center gap-2 text-white font-medium hover:text-brand transition-colors group">
                  See all integrations <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
               </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 cursor-pointer" onClick={onViewUseCases}>
               <UseCaseCard 
                  icon={Briefcase}
                  title="Digital Agencies"
                  items={[
                     "Project-based revenue splitting",
                     "Automated contractor payouts",
                     "Real-time project P&L tracking"
                  ]}
                  color="bg-blue-500"
               />
               <UseCaseCard 
                  icon={Store}
                  title="Marketplaces"
                  items={[
                     "Escrow-style holding accounts",
                     "Multi-vendor commission logic",
                     "KYC & Compliance automation"
                  ]}
                  color="bg-purple-500"
               />
               <UseCaseCard 
                  icon={Server}
                  title="SaaS Platforms"
                  items={[
                     "Subscription revenue recognition",
                     "Affiliate program payouts",
                     "Usage-based billing reconciliation"
                  ]}
                  color="bg-emerald-500"
               />
            </div>
         </div>
      </section>

      {/* Comparison / Trust */}
      <section className="py-24 px-6 border-t border-slate-800/50 bg-surface/20">
        <div className="max-w-5xl mx-auto glass-panel rounded-2xl p-8 md:p-12 border border-slate-700 bg-gradient-to-b from-slate-900 to-black shadow-2xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="flex-1 space-y-6">
              <h3 className="text-2xl font-bold text-white">Bank-Grade Security Standard</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-slate-300">
                  <div className="p-1 rounded bg-emerald-500/10 text-emerald-500"><ShieldCheck className="w-4 h-4" /></div>
                  Immutable Audit Logs
                </li>
                <li className="flex items-center gap-3 text-slate-300">
                  <div className="p-1 rounded bg-emerald-500/10 text-emerald-500"><Lock className="w-4 h-4" /></div>
                  Role-Based Access Control
                </li>
                <li className="flex items-center gap-3 text-slate-300">
                  <div className="p-1 rounded bg-emerald-500/10 text-emerald-500"><BarChart3 className="w-4 h-4" /></div>
                  Real-time KYC Verification
                </li>
              </ul>
              <button onClick={onViewDocs} className="text-brand-light font-medium flex items-center gap-2 hover:text-brand hover:underline underline-offset-4">
                Explore Security features <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            
            <div className="flex-1 w-full relative">
               {/* Decorative Code Block */}
               <div className="absolute -top-6 -right-6 w-24 h-24 bg-brand rounded-full blur-[60px] opacity-20"></div>
               <div className="bg-slate-950 rounded-lg border border-slate-800 p-6 font-mono text-xs text-slate-400 shadow-2xl relative z-10">
                  <div className="flex gap-1.5 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-500/20"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500/20"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500/20"></div>
                  </div>
                  <p className="text-emerald-500">✓ System Audit Passed</p>
                  <p className="mt-2"><span className="text-purple-400">const</span> <span className="text-blue-400">ledger</span> = <span className="text-brand">new</span> SmartLedger();</p>
                  <p className="mt-1"><span className="text-blue-400">ledger</span>.validate(<span className="text-amber-300">"txn_9928"</span>);</p>
                  <p className="mt-1 text-slate-500">// Result: Valid Double-Entry</p>
                  <div className="mt-4 p-3 bg-brand/10 border border-brand/20 rounded text-brand-light">
                    Status: COMPLIANT
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-800 bg-slate-950 text-center">
        <div className="flex items-center justify-center gap-2 mb-4 opacity-80">
          <Zap className="w-5 h-5 text-brand" />
          <span className="font-bold text-white">Smart Payroll</span>
        </div>
        <p className="text-slate-500 text-sm">
          &copy; 2024 Smart Payroll Inc. All rights reserved. <br />
          Built for the future of fintech.
        </p>
      </footer>
    </div>
  );
};

const FeatureCard: React.FC<{ icon: React.ElementType, title: string, description: string }> = ({ icon: Icon, title, description }) => (
  <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-brand/50 hover:bg-slate-900 transition-all group">
    <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mb-4 group-hover:bg-brand group-hover:text-white transition-colors text-slate-400">
      <Icon className="w-6 h-6" />
    </div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-slate-400 leading-relaxed text-sm">
      {description}
    </p>
  </div>
);

const UseCaseCard: React.FC<{ icon: React.ElementType, title: string, items: string[], color: string }> = ({ icon: Icon, title, items, color }) => (
    <div className="p-1 rounded-2xl bg-gradient-to-b from-slate-700 to-transparent p-[1px]">
       <div className="bg-slate-950 h-full rounded-2xl p-6 hover:bg-slate-900 transition-colors">
          <div className={`w-12 h-12 rounded-full ${color.replace('bg-', 'bg-opacity-20 text-').replace('500', '400')} ${color.replace('bg-', 'bg-')} bg-opacity-10 flex items-center justify-center mb-6`}>
             <Icon className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
          <ul className="space-y-3">
             {items.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-400">
                   <div className="mt-0.5 rounded-full bg-slate-800 p-0.5"><Check className="w-3 h-3 text-emerald-500" /></div>
                   {item}
                </li>
             ))}
          </ul>
       </div>
    </div>
);

export default LandingPage;
