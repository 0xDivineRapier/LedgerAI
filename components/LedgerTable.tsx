import React, { useState } from 'react';
import { LedgerEntry, Account } from '../types';
import { formatCurrency } from '../utils/currency';
import { ArrowRight, FileText, Hash, Plus } from 'lucide-react';

interface LedgerTableProps {
  entries: LedgerEntry[];
  accounts: Record<string, Account>;
  onUpdateTags?: (entryId: string, tags: string[]) => void;
}

const LedgerTable: React.FC<LedgerTableProps> = ({ entries, accounts, onUpdateTags }) => {
  const sortedEntries = [...entries].sort((a, b) => b.transactionDate.getTime() - a.transactionDate.getTime());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tempTags, setTempTags] = useState('');

  const getAccountName = (id: string) => accounts[id]?.name || 'Unknown Account';

  const startEditing = (entry: LedgerEntry) => {
    setEditingId(entry.id);
    setTempTags(entry.tags?.join(', ') || '');
  };

  const saveTags = (entryId: string) => {
    const tags = tempTags.split(',').map(t => t.trim()).filter(Boolean);
    if (onUpdateTags) {
      onUpdateTags(entryId, tags);
    }
    setEditingId(null);
  };

  return (
    <div className="w-full overflow-hidden rounded-xl border border-slate-800 bg-surface/50 backdrop-blur-sm shadow-xl">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-surface text-xs uppercase text-slate-500 font-semibold border-b border-slate-800">
            <tr>
              <th scope="col" className="px-6 py-4 tracking-wider w-32">Date</th>
              <th scope="col" className="px-6 py-4 tracking-wider">Description & Tags</th>
              <th scope="col" className="px-6 py-4 tracking-wider">Ref ID</th>
              <th scope="col" className="px-6 py-4 tracking-wider text-right w-48">Debit</th>
              <th scope="col" className="px-2 py-4 tracking-wider w-8"></th>
              <th scope="col" className="px-6 py-4 tracking-wider text-left w-48">Credit</th>
              <th scope="col" className="px-6 py-4 text-right tracking-wider w-40">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {sortedEntries.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-slate-500 italic flex flex-col items-center justify-center gap-2">
                  <div className="p-3 bg-slate-800/50 rounded-full">
                    <FileText className="w-6 h-6 text-slate-600" />
                  </div>
                  No ledger entries recorded yet.
                </td>
              </tr>
            ) : (
              sortedEntries.map((entry) => (
                <tr key={entry.id} className="hover:bg-slate-800/30 transition-colors group">
                  <td className="px-6 py-4 font-mono text-xs text-slate-400 whitespace-nowrap align-top">
                    {entry.transactionDate.toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 align-top">
                    <p className="font-medium text-slate-200">{entry.description}</p>
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-800 text-slate-400 border border-slate-700">
                        {entry.referenceType}
                      </span>
                      
                      {/* Tag Editor */}
                      {editingId === entry.id ? (
                        <div className="flex items-center gap-1 animate-in fade-in duration-200">
                          <input 
                            autoFocus
                            type="text" 
                            value={tempTags}
                            onChange={(e) => setTempTags(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && saveTags(entry.id)}
                            onBlur={() => saveTags(entry.id)}
                            className="bg-slate-900 border border-brand text-xs text-white rounded px-2 py-0.5 w-40 focus:outline-none"
                            placeholder="tag1, tag2..."
                          />
                        </div>
                      ) : (
                        <div className="flex flex-wrap items-center gap-1.5 group/tags">
                           {entry.tags?.map((tag, idx) => (
                             <span key={idx} className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-brand/10 text-brand-light border border-brand/20">
                               #{tag}
                             </span>
                           ))}
                           <button 
                             onClick={() => startEditing(entry)}
                             className="opacity-0 group-hover/tags:opacity-100 hover:bg-slate-700 p-0.5 rounded text-slate-500 hover:text-white transition-all"
                             title="Edit Tags"
                           >
                             <Plus className="w-3 h-3" />
                           </button>
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 align-top">
                     <div className="flex items-center gap-1 text-slate-500 font-mono text-xs">
                        <Hash className="w-3 h-3" />
                        <span className="group-hover:text-slate-300 transition-colors">{entry.id.substring(0,8)}...</span>
                     </div>
                  </td>
                  
                  {/* Debit Side */}
                  <td className="px-6 py-4 text-right align-top">
                    <span className="text-emerald-400 font-medium block truncate max-w-[180px] ml-auto" title={getAccountName(entry.debitAccountId)}>
                      {getAccountName(entry.debitAccountId)}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">{entry.debitAccountId.split('_')[1]}</span>
                  </td>
                  
                  {/* Flow Icon */}
                  <td className="px-2 py-4 text-center align-top">
                    <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center mt-0.5">
                       <ArrowRight className="w-3 h-3 text-slate-500" />
                    </div>
                  </td>

                  {/* Credit Side */}
                  <td className="px-6 py-4 text-left align-top">
                     <span className="text-brand-light font-medium block truncate max-w-[180px]" title={getAccountName(entry.creditAccountId)}>
                       {getAccountName(entry.creditAccountId)}
                     </span>
                     <span className="text-[10px] text-slate-500 font-mono">{entry.creditAccountId.split('_')[1]}</span>
                  </td>

                  <td className="px-6 py-4 text-right align-top">
                    <span className="font-mono font-bold text-white bg-slate-800/50 px-2 py-1 rounded whitespace-nowrap">
                       {formatCurrency(entry.amountCents, entry.currency)}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LedgerTable;