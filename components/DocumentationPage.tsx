
import React from 'react';
import { ArrowLeft, Database, Calculator, BrainCircuit, ShieldCheck, Code, Layers, FileJson } from 'lucide-react';

interface DocumentationPageProps {
  onBack: () => void;
}

const DocumentationPage: React.FC<DocumentationPageProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-background text-slate-300 font-sans selection:bg-brand selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-background/95 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors group">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          </button>
          <h1 className="font-bold text-white text-lg tracking-tight">System Documentation</h1>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12 space-y-16">
        
        {/* Section: Overview */}
        <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="mb-6">
             <h2 className="text-3xl font-bold text-white mb-2">Smart Payroll Architecture</h2>
             <p className="text-lg text-slate-400">Technical reference for the Fintech OS v2.0.</p>
          </div>
          <div className="glass-panel p-8 rounded-xl border border-slate-800 bg-surface/30">
             <p className="leading-relaxed mb-6 text-slate-300">
               Smart Payroll is designed with <strong>ACID compliance</strong> and <strong>Double-Entry Bookkeeping</strong> at its core. 
               Unlike traditional payroll apps that treat money as simple numbers, we utilize an immutable ledger system 
               where every transaction must balance (Debits = Credits).
             </p>
             <div className="flex flex-wrap gap-4">
                <TechBadge icon={Database} label="PostgreSQL (Supabase)" />
                <TechBadge icon={Code} label="React + TypeScript" />
                <TechBadge icon={Calculator} label="Dinero.js (Integer Math)" />
                <TechBadge icon={BrainCircuit} label="Google Gemini 2.5" />
             </div>
          </div>
        </section>

        {/* Section: Ledger Logic */}
        <section className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
          <h3 className="text-2xl font-bold text-white flex items-center gap-2">
            <Calculator className="w-6 h-6 text-brand" /> Ledger Integrity
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <DocCard title="Integer Arithmetic">
               We strictly forbid floating-point math for monetary values. All currency is stored as <code className="text-brand-light font-mono text-xs">BigInt</code> cents in the database and frontend state.
               <br/><br/>
               <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 font-mono text-xs text-slate-400 overflow-x-auto">
                 <span className="text-emerald-500">// Correct</span><br/>
                 const amount = 100000n; <span className="text-slate-600">// $1,000.00</span><br/><br/>
                 <span className="text-red-500">// Forbidden</span><br/>
                 const amount = 1000.00; <span className="text-slate-600">// Float precision errors</span>
               </div>
             </DocCard>
             <DocCard title="Double-Entry Rules">
               Every movement of funds requires two entries: a Debit and a Credit. This ensures the accounting equation (Assets = Liabilities + Equity) always holds true.
               <ul className="mt-4 space-y-3 text-sm text-slate-400">
                 <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    <span><strong>Assets:</strong> Debit to Increase</span>
                 </li>
                 <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                    <span><strong>Liabilities:</strong> Credit to Increase</span>
                 </li>
                 <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand"></span>
                    <span><strong>Revenue:</strong> Credit to Increase</span>
                 </li>
                 <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                    <span><strong>Expenses:</strong> Debit to Increase</span>
                 </li>
               </ul>
             </DocCard>
          </div>
        </section>

        {/* Section: AI Integration */}
        <section className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
          <h3 className="text-2xl font-bold text-white flex items-center gap-2">
            <BrainCircuit className="w-6 h-6 text-purple-400" /> AI Services
          </h3>
          <div className="space-y-6">
             <div className="glass-panel p-6 rounded-xl border border-slate-800">
                <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-purple-500/10 rounded-lg"><ShieldCheck className="w-5 h-5 text-purple-400" /></div>
                    <h4 className="font-bold text-white text-lg">Anomaly Detection</h4>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed mb-4 max-w-3xl">
                  The <code className="text-xs bg-slate-900 px-1 py-0.5 rounded border border-slate-700 font-mono text-brand-light">analyzeFinances</code> service sends a window of ledger entries to <strong>Gemini 2.5 Flash</strong>. 
                  The model acts as a forensic accountant, identifying patterns like:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                   <FeatureTag label="Duplicate Invoices" />
                   <FeatureTag label="Unusual Timestamps" />
                   <FeatureTag label="Currency Mismatches" />
                   <FeatureTag label="High Value Rounding" />
                </div>
             </div>
             
             <div className="glass-panel p-6 rounded-xl border border-slate-800">
                <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-brand/10 rounded-lg"><FileJson className="w-5 h-5 text-brand-light" /></div>
                    <h4 className="font-bold text-white text-lg">Receipt OCR (Multimodal)</h4>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed max-w-3xl">
                  We use Gemini's vision capabilities to extract structured JSON from receipt images. 
                  The system instruction enforces a strict schema covering <code className="text-xs font-mono">merchant_name</code>, <code className="text-xs font-mono">items</code>, and <code className="text-xs font-mono">tax_amount</code>. 
                  It includes logic to reject blurry images ("RETAKE_IMAGE") and specifically handles Indonesian tax receipts (IDR).
                </p>
             </div>
          </div>
        </section>
        
        {/* Section: Schema */}
        <section className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <Layers className="w-6 h-6 text-emerald-500" /> Database Schema
            </h3>
            <div className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden relative group">
                <div className="absolute top-4 right-4 text-xs font-mono text-slate-500">PostgreSQL 15</div>
                <pre className="p-6 overflow-x-auto text-xs font-mono text-slate-400 leading-relaxed">
{`-- Users Table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) NOT NULL UNIQUE,
    role user_role NOT NULL,
    kyc_status kyc_status DEFAULT 'PENDING'
);

-- Accounts Table (Chart of Accounts)
CREATE TABLE accounts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    name VARCHAR(100) NOT NULL,
    type account_type NOT NULL, -- ASSET, LIABILITY, REVENUE, EXPENSE
    currency currency_code NOT NULL,
    balance_cents BIGINT NOT NULL DEFAULT 0
);

-- Ledger Table (Double Entry Source of Truth)
CREATE TABLE ledger_entries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    debit_account_id UUID NOT NULL REFERENCES accounts(id),
    credit_account_id UUID NOT NULL REFERENCES accounts(id),
    amount_cents BIGINT NOT NULL CHECK (amount_cents > 0),
    currency currency_code NOT NULL,
    transaction_date TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);`}
                </pre>
            </div>
        </section>

      </main>
    </div>
  );
};

const TechBadge = ({ icon: Icon, label }: { icon: any, label: string }) => (
  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs font-medium text-slate-300 hover:bg-slate-700 transition-colors cursor-default">
    <Icon className="w-3.5 h-3.5" />
    {label}
  </div>
);

const FeatureTag = ({ label }: { label: string }) => (
    <div className="flex items-center gap-2 p-3 rounded-lg bg-surface/50 border border-slate-700/50">
        <ShieldCheck className="w-4 h-4 text-emerald-500" />
        <span className="text-xs font-medium text-slate-300">{label}</span>
    </div>
);

const DocCard = ({ title, children }: { title: string, children?: React.ReactNode }) => (
  <div className="glass-panel p-6 rounded-xl border border-slate-800 hover:border-slate-700 transition-colors">
    <h4 className="font-bold text-white mb-3 text-lg">{title}</h4>
    <div className="text-sm text-slate-400 leading-relaxed">
      {children}
    </div>
  </div>
);

export default DocumentationPage;
