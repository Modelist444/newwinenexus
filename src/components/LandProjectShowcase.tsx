import React from 'react';
import { 
  MapPin, 
  Building, 
  Heart, 
} from 'lucide-react';
import { BANK_ACCOUNTS } from '../data/churchData';

interface LandProjectProps {
  onGive: () => void;
}

export const LandProjectShowcase: React.FC<LandProjectProps> = ({ onGive }) => {
  const tajBank = BANK_ACCOUNTS[0]; // TAJBank details

  const milestones = [
    { title: 'Site Selection & Acquisition', desc: '6 Plots opposite new Government House Complex, Rayfield, Jos acquired for 15M Naira.', status: 'Completed', percent: 100 },
    { title: 'Perimeter Fencing & Land Surveying', desc: 'Securing boundaries, legal title deeds under ARTOFINSERVE LTD, and topography mapping.', status: 'Completed', percent: 100 },
    { title: 'Architectural Blueprint & Approvals', desc: 'Designing the multi-purpose apostolic sanctuary, prayer gardens, and media suites.', status: 'Completed', percent: 100 },
    { title: 'Groundbreaking & Sanctuary Foundation', desc: 'Laying the altar foundation for the 3,000-seater prophetic equipping center.', status: 'Completed', percent: 100 },
  ];

  return (
    <div className="bg-[#0A0A0A] text-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.2em]">
            <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Kingdom Infrastructure</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif text-white uppercase tracking-tight">
            Rayfield Land Project
          </h2>
          <p className="text-xs sm:text-sm text-white/60 font-sans max-w-lg mx-auto leading-relaxed">
            Establishing a permanent prophetic altar and apostolic headquarters opposite the new Government House Complex, Rayfield, Jos.
          </p>
        </div>

        {/* Hero Architectural Render & Overview */}
        <div className="bg-[#0F0F0F] border border-white/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          
          <div className="lg:col-span-7 relative aspect-video lg:aspect-auto">
            <img
              src="/nexuspic1.jpeg"
              alt="Rayfield Land Site - Opposite New Government House Complex, Jos"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent lg:hidden"></div>
            <span className="absolute top-4 left-4 px-3 py-1 bg-[#0A0A0A] border border-white/20 text-[#D4AF37] text-[10px] font-bold font-mono uppercase tracking-widest">
              Rayfield Land Site · Jos, Plateau State
            </span>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-[0.2em] font-mono">
                Site Overview
              </span>
              <h3 className="text-2xl font-serif text-white">
                Opposite New Government House Complex, Rayfield
              </h3>

              <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
                Positioned strategically in the administrative heart of Plateau State, this 6-plot landed property was acquired for <strong className="text-[#D4AF37]">15 Million Naira</strong> as a covenant house of prayer for all nations.
              </p>

              <div className="space-y-2 pt-2 text-xs font-mono">
                <div className="flex justify-between p-2.5 bg-[#0A0A0A] border border-white/10">
                  <span className="text-white/40 uppercase">Total Size:</span>
                  <span className="text-[#D4AF37] font-bold">6 Standard Plots</span>
                </div>
                <div className="flex justify-between p-2.5 bg-[#0A0A0A] border border-white/10">
                  <span className="text-white/40 uppercase">Acquisition Cost:</span>
                  <span className="text-emerald-400 font-bold">15,000,000 NGN</span>
                </div>
                <div className="flex justify-between p-2.5 bg-[#0A0A0A] border border-white/10">
                  <span className="text-white/40 uppercase">Legal Title Entity:</span>
                  <span className="text-white">ARTOFINSERVE LTD</span>
                </div>
              </div>
            </div>

            <button
              onClick={onGive}
              className="w-full py-3.5 px-6 bg-[#D4AF37] text-black font-bold text-xs uppercase tracking-[0.2em] hover:bg-white transition flex items-center justify-center gap-2"
            >
              <Heart className="w-4 h-4 fill-black" />
              <span>Partner With Land Seed</span>
            </button>
          </div>

        </div>

        {/* Milestones & Progress */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold font-serif text-white">
            Project Development Milestones
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {milestones.map((m, idx) => (
              <div key={idx} className="bg-[#0F0F0F] border border-white/10 p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 bg-white/5 border border-[#D4AF37]/40 text-[#D4AF37] flex items-center justify-center text-xs font-bold font-mono">
                      {idx + 1}
                    </span>
                    <h4 className="text-base font-bold text-white font-serif">{m.title}</h4>
                  </div>
                  <span className={`px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    m.status === 'Completed' 
                      ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800'
                      : m.status === 'In Progress'
                      ? 'bg-amber-950/80 text-amber-300 border border-amber-800'
                      : 'bg-white/5 text-white/40 border border-white/10'
                  }`}>
                    {m.status}
                  </span>
                </div>

                <p className="text-xs text-white/60 leading-relaxed font-sans">{m.desc}</p>

                {/* Progress bar */}
                <div className="space-y-1 pt-1">
                  <div className="flex justify-between text-[10px] text-white/40 font-mono">
                    <span>Progress</span>
                    <span>{m.percent}%</span>
                  </div>
                  <div className="w-full h-2 bg-[#0A0A0A] border border-white/10">
                    <div 
                      className="h-full bg-[#D4AF37] transition-all duration-500" 
                      style={{ width: `${m.percent}%` }}
                    ></div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Dedicated Bank Transfer Account for Land Project */}
        <div className="bg-[#0F0F0F] border border-[#D4AF37]/40 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-3 border-b border-white/10 pb-3">
            <Building className="w-6 h-6 text-[#D4AF37]" />
            <div>
              <h4 className="text-lg font-bold text-white font-serif">Dedicated Land Property Bank Account</h4>
              <p className="text-xs text-white/50 font-sans">Direct Naira Transfer via TAJBank</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
            <div className="bg-[#0A0A0A] p-4 border border-white/10 space-y-1">
              <div className="text-white/40 text-[10px] uppercase">Bank Name</div>
              <div className="text-base font-bold text-white font-serif">{tajBank.bankName}</div>
            </div>

            <div className="bg-[#0A0A0A] p-4 border border-white/10 space-y-1">
              <div className="text-white/40 text-[10px] uppercase">Account Number</div>
              <div className="text-xl font-bold text-[#D4AF37]">{tajBank.accountNumber}</div>
            </div>

            <div className="bg-[#0A0A0A] p-4 border border-white/10 space-y-1">
              <div className="text-white/40 text-[10px] uppercase">Account Name</div>
              <div className="text-sm font-bold text-white">{tajBank.accountName}</div>
            </div>
          </div>

          <div className="text-xs text-[#D4AF37] bg-white/5 p-3 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <span>Transfer Memo Reference required: <strong>#land property</strong></span>
            <button 
              onClick={onGive}
              className="px-3 py-1.5 bg-[#D4AF37] text-black font-bold text-[11px] uppercase tracking-wider hover:bg-white transition w-full sm:w-auto text-center"
            >
              Give Online Now
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
