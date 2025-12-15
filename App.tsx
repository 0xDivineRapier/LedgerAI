
import React, { useReducer, useMemo, useState } from 'react';
import { 
  State, Action, LedgerEntry, Account, User, Project, Invoice, 
  UserRole, KycStatus, AccountType, CurrencyCode, BlockchainNetwork
} from './types';
import { formatCurrency } from './utils/currency';
import { allocateRevenue, toDinero, fromDinero } from './utils/splitEngine';
import { DUMMY_ACCOUNTS, DUMMY_INVOICES, DUMMY_LEDGER, DUMMY_PROJECTS, DUMMY_USER, DUMMY_FREELANCERS } from './utils/dummyData';
import LedgerTable from './components/LedgerTable';
import TransactionForm from './components/TransactionForm'; 
import FinancialInsights from './components/FinancialInsights';
import ReceiptParser from './components/ReceiptParser';
import LandingPage from './components/LandingPage';
import FeaturesPage from './components/FeaturesPage';
import UseCasesPage from './components/UseCasesPage';
import InvoicesPage from './components/InvoicesPage';
import FreelancersPage from './components/FreelancersPage';
import ReportsPage from './components/ReportsPage';
import DocumentationPage from './components/DocumentationPage';
import StablecoinPayoutModal from './components/StablecoinPayoutModal';
import { 
  Wallet, Activity, LayoutDashboard, Users, FileText, Split, 
  ArrowDownRight, ScanLine, PieChart, Bell, Search, Settings, 
  ChevronRight, ArrowUpRight, ShieldCheck, LogOut, Zap, Globe
} from 'lucide-react';

const generateId = () => Math.random().toString(36).substr(2, 9);

const initialState: State = {
  currentUser: DUMMY_USER,
  accounts: DUMMY_ACCOUNTS,
  projects: DUMMY_PROJECTS,
  invoices: DUMMY_INVOICES,
  ledger: DUMMY_LEDGER,
  isProcessing: false,
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD_LEDGER_ENTRY': {
      const entry = action.payload;
      const debitAcct = state.accounts[entry.debitAccountId];
      const creditAcct = state.accounts[entry.creditAccountId];
      
      const newAccounts = { ...state.accounts };

      if (debitAcct) {
        const isDebitNormal = [AccountType.ASSET, AccountType.EXPENSE].includes(debitAcct.type);
        const delta = isDebitNormal ? entry.amountCents : -entry.amountCents;
        newAccounts[debitAcct.id] = { ...debitAcct, balanceCents: debitAcct.balanceCents + delta };
      }

      if (creditAcct) {
        const isCreditNormal = [AccountType.LIABILITY, AccountType.EQUITY, AccountType.REVENUE].includes(creditAcct.type);
        const delta = isCreditNormal ? entry.amountCents : -entry.amountCents;
        newAccounts[creditAcct.id] = { ...creditAcct, balanceCents: creditAcct.balanceCents + delta };
      }

      return {
        ...state,
        ledger: [entry, ...state.ledger],
        accounts: newAccounts
      };
    }
    case 'UPDATE_ENTRY_TAGS': {
      const { entryId, tags } = action.payload;
      return {
        ...state,
        ledger: state.ledger.map(entry => 
          entry.id === entryId ? { ...entry, tags } : entry
        )
      };
    }
    default:
      return state;
  }
}

// --- Components ---

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  id: string;
  activeId: string;
  onClick: (id: string) => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon: Icon, label, id, activeId, onClick }) => (
  <div 
    onClick={() => onClick(id)}
    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all cursor-pointer group ${activeId === id ? 'bg-brand/10 text-brand' : 'text-slate-400 hover:text-slate-100 hover:bg-surface-hover'}`}
  >
    <Icon className={`w-5 h-5 ${activeId === id ? 'text-brand' : 'text-slate-500 group-hover:text-slate-300'}`} />
    <span className="font-medium text-sm">{label}</span>
  </div>
);

const KPICard: React.FC<{ title: string, amount: string, icon: React.ElementType, trend?: string, color: string }> = ({ title, amount, icon: Icon, trend, color }) => (
  <div className="glass-panel rounded-xl p-5 relative overflow-hidden group">
    <div className={`absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity ${color}`}>
      <Icon className="w-12 h-12" />
    </div>
    <div className="relative z-10">
      <div className="flex items-center gap-2 mb-3">
        <div className={`p-2 rounded-lg bg-surface-active/50 ${color.replace('text-', 'text-opacity-80 text-')}`}>
           <Icon className="w-5 h-5" />
        </div>
        <span className="text-slate-400 text-sm font-medium">{title}</span>
      </div>
      <div className="text-2xl font-bold font-mono tracking-tight text-white mb-1">
        {amount}
      </div>
      {trend && (
        <div className="flex items-center gap-1 text-xs text-accent-success font-medium">
          <ArrowUpRight className="w-3 h-3" />
          {trend}
        </div>
      )}
    </div>
  </div>
);

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'app' | 'docs' | 'features' | 'use-cases'>('landing');
  const [state, dispatch] = useReducer(reducer, initialState);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showStablecoinModal, setShowStablecoinModal] = useState(false);

  const handleSimulatePayment = () => {
    const amount = 100000n; // $1,000.00
    const entry: LedgerEntry = {
      id: generateId(),
      debitAccountId: 'acct_asset_cash_usd',
      creditAccountId: 'acct_rev_consulting',
      amountCents: amount,
      currency: CurrencyCode.USD,
      description: 'Invoice #INV-999 Payment',
      referenceType: 'INVOICE_PAYMENT',
      transactionDate: new Date(),
      tags: ['revenue', 'simulated']
    };
    dispatch({ type: 'ADD_LEDGER_ENTRY', payload: entry });
  };

  const handleSimulateSplit = () => {
    const revenueAccount = state.accounts['acct_rev_consulting'];
    const amountToSplit = 200000n; // $2,000.00

    if (revenueAccount.balanceCents < amountToSplit) {
      alert("Insufficient funds in Revenue account to split.");
      return;
    }

    const dineroAmount = toDinero(amountToSplit, revenueAccount.currency);
    const ratios = [90, 10]; 

    try {
      const results = allocateRevenue(dineroAmount, ratios);
      const freelancerAmount = fromDinero(results[0].amount);
      const platformAmount = fromDinero(results[1].amount);

      const entryA: LedgerEntry = {
        id: generateId(),
        debitAccountId: 'acct_rev_consulting',
        creditAccountId: 'acct_exp_payroll',
        amountCents: freelancerAmount,
        currency: CurrencyCode.USD,
        description: 'Project Payout - Milestone 2 (90%)',
        referenceType: 'PAYROLL_SPLIT',
        transactionDate: new Date(),
        tags: ['payout', 'split']
      };
      dispatch({ type: 'ADD_LEDGER_ENTRY', payload: entryA });

      const entryB: LedgerEntry = {
        id: generateId(),
        debitAccountId: 'acct_rev_consulting',
        creditAccountId: 'acct_asset_cash_usd',
        amountCents: platformAmount,
        currency: CurrencyCode.USD,
        description: 'Platform Fee (10%)',
        referenceType: 'PAYROLL_FEE',
        transactionDate: new Date(),
        tags: ['fee', 'split']
      };
      dispatch({ type: 'ADD_LEDGER_ENTRY', payload: entryB });

    } catch (e) {
      console.error(e);
      alert("Split failed: " + (e as Error).message);
    }
  };

  const handleStablecoinPayout = async (freelancerId: string, amountCents: bigint, network: BlockchainNetwork) => {
    // 1. Check Treasury Balance
    const treasury = state.accounts['acct_asset_usdc_treasury'];
    if (treasury.balanceCents < amountCents) {
        alert("Insufficient USDC Balance in Treasury.");
        return;
    }

    const freelancer = DUMMY_FREELANCERS.find(f => f.id === freelancerId);

    // 2. Simulate Delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // 3. Create Ledger Entry
    const entry: LedgerEntry = {
        id: generateId(),
        debitAccountId: 'acct_exp_payroll', // Expense increases on Debit
        creditAccountId: 'acct_asset_usdc_treasury', // Asset decreases on Credit
        amountCents: amountCents,
        currency: CurrencyCode.USDC,
        description: `Crypto Payout to ${freelancer?.fullName || 'Freelancer'}`,
        referenceType: 'CRYPTO_TRANSFER',
        referenceId: `tx_${generateId()}`,
        transactionDate: new Date(),
        tags: ['crypto', 'payout', network.toLowerCase()]
    };

    dispatch({ type: 'ADD_LEDGER_ENTRY', payload: entry });
  };

  const handleUpdateTags = (entryId: string, tags: string[]) => {
    dispatch({ type: 'UPDATE_ENTRY_TAGS', payload: { entryId, tags } });
  };

  const totalAssets = useMemo(() => {
    return (Object.values(state.accounts) as Account[])
      .filter(a => a.type === AccountType.ASSET && a.currency === CurrencyCode.USD)
      .reduce((acc, curr) => acc + curr.balanceCents, 0n);
  }, [state.accounts]);

  const totalRevenue = useMemo(() => {
    return (Object.values(state.accounts) as Account[])
        .filter(a => a.type === AccountType.REVENUE && a.currency === CurrencyCode.USD)
        .reduce((acc, curr) => acc + curr.balanceCents, 0n);
  }, [state.accounts]);

  const totalLiability = useMemo(() => {
    return (Object.values(state.accounts) as Account[])
      .filter(a => a.type === AccountType.LIABILITY && a.currency === CurrencyCode.USD)
      .reduce((acc, curr) => acc + curr.balanceCents, 0n);
  }, [state.accounts]);

  // Routing
  if (view === 'landing') {
    return (
      <LandingPage 
        onEnterApp={() => setView('app')} 
        onViewDocs={() => setView('docs')} 
        onViewFeatures={() => setView('features')}
        onViewUseCases={() => setView('use-cases')}
      />
    );
  }

  if (view === 'docs') {
    return <DocumentationPage onBack={() => setView('landing')} />;
  }

  if (view === 'features') {
    return <FeaturesPage onBack={() => setView('landing')} onEnterApp={() => setView('app')} />;
  }

  if (view === 'use-cases') {
    return <UseCasesPage onBack={() => setView('landing')} onEnterApp={() => setView('app')} />;
  }

  // Render Main App
  return (
    <div className="flex h-screen bg-background text-slate-200 overflow-hidden font-sans">
      
      {/* Stablecoin Modal */}
      <StablecoinPayoutModal 
        isOpen={showStablecoinModal}
        onClose={() => setShowStablecoinModal(false)}
        freelancers={DUMMY_FREELANCERS}
        onExecute={handleStablecoinPayout}
        treasuryBalance={state.accounts['acct_asset_usdc_treasury'].balanceCents}
      />

      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-slate-800 bg-surface flex flex-col hidden md:flex z-20">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center shadow-lg shadow-brand/20">
            <Zap className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-white tracking-tight text-lg">Smart Payroll</h1>
            <p className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">Fintech OS v2.0</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1">
          <p className="px-3 text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Platform</p>
          <SidebarItem icon={LayoutDashboard} label="Dashboard" id="dashboard" activeId={activeTab} onClick={setActiveTab} />
          <SidebarItem icon={FileText} label="Invoices" id="invoices" activeId={activeTab} onClick={setActiveTab} />
          <SidebarItem icon={Users} label="Freelancers" id="freelancers" activeId={activeTab} onClick={setActiveTab} />
          <SidebarItem icon={PieChart} label="Reports" id="reports" activeId={activeTab} onClick={setActiveTab} />
          
          <p className="px-3 text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 mt-6">Intelligence</p>
          <SidebarItem icon={ScanLine} label="Receipt OCR" id="ocr" activeId={activeTab} onClick={setActiveTab} />
          <SidebarItem icon={Activity} label="Anomaly Detection" id="anomaly" activeId={activeTab} onClick={setActiveTab} />
        </nav>

        <div className="p-4 border-t border-slate-800">
           <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer" onClick={() => setView('landing')}>
              <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center border border-slate-600">
                <span className="text-xs font-bold text-white">AF</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{state.currentUser?.fullName}</p>
                <p className="text-xs text-slate-500 truncate">{state.currentUser?.email}</p>
              </div>
              <LogOut className="w-4 h-4 text-slate-500" />
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full relative overflow-hidden">
        {/* Top Bar */}
        <header className="h-16 border-b border-slate-800 bg-surface/50 backdrop-blur-md flex items-center justify-between px-6 z-10">
           <div className="flex items-center gap-4 text-sm text-slate-400">
              <span className="cursor-pointer hover:text-white" onClick={() => setView('landing')}>Home</span>
              <ChevronRight className="w-4 h-4" />
              <span className="text-white font-medium capitalize">{activeTab.replace('-', ' ')}</span>
           </div>
           
           <div className="flex items-center gap-4">
              <div className="relative hidden sm:block">
                 <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                 <input 
                    type="text" 
                    placeholder="Search transactions..." 
                    className="h-9 w-64 bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all"
                 />
              </div>
              <button className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors relative">
                 <Bell className="w-4 h-4 text-slate-300" />
                 <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-brand border-2 border-slate-800"></span>
              </button>
              <div className="h-6 w-px bg-slate-800 mx-1"></div>
              <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border ${state.currentUser?.kycStatus === KycStatus.VERIFIED ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : 'bg-amber-500/10 border-amber-500/20 text-amber-500'}`}>
                 <ShieldCheck className="w-3.5 h-3.5" />
                 <span className="text-[10px] font-bold font-mono uppercase">{state.currentUser?.kycStatus}</span>
              </div>
           </div>
        </header>

        {/* Scrollable Main Area */}
        <main className="flex-1 overflow-y-auto p-6 scroll-smooth">
           <div className="max-w-7xl mx-auto h-full">
              
              {/* === DASHBOARD VIEW === */}
              {activeTab === 'dashboard' && (
                <div className="space-y-6 animate-in fade-in duration-500">
                   {/* KPI Row */}
                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      <KPICard 
                          title="Total Assets (USD)" 
                          amount={formatCurrency(totalAssets, CurrencyCode.USD)} 
                          icon={Wallet} 
                          trend="+2.5%"
                          color="text-emerald-500"
                      />
                      <KPICard 
                          title="Revenue YTD (USD)" 
                          amount={formatCurrency(totalRevenue, CurrencyCode.USD)} 
                          icon={Activity} 
                          trend="+12%"
                          color="text-brand"
                      />
                      <KPICard 
                          title="Tax Payable" 
                          amount={formatCurrency(totalLiability, CurrencyCode.USD)} 
                          icon={Split} 
                          color="text-amber-500"
                      />
                      
                      {/* Quick Actions Card */}
                      <div className="glass-panel rounded-xl p-5 flex flex-col justify-center gap-3">
                          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Quick Actions</span>
                          <div className="grid grid-cols-2 gap-2">
                            <button 
                                onClick={handleSimulatePayment}
                                className="w-full flex items-center justify-center gap-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 text-emerald-400 px-2 py-2 text-xs font-medium transition-all group"
                            >
                                <ArrowDownRight className="w-3.5 h-3.5" />
                                Payment In
                            </button>
                            <button 
                                onClick={() => setShowStablecoinModal(true)}
                                className="w-full flex items-center justify-center gap-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 hover:bg-blue-500/20 text-blue-400 px-2 py-2 text-xs font-medium transition-all group"
                            >
                                <Globe className="w-3.5 h-3.5" />
                                Cross Border
                            </button>
                          </div>
                          <button 
                            onClick={handleSimulateSplit}
                            className="w-full flex items-center justify-center gap-2 rounded-lg bg-brand/10 border border-brand/20 hover:bg-brand/20 text-brand-light px-4 py-2 text-sm font-medium transition-all group"
                          >
                            <Split className="w-4 h-4 group-hover:rotate-90 transition-transform" />
                            Process Revenue Splits
                          </button>
                      </div>
                   </div>

                   {/* Ledger Table */}
                   <div className="space-y-4 pt-4">
                      <div className="flex items-center justify-between px-1">
                          <h2 className="text-lg font-semibold text-white">Recent Transactions</h2>
                          <div className="flex gap-2">
                            <button className="px-3 py-1.5 text-xs font-medium bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700 border border-slate-700">Filter</button>
                          </div>
                      </div>
                      <LedgerTable 
                          entries={state.ledger} 
                          accounts={state.accounts} 
                          onUpdateTags={handleUpdateTags}
                      />
                   </div>
                </div>
              )}

              {/* === INVOICES VIEW === */}
              {activeTab === 'invoices' && (
                <InvoicesPage invoices={state.invoices} projects={state.projects} />
              )}

              {/* === FREELANCERS VIEW === */}
              {activeTab === 'freelancers' && (
                <FreelancersPage freelancers={DUMMY_FREELANCERS} />
              )}

              {/* === REPORTS VIEW === */}
              {activeTab === 'reports' && (
                <ReportsPage accounts={state.accounts} />
              )}

              {/* === OCR VIEW === */}
              {activeTab === 'ocr' && (
                <div className="h-full flex flex-col animate-in fade-in duration-500">
                    <h2 className="text-2xl font-bold text-white tracking-tight mb-4 flex items-center gap-2">
                       <ScanLine className="w-6 h-6 text-brand-light" /> Receipt Scanner
                    </h2>
                    <div className="flex-1">
                      <ReceiptParser />
                    </div>
                </div>
              )}

              {/* === ANOMALY VIEW === */}
              {activeTab === 'anomaly' && (
                <div className="h-full flex flex-col animate-in fade-in duration-500">
                    <h2 className="text-2xl font-bold text-white tracking-tight mb-4 flex items-center gap-2">
                       <Activity className="w-6 h-6 text-purple-400" /> Anomaly Detection & Insights
                    </h2>
                    <div className="flex-1">
                      <FinancialInsights entries={state.ledger} />
                    </div>
                </div>
              )}

              <footer className="pt-10 pb-6 text-center">
                 <p className="text-xs text-slate-600 font-mono">
                    Smart Payroll Pro &copy; 2024 &bull; Secured with 256-bit Encryption
                 </p>
              </footer>

           </div>
        </main>
      </div>
    </div>
  );
};

export default App;
