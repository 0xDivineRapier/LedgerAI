import React, { useState, useRef } from 'react';
import { Upload, Camera, Loader2, AlertCircle, CheckCircle2, Receipt, ImagePlus, X } from 'lucide-react';
import { parseReceipt } from '../services/geminiService';
import { ReceiptData } from '../types';

const ReceiptParser: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [receiptData, setReceiptData] = useState<ReceiptData | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setReceiptData(null); 
    }
  };

  const handleParse = async () => {
    if (!selectedFile) return;

    setIsProcessing(true);
    try {
      const data = await parseReceipt(selectedFile);
      setReceiptData(data);
    } catch (e) {
      console.error(e);
      setReceiptData({ error: 'Failed to process image' });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClear = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setReceiptData(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatIDR = (amount: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
      {/* Upload Area */}
      <div className="flex flex-col gap-4 h-full">
        <div 
            className={`flex-1 flex flex-col items-center justify-center border-2 border-dashed rounded-xl transition-all cursor-pointer relative overflow-hidden group h-full min-h-[300px]
              ${previewUrl ? 'border-brand/50 bg-slate-900' : 'border-slate-700 bg-surface hover:bg-slate-800 hover:border-slate-600'}
            `}
            onClick={() => fileInputRef.current?.click()}
        >
          {previewUrl ? (
            <>
               <img src={previewUrl} alt="Receipt Preview" className="absolute inset-0 w-full h-full object-contain p-4 opacity-50 blur-[2px] group-hover:blur-0 transition-all duration-300" />
               <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-black/70 text-white px-4 py-2 rounded-lg text-sm font-medium backdrop-blur-sm">Click to change</div>
               </div>
            </>
          ) : (
            <div className="z-10 flex flex-col items-center gap-4 p-8 text-center">
               <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-300">
                  <ImagePlus className="w-8 h-8 text-brand-light" />
               </div>
               <div>
                 <p className="text-lg font-medium text-slate-200">Upload Receipt</p>
                 <p className="text-sm text-slate-500 mt-1">Drag & drop or click to browse</p>
               </div>
               <span className="text-xs px-2 py-1 rounded bg-slate-800 text-slate-500 font-mono">JPG, PNG</span>
            </div>
          )}
          
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="image/*" 
            className="hidden" 
          />
        </div>
        
        <div className="flex gap-3">
           {selectedFile && (
             <button 
               onClick={(e) => { e.stopPropagation(); handleClear(); }}
               className="px-3 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white transition-colors"
             >
               <X className="w-5 h-5" />
             </button>
           )}
           <button 
            onClick={handleParse}
            disabled={!selectedFile || isProcessing}
            className="flex-1 py-3 bg-brand hover:bg-brand-dark disabled:bg-slate-800 disabled:text-slate-500 text-white font-medium rounded-lg transition-all shadow-lg shadow-brand/20 flex items-center justify-center gap-2"
          >
            {isProcessing ? (
               <>
                 <Loader2 className="w-4 h-4 animate-spin" />
                 AI Processing...
               </>
            ) : (
               <>
                 <Receipt className="w-4 h-4" />
                 Extract Data
               </>
            )}
          </button>
        </div>
      </div>

      {/* Result Card */}
      <div className="glass-panel rounded-xl p-0 relative overflow-hidden flex flex-col h-full shadow-xl">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand via-purple-500 to-emerald-500"></div>
        
        {!receiptData ? (
           <div className="flex-1 flex flex-col items-center justify-center text-slate-600 p-8 text-center opacity-60">
              <Receipt className="w-16 h-16 mb-4 stroke-1" />
              <h4 className="text-lg font-medium text-slate-400">Waiting for Receipt</h4>
              <p className="text-sm mt-2 max-w-[200px]">Upload an image to extract merchant details, items, and tax info.</p>
           </div>
        ) : receiptData.error ? (
           <div className="flex-1 flex flex-col items-center justify-center text-accent-error gap-4 p-8">
              <div className="p-4 bg-red-500/10 rounded-full">
                <AlertCircle className="w-10 h-10" />
              </div>
              <div className="text-center">
                <h4 className="font-bold text-lg text-white mb-1">Extraction Failed</h4>
                <p className="text-sm text-slate-400">{receiptData.error === "RETAKE_IMAGE" ? "The image was too blurry to read." : "Could not interpret receipt data."}</p>
              </div>
              <button onClick={handleClear} className="px-4 py-2 bg-slate-800 rounded-lg text-sm text-white hover:bg-slate-700">Try Again</button>
           </div>
        ) : (
           <div className="flex flex-col h-full bg-white text-slate-900 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Receipt Header (Ticket Style) */}
              <div className="bg-slate-100 p-6 border-b border-dashed border-slate-300">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 tracking-tight uppercase">{receiptData.merchant_name || "Unknown Merchant"}</h3>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-600 uppercase tracking-wide">
                          {receiptData.category || "General"}
                        </span>
                        <span className="text-xs text-slate-500 font-mono">{receiptData.transaction_date}</span>
                      </div>
                    </div>
                    <div className="bg-emerald-100 p-2 rounded-full">
                      <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                    </div>
                  </div>
              </div>

              {/* Receipt Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-3 bg-white receipt-pattern">
                 <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Line Items</p>
                 {receiptData.items && receiptData.items.length > 0 ? (
                    receiptData.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm group hover:bg-slate-50 p-1 rounded transition-colors">
                         <span className="text-slate-700 font-medium">{item.name}</span>
                         <span className="font-mono text-slate-900">{formatIDR(item.price)}</span>
                      </div>
                    ))
                 ) : (
                   <div className="text-center py-4 border border-dashed border-slate-200 rounded-lg">
                      <p className="text-xs text-slate-400 italic">No line items detected</p>
                   </div>
                 )}
              </div>

              {/* Receipt Footer */}
              <div className="p-6 bg-slate-50 border-t border-slate-200">
                 <div className="space-y-2 mb-4">
                   {receiptData.tax_amount ? (
                     <div className="flex justify-between text-xs text-slate-500">
                       <span>Tax (VAT)</span>
                       <span className="font-mono">{formatIDR(receiptData.tax_amount)}</span>
                     </div>
                   ) : null}
                 </div>
                 <div className="flex justify-between items-end pt-4 border-t border-slate-200">
                    <span className="text-sm font-bold text-slate-500 uppercase">Total Paid</span>
                    <span className="text-2xl font-black text-slate-900 font-mono tracking-tighter">{formatIDR(receiptData.total_amount || 0)}</span>
                 </div>
              </div>
           </div>
        )}
      </div>
    </div>
  );
};

export default ReceiptParser;