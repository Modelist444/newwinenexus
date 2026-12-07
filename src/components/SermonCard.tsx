import React from 'react';
import { Sermon } from '../types';
import { Play, ArrowUpRight } from 'lucide-react';

interface SermonCardProps {
  sermon: Sermon;
  onPlay: (sermon: Sermon) => void;
}

export const SermonCard: React.FC<SermonCardProps> = ({ sermon, onPlay }) => {
  return (
    <div
      id={`sermon-card-${sermon.id}`}
      className="liquid-glass rounded-3xl overflow-hidden flex flex-col h-full hover-lift border border-white/5 group luxury-glow-card transition-all duration-700 bg-zinc-950/20"
    >
      {/* Cinematic Cover Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-900">
        <img
          src={sermon.thumbnailUrl}
          alt={sermon.title}
          width={320}
          height={180}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 filter brightness-90 group-hover:brightness-100"
        />
        
        {/* Subtle Luxury Gradient Mesh */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0A22] via-transparent to-transparent opacity-80" />
        <div className="absolute inset-0 bg-[#0D0A22]/10 mix-blend-overlay" />

        {/* Play Action Hub */}
        <button
          onClick={() => onPlay(sermon)}
          className="absolute inset-0 flex items-center justify-center cursor-pointer group/btn"
          aria-label={`Play ${sermon.title}`}
          id={`play-btn-${sermon.id}`}
        >
          <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center shadow-2xl transition-all duration-500 group-hover/btn:scale-110 group-hover/btn:bg-white group-hover/btn:text-black group-hover/btn:border-transparent">
            <Play className="w-5 h-5 fill-current ml-0.5 transition-transform duration-300" />
          </div>
        </button>

        <span className="absolute top-4 right-4 text-[9px] tracking-widest font-mono bg-[#0D0A22]/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/5 text-[#F2B8C0]">
          ARCHIVE
        </span>
      </div>

      {/* Content Space */}
      <div className="p-8 flex-1 flex flex-col justify-between text-left">
        <div>
          {/* Metadata Block */}
          <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest font-sans text-white/40 mb-4">
            <span>{sermon.date}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#F2B8C0]/40" />
            <span className="text-[#F2B8C0] font-medium tracking-widest">Apostolic Archive</span>
          </div>

          {/* Title */}
          <h3 className="font-heading font-medium text-white text-2xl sm:text-3xl tracking-tight leading-tight group-hover:text-[#F2B8C0] transition-colors duration-500 mb-4">
            {sermon.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-white/60 font-body font-light line-clamp-3 mb-6 leading-relaxed">
            {sermon.description}
          </p>
        </div>

        {/* Footer info & Play link */}
        <div className="pt-6 border-t border-white/5 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-widest font-sans text-white/30 block mb-0.5">PREACHER</span>
            <span className="text-xs font-semibold text-white/70 font-sans">{sermon.preacher}</span>
          </div>

          <button
            onClick={() => onPlay(sermon)}
            className="flex items-center gap-1.5 text-xs uppercase tracking-widest font-sans text-white/50 group-hover:text-[#F2B8C0] transition-all cursor-pointer font-bold"
            id={`watch-link-${sermon.id}`}
          >
            Stream Now
            <ArrowUpRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </button>
        </div>
      </div>
    </div>
  );
};

