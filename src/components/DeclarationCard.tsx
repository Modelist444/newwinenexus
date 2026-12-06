import React, { useState } from 'react';
import { PropheticDeclaration } from '../types';
import { Copy, Check, Quote, CornerDownRight } from 'lucide-react';

interface DeclarationCardProps {
  declaration: PropheticDeclaration;
}

export const DeclarationCard: React.FC<DeclarationCardProps> = ({ declaration }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const textToCopy = `"${declaration.content}" — ${declaration.year} Prophetic Declaration, New Wine School of the Spirit`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      id={`declaration-card-${declaration.id}`}
      className="liquid-glass rounded-3xl p-8 sm:p-10 flex flex-col justify-between h-full border border-white/5 relative group luxury-glow-card transition-all duration-700 bg-zinc-950/20 overflow-hidden"
    >
      {/* Cinematic subtle quote icon fading on hover */}
      <div className="absolute top-8 right-8 text-white/5 group-hover:text-[#F2B8C0]/10 transition-colors duration-700 pointer-events-none">
        <Quote className="w-16 h-16 transform rotate-180" />
      </div>

      <div className="relative z-10 text-left">
        {/* Year Badge */}
        <span className="text-[9px] font-sans tracking-[0.2em] text-[#F2B8C0] uppercase bg-[#F2B8C0]/5 px-3.5 py-1.5 rounded-full border border-[#F2B8C0]/20 block w-max mb-6">
          Prophecy · {declaration.year}
        </span>
        
        {/* Title */}
        <h3 className="font-heading font-medium text-white text-3xl sm:text-4xl leading-tight mb-6 tracking-tight group-hover:text-[#F2B8C0] transition-colors duration-500">
          {declaration.title}
        </h3>

        {/* Content Statement */}
        <div className="relative pl-6 border-l border-[#F2B8C0]/20 space-y-2 mb-10">
          <p className="text-base sm:text-lg text-white/70 font-body font-light leading-relaxed">
            "{declaration.content}"
          </p>
        </div>
      </div>

      {/* Luxury Footer with Actions */}
      <div className="relative z-10 pt-6 border-t border-white/5 flex items-center justify-between">
        <span className="text-[10px] tracking-widest font-sans uppercase text-white/40 flex items-center gap-1">
          <CornerDownRight className="w-3.5 h-3.5 text-[#F2B8C0]/70" />
          APOSTLE BABS
        </span>
        
        <button
          onClick={handleCopy}
          className="text-[10px] uppercase tracking-widest font-sans font-bold text-white/60 hover:text-black flex items-center gap-1.5 cursor-pointer bg-white/5 hover:bg-[#F2B8C0] border border-white/10 hover:border-transparent px-4 py-2.5 rounded-xl transition-all duration-300"
          id={`copy-decl-btn-${declaration.id}`}
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-green-400" />
              Copied Word
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              Copy
            </>
          )}
        </button>
      </div>
    </div>
  );
};

