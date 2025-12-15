
import React from 'react';
import { Invoice, InvoiceStatus, Project, CurrencyCode } from '../types';
import { formatCurrency } from '../utils/currency';
import { FileText, MoreHorizontal, CheckCircle2, Clock, FileWarning, Plus, Send } from 'lucide-react';

interface InvoicesPageProps {
  invoices: Invoice[];
  projects: Project[];
}

const InvoicesPage: React.FC<InvoicesPageProps> = ({ invoices, projects }) => {
  const getProjectName = (projectId: string) => projects.find(p => p.id === projectId)?.name || 'Unknown Project';

  const getStatusColor = (status: InvoiceStatus) => {
    switch (status) {
      case InvoiceStatus.PAID: return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
      case InvoiceStatus.OVERDUE: return 'text-red-500 bg-red-500/10 border-red-500/20';
      case InvoiceStatus.ISSUED: return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
      case InvoiceStatus.DRAFT: return 'text-slate-500 bg-slate-500/10 border-slate-500/20';
      default: return 'text-slate-500 bg-slate-500/10 border-slate-500/20';
    }
  };

  const getStatusIcon = (status: InvoiceStatus) => {
    switch (status) {
      case InvoiceStatus.PAID: return <CheckCircle2 className="w-3.5 h-3.5" />;
      case InvoiceStatus.OVERDUE: return <FileWarning className="w-3.5 h-3.5" />;
      case InvoiceStatus.ISSUED: return <Send className="w-3.5 h-3.5" />;
      default: return <Clock className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
           <h2 className="text-2xl font-bold text-white tracking-tight">Invoices</h2>
           <p className="text-slate-400 text-sm mt-1">Manage client payments and track revenue status.</p>
        </div>
        <button className="bg-brand hover:bg-brand-dark text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all shadow-lg shadow-brand/20">
          <Plus className="w-4 h-4" /> Create Invoice
        </button>
      </div>

      <div className="glass-panel rounded-xl overflow-hidden border border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="bg-surface text-xs uppercase text-slate-500 font-semibold border-b border-slate-800">
              <tr>
                <th className="px-6 py-4">Invoice ID</th>
                <th className="px-6 py-4">Client & Project</th>
                <th className="px-6 py-4">Due Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Amount</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-800/30 transition-colors group">
                  <td className="px-6 py-4 font-mono text-slate-400">#{inv.id.toUpperCase()}</td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-white">{inv.externalPayerDetails.name}</div>
                    <div className="text-xs text-slate-500">{getProjectName(inv.projectId)}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-slate-400">{inv.dueDate.toLocaleDateString()}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(inv.status)}`}>
                       {getStatusIcon(inv.status)}
                       {inv.status}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="font-mono font-bold text-slate-200">
                      {formatCurrency(inv.amountCents, inv.currency)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button className="p-2 hover:bg-slate-700 rounded-lg text-slate-500 hover:text-white transition-colors">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default InvoicesPage;
