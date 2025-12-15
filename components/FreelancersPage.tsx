
import React from 'react';
import { User, KycStatus } from '../types';
import { Users, ShieldCheck, MoreVertical, Building2, Wallet } from 'lucide-react';

interface FreelancersPageProps {
  freelancers: User[];
}

const FreelancersPage: React.FC<FreelancersPageProps> = ({ freelancers }) => {
  const getKycBadge = (status: KycStatus) => {
    const base = "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase border ";
    switch (status) {
      case KycStatus.VERIFIED:
      case KycStatus.TIER_1:
      case KycStatus.TIER_2:
        return base + "bg-emerald-500/10 border-emerald-500/20 text-emerald-500";
      case KycStatus.PENDING:
        return base + "bg-amber-500/10 border-amber-500/20 text-amber-500";
      case KycStatus.REJECTED:
        return base + "bg-red-500/10 border-red-500/20 text-red-500";
      default:
        return base + "bg-slate-500/10 border-slate-500/20 text-slate-500";
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
           <h2 className="text-2xl font-bold text-white tracking-tight">Freelancers</h2>
           <p className="text-slate-400 text-sm mt-1">Manage sub-accounts, KYC, and payout methods.</p>
        </div>
        <div className="flex gap-2">
            <button className="bg-surface hover:bg-slate-800 text-slate-200 border border-slate-700 px-4 py-2 rounded-lg text-sm font-medium transition-all">
                Export CSV
            </button>
            <button className="bg-brand hover:bg-brand-dark text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-lg shadow-brand/20">
                Invite User
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {freelancers.map((user) => (
            <div key={user.id} className="glass-panel p-5 rounded-xl border border-slate-800 hover:border-slate-700 transition-all group">
                <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-slate-700 to-slate-800 flex items-center justify-center text-white font-bold text-sm border border-slate-600">
                            {user.fullName.split(' ').map(n => n[0]).join('').substring(0,2)}
                        </div>
                        <div>
                            <h3 className="font-semibold text-white text-sm">{user.fullName}</h3>
                            <p className="text-xs text-slate-500">{user.email}</p>
                        </div>
                    </div>
                    <button className="text-slate-500 hover:text-white"><MoreVertical className="w-4 h-4" /></button>
                </div>
                
                <div className="space-y-3 mb-5">
                    <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500 flex items-center gap-1.5">
                            <ShieldCheck className="w-3.5 h-3.5" /> KYC Status
                        </span>
                        <span className={getKycBadge(user.kycStatus)}>
                            {user.kycStatus.replace('_', ' ')}
                        </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500 flex items-center gap-1.5">
                            <Building2 className="w-3.5 h-3.5" /> Xendit ID
                        </span>
                        <span className="font-mono text-slate-300 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                            {user.xenditForUserId || 'N/A'}
                        </span>
                    </div>
                </div>

                <div className="flex gap-2 mt-auto">
                    <button className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium py-2 rounded-lg transition-colors border border-slate-700">
                        View Profile
                    </button>
                    <button className="flex-1 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 border border-emerald-500/20 text-xs font-medium py-2 rounded-lg transition-colors flex items-center justify-center gap-1">
                        <Wallet className="w-3 h-3" /> Payout
                    </button>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default FreelancersPage;
