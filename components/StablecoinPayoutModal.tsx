
import React, { useState, useEffect } from 'react';
import { User, BlockchainNetwork, CurrencyCode } from '../types';
import { formatCurrency, parseCurrency } from '../utils/currency';
import { X, Globe, Zap, ArrowRight, Loader2, Wallet, Hexagon, Layers, Clock } from 'lucide-react';

interface StablecoinPayoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  freelancers: User[];
  onExecute: (freelancerId: string, amountCents: bigint, network: BlockchainNetwork) => Promise<void>;
  treasuryBalance: bigint;
}

const StablecoinPayoutModal: React.FC<StablecoinPayoutModalProps> = ({ 
  isOpen, onClose, freelancers, onExecute, treasuryBalance 
}) => {
  const [selectedUser, setSelectedUser] = useState<string>('');
  const [amountStr, setAmountStr] = useState('');
  const [network, setNetwork] = useState<BlockchainNetwork>(BlockchainNetwork.POLYGON);
  const [isProcessing, setIsProcessing] = useState(false);
  const [gasFee, setGasFee] = useState<string>('0.01');
  const [estimatedTime, setEstimatedTime] = useState<string>('~2 mins');

  // Simulate Gas Fee calculation based on Network
  useEffect(() => {
    switch(network) {
      case BlockchainNetwork.ETHEREUM:
        setGasFee('$4.50');
        setEstimatedTime('~12 mins');
        break;
      case BlockchainNetwork.POLYGON:
        setGasFee('$0.01');
        setEstimatedTime('~2 mins');
        break;
      case BlockchainNetwork.SOLANA:
        setGasFee('$0.00025');
        setEstimatedTime('~400ms');
        break;
    }
  }, [network]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser || !amountStr) return;
    
    setIsProcessing(true);
    // Parse amount to cents (USDC uses 6 decimals usually, but we stick to generic 2 decimals 'cents' logic for this system consistency)
    const amountCents = parseCurrency(amountStr);
    
    await onExecute(selectedUser, amountCents, network);
    setIsProcessing(false);
    onClose();
  };

  const recipient = freelancers.find(u => u.id === selectedUser);

  const getNetworkIcon = (net: BlockchainNetwork) => {
     switch(net) {
         case BlockchainNetwork.ETHEREUM: return <Hexagon className="w-5 h-5" />;
         case BlockchainNetwork.POLYGON: return <Layers className="w-5 h-5" />;
         case BlockchainNetwork.SOLANA: return <Zap className="w-5 h-5" />;
     }
  };

  const getNetworkColor = (net: BlockchainNetwork) => {
    switch(net) {
        case BlockchainNetwork.ETHEREUM: return 'text-slate-200';
        case BlockchainNetwork.POLYGON: return 'text-purple-400';
        case BlockchainNetwork.SOLANA: return 'text-emerald-400';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden relative flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900 shrink-0">
           <div>
              <h3 className="text-xl font-bold text-white">Cross-Border Payout</h3>
              <div className="flex items-center gap-1.5 mt-1">
                 <Globe className="w-3 h-3 text-brand" />
                 <span className="text-xs text-slate-400">Stablecoin Settlement</span>
              </div>
           </div>
           <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
              <X className="w-5 h-5" />
           </button>
        </div>

        {/* Treasury Status */}
        <div className="px-6 py-3 bg-slate-800/50 flex justify-between items-center text-xs shrink-0">
           <span className="text-slate-400">Treasury Balance:</span>
           <span className="font-mono text-emerald-400 font-medium">{formatCurrency(treasuryBalance, CurrencyCode.USDC)}</span>
        </div>

        <div className="overflow-y-auto custom-scrollbar">
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
            
            {/* Recipient Select */}
            <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Recipient</label>
                <select 
                    value={selectedUser} 
                    onChange={(e) => setSelectedUser(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-brand focus:ring-1 focus:ring-brand focus:outline-none appearance-none"
                >
                    <option value="">Select Freelancer</option>
                    {freelancers.map(f => (
                    <option key={f.id} value={f.id}>{f.fullName} ({f.walletAddress ? 'Wallet Connected' : 'No Wallet'})</option>
                    ))}
                </select>
                {recipient?.walletAddress && (
                    <div className="flex items-center gap-2 px-3 py-2 bg-slate-800 rounded-lg border border-slate-700 animate-in fade-in slide-in-from-top-1">
                        <Wallet className="w-3 h-3 text-slate-500" />
                        <span className="text-xs font-mono text-slate-400 truncate">{recipient.walletAddress}</span>
                    </div>
                )}
            </div>

            {/* Amount */}
            <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Amount</label>
                <div className="relative">
                    <input 
                    type="text" 
                    value={amountStr}
                    onChange={(e) => setAmountStr(e.target.value)}
                    placeholder="0.00"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-4 pr-12 py-3 text-white font-mono placeholder-slate-600 focus:border-brand focus:ring-1 focus:ring-brand focus:outline-none"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-400">USDC</div>
                </div>
            </div>

            {/* Network Selection */}
            <div className="space-y-3">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Select Network</label>
                <div className="grid grid-cols-3 gap-3">
                    {[BlockchainNetwork.ETHEREUM, BlockchainNetwork.POLYGON, BlockchainNetwork.SOLANA].map((net) => (
                        <button
                            key={net}
                            type="button"
                            onClick={() => setNetwork(net)}
                            className={`relative flex flex-col items-center justify-center gap-2 p-3 rounded-xl border transition-all ${
                                network === net 
                                ? 'bg-brand/10 border-brand text-white shadow-[0_0_15px_rgba(99,102,241,0.15)]' 
                                : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:bg-slate-900'
                            }`}
                        >
                            <div className={`p-2 rounded-full transition-colors ${network === net ? 'bg-brand text-white' : 'bg-slate-800 text-slate-500'}`}>
                                {getNetworkIcon(net)}
                            </div>
                            <div className="text-xs font-bold capitalize">{net.toLowerCase()}</div>
                            {network === net && (
                                <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse shadow-lg shadow-emerald-400/50"></div>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Network Stats */}
            <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-slate-800/30 rounded-lg border border-slate-800 flex items-center gap-3">
                    <div className="p-2 bg-amber-500/10 rounded-lg text-amber-500">
                        <Zap className="w-4 h-4" />
                    </div>
                    <div>
                        <span className="text-[10px] text-slate-500 block uppercase tracking-wider">Gas Fee</span>
                        <div className="text-sm font-mono font-medium text-white">{gasFee}</div>
                    </div>
                </div>
                <div className="p-3 bg-slate-800/30 rounded-lg border border-slate-800 flex items-center gap-3">
                     <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
                        <Clock className="w-4 h-4" />
                    </div>
                    <div>
                        <span className="text-[10px] text-slate-500 block uppercase tracking-wider">Arrival</span>
                        <div className="text-sm font-mono font-medium text-white">{estimatedTime}</div>
                    </div>
                </div>
            </div>

            <button 
                type="submit"
                disabled={isProcessing || !selectedUser || !amountStr}
                className="w-full py-4 bg-gradient-to-r from-brand to-brand-dark hover:from-brand-light hover:to-brand text-white font-bold rounded-xl shadow-lg shadow-brand/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group mt-2"
            >
                {isProcessing ? (
                <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                <>
                    Confirm Payout <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
                )}
            </button>
            </form>
        </div>
      </div>
    </div>
  );
};

export default StablecoinPayoutModal;
