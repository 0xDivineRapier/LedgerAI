import React, { useState } from 'react';
import { FinancialInsight, LedgerEntry } from '../types';
import { analyzeFinances, chatWithFinances } from '../services/geminiService';
import { BrainCircuit, MessageSquare, Send, AlertTriangle, Info, ShieldAlert, Sparkles, Bot } from 'lucide-react';

interface FinancialInsightsProps {
  entries: LedgerEntry[];
}

const FinancialInsights: React.FC<FinancialInsightsProps> = ({ entries }) => {
  const [insights, setInsights] = useState<FinancialInsight[]>([]);
  const [isLoadingInsights, setIsLoadingInsights] = useState(false);
  
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'ai', text: string}[]>([]);
  const [isChatting, setIsChatting] = useState(false);

  const handleAnalyze = async () => {
    setIsLoadingInsights(true);
    const results = await analyzeFinances(entries);
    setInsights(results);
    setIsLoadingInsights(false);
  };

  const handleChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput) return;
    
    const userMsg = chatInput;
    setChatInput('');
    setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    
    setIsChatting(true);
    const response = await chatWithFinances(userMsg, entries);
    setChatHistory(prev => [...prev, { role: 'ai', text: response }]);
    setIsChatting(false);
  };

  const renderSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'CRITICAL': return <ShieldAlert className="text-accent-error w-5 h-5" />;
      case 'WARNING': return <AlertTriangle className="text-accent-warning w-5 h-5" />;
      default: return <Info className="text-brand-light w-5 h-5" />;
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 h-full">
      {/* Insights Panel */}
      <div className="glass-panel rounded-xl p-6 flex flex-col h-full">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-purple-500/10 rounded-lg">
                <BrainCircuit className="w-5 h-5 text-purple-400" />
             </div>
             <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Anomaly Detection</h3>
                <p className="text-xs text-slate-500">Automated ledger auditing</p>
             </div>
          </div>
          <button 
            onClick={handleAnalyze}
            disabled={isLoadingInsights || entries.length === 0}
            className="text-xs bg-brand hover:bg-brand-dark text-white font-medium px-4 py-2 rounded-lg transition-all disabled:opacity-50 flex items-center gap-2 shadow-lg shadow-brand/20"
          >
            {isLoadingInsights ? (
               <>
                 <Sparkles className="w-3 h-3 animate-spin" /> Analyzing...
               </>
            ) : (
               <>
                 <Sparkles className="w-3 h-3" /> Run Audit
               </>
            )}
          </button>
        </div>

        <div className="space-y-3 flex-1 overflow-y-auto custom-scrollbar pr-2">
          {insights.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center p-6 border-2 border-dashed border-slate-800 rounded-xl bg-surface/30">
              <BrainCircuit className="w-10 h-10 text-slate-700 mb-3" />
              <p className="text-sm text-slate-400 font-medium">No analysis generated yet.</p>
              <p className="text-xs text-slate-600 mt-1">Run the AI auditor to scan your ledger for anomalies.</p>
            </div>
          ) : (
            insights.map((insight, idx) => (
              <div key={idx} className="bg-surface p-4 rounded-lg border border-slate-800 hover:border-slate-700 transition-all group">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5">{renderSeverityIcon(insight.severity)}</div>
                  <div>
                    <h4 className="font-semibold text-slate-200 text-sm mb-1">{insight.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">{insight.content}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Chat Interface */}
      <div className="glass-panel rounded-xl flex flex-col h-full overflow-hidden border-brand/20 shadow-brand/5">
          <div className="p-4 bg-surface border-b border-slate-800 flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-400 flex items-center justify-center shadow-md">
                <Bot className="w-5 h-5 text-white" />
             </div>
             <div>
               <h3 className="text-sm font-bold text-white">FinBot Analyst</h3>
               <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-[10px] text-emerald-500 font-medium">Online</span>
               </div>
             </div>
          </div>
          
          <div className="flex-1 bg-slate-950/50 p-4 overflow-y-auto space-y-4 custom-scrollbar">
             {chatHistory.length === 0 ? (
               <div className="flex flex-col items-center justify-center h-full text-slate-600 space-y-2 opacity-60">
                  <MessageSquare className="w-8 h-8" />
                  <p className="text-sm text-center max-w-[200px]">Ask me about your revenue, expenses, or specific transactions.</p>
               </div>
             ) : (
               chatHistory.map((msg, idx) => (
                 <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${msg.role === 'user' ? 'bg-brand text-white rounded-br-none' : 'bg-surface border border-slate-800 text-slate-300 rounded-bl-none'}`}>
                       {msg.text}
                    </div>
                 </div>
               ))
             )}
             {isChatting && (
                <div className="flex justify-start">
                   <div className="bg-surface border border-slate-800 rounded-2xl rounded-bl-none px-4 py-3 flex gap-1 items-center">
                      <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce"></span>
                      <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce delay-100"></span>
                      <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce delay-200"></span>
                   </div>
                </div>
             )}
          </div>

          <div className="p-4 bg-surface border-t border-slate-800">
             <form onSubmit={handleChat} className="relative">
               <input
                 type="text"
                 value={chatInput}
                 onChange={(e) => setChatInput(e.target.value)}
                 placeholder="How much did I spend on marketing?"
                 disabled={isChatting}
                 className="w-full rounded-xl bg-slate-900 border border-slate-700 pl-4 pr-12 py-3 text-sm text-white placeholder-slate-500 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand transition-all shadow-inner"
               />
               <button 
                 type="submit"
                 disabled={isChatting || !chatInput}
                 className="absolute right-2 top-2 p-1.5 bg-brand text-white rounded-lg hover:bg-brand-dark disabled:opacity-50 disabled:bg-slate-700 transition-colors shadow-lg"
               >
                 <Send className="w-4 h-4" />
               </button>
            </form>
          </div>
      </div>
    </div>
  );
};

export default FinancialInsights;