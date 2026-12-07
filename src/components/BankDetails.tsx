import React, { useState } from 'react';
import { BankAccount } from '../types';
import { Copy, Check, Landmark, DollarSign, Euro, PoundSterling, Globe, Mail } from 'lucide-react';

interface BankDetailsProps {
  accounts: BankAccount[];
}

export const BankDetails: React.FC<BankDetailsProps> = ({ accounts }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, num: string) => {
    navigator.clipboard.writeText(num);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getCurrencyIcon = (curr: string) => {
    if (curr.includes('Naira')) return <span className="text-lg font-bold text-lilac-300">₦</span>;
    if (curr.includes('USD')) return <DollarSign className="w-4 h-4 text-lilac-300" />;
    if (curr.includes('EUR')) return <Euro className="w-4 h-4 text-lilac-300" />;
    if (curr.includes('GBP')) return <PoundSterling className="w-4 h-4 text-lilac-300" />;
    if (curr.includes('PayPal')) return <Globe className="w-4 h-4 text-lilac-300" />;
    if (curr.includes('Zelle')) return <Mail className="w-4 h-4 text-lilac-300" />;
    return <Landmark className="w-4 h-4 text-lilac-300" />;
  };

  return (
    <div id="bank-partners-component" className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
      {accounts.map((acc) => {
        const isCopied = copiedId === acc.id;
        return (
          <div
            key={acc.id}
            id={`bank-account-card-${acc.id}`}
            className="liquid-glass rounded-3xl p-8 sm:p-10 border border-white/5 flex flex-col justify-between hover-lift luxury-glow-card transition-all duration-700 bg-night-900/20"
          >
            <div>
              {/* Header block with Currency indicator */}
              <div className="flex items-center justify-between mb-8">
                <span className="text-[9px] font-sans tracking-[0.2em] bg-white/5 border border-white/10 text-lilac-300 px-4 py-1.5 rounded-full uppercase">
                  {acc.currency}
                </span>
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                  {getCurrencyIcon(acc.currency)}
                </div>
              </div>

              {/* Bank Meta */}
              <h4 className="text-[10px] font-sans uppercase tracking-[0.2em] text-white/40 mb-2">
                {acc.bankName}
              </h4>
              <p className="font-heading font-medium text-white text-xl sm:text-2xl mb-6 tracking-tight leading-snug">
                {acc.accountName}
              </p>
            </div>

            {/* Premium Interactive Copy Block */}
            <div className="space-y-6">
              <div className="bg-night-950/50 border border-white/5 rounded-2xl p-5 flex items-center justify-between gap-4 group/num hover:border-white/10 transition-colors">
                <div className="min-w-0 flex-1">
                  <span className="text-[9px] font-sans tracking-widest text-white/30 block mb-1 uppercase">
                    {acc.accountNumber.includes('@') ? 'PAYMENT EMAIL' : 'ACCOUNT NUMBER'}
                  </span>
                  <strong className={`font-mono text-lilac-300 block ${
                    acc.accountNumber.includes('@')
                      ? 'text-sm sm:text-base break-all tracking-normal'
                      : 'text-2xl tracking-widest'
                  }`}>
                    {acc.accountNumber}
                  </strong>
                </div>
                <button
                  onClick={() => handleCopy(acc.id, acc.accountNumber)}
                  className="w-12 h-12 shrink-0 rounded-xl bg-white/5 hover:bg-lilac-300 hover:text-plum-700 flex items-center justify-center text-white/60 transition-all cursor-pointer hover:scale-105"
                  id={`copy-bank-num-btn-${acc.id}`}
                  title="Copy Account Number"
                >
                  {isCopied ? <Check className="w-5 h-5 text-green-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Purpose detail */}
              {acc.note && (
                <p className="text-xs text-white/50 font-body font-light leading-relaxed">
                  <span className="text-lilac-300/80 font-medium font-sans uppercase tracking-widest text-[9px] mr-2">PURPOSE:</span> 
                  {acc.note}
                </p>
              )}

              {acc.reference && (
                <div className="bg-white/5 border border-white/5 rounded-xl p-4 text-xs">
                  <span className="text-white/30 font-sans uppercase tracking-widest text-[9px] block mb-1">TRANSFER REFERENCE</span>
                  <code className="text-lilac-300 font-mono font-medium tracking-wide text-xs">
                    {acc.reference}
                  </code>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

