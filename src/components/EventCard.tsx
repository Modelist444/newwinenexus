import React, { useState } from 'react';
import { ChurchEvent } from '../types';
import { Flame, Moon, Waves, HeartPulse, Crown, ShieldAlert, Calendar, MapPin, ArrowUpRight, Lock, Copy, Check } from 'lucide-react';

interface EventCardProps {
  event: ChurchEvent;
}

export const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const [copied, setCopied] = useState(false);

  const getIcon = (iconName: string) => {
    const iconProps = { className: "w-5 h-5 text-lilac-300" };
    switch (iconName) {
      case 'Flame':
        return <Flame {...iconProps} />;
      case 'Moon':
        return <Moon {...iconProps} />;
      case 'Waves':
        return <Waves {...iconProps} />;
      case 'HeartPulse':
        return <HeartPulse {...iconProps} />;
      case 'Crown':
        return <Crown {...iconProps} />;
      default:
        return <ShieldAlert {...iconProps} />;
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      id={`event-card-${event.id}`}
      className="liquid-glass rounded-3xl p-8 sm:p-10 flex flex-col justify-between h-full hover-lift border border-white/5 group luxury-glow-card bg-night-900/30 transition-all duration-700"
    >
      <div>
        {/* Card Header Info */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center transition-transform duration-500 group-hover:rotate-12">
            {getIcon(event.icon)}
          </div>
          
          <span className="text-[9px] font-sans uppercase tracking-[0.2em] bg-lilac-300/10 text-lilac-300 px-3.5 py-1.5 rounded-full border border-lilac-300/20">
            {event.type}
          </span>
        </div>

        {/* Title & Description with beautiful styling */}
        <h3 className="font-heading font-medium text-white text-3xl sm:text-4xl leading-tight mb-4 tracking-tight group-hover:text-lilac-300 transition-colors duration-500">
          {event.title}
        </h3>
        
        <p className="text-sm text-white/50 font-body font-light leading-relaxed mb-8">
          {event.description}
        </p>
      </div>

      {/* Date-time and Location specs */}
      <div className="space-y-4 pt-6 border-t border-white/5 text-left">
        <div className="flex items-start gap-4 text-xs">
          <Calendar className="w-4 h-4 text-lilac-300/70 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-white/95 font-sans uppercase tracking-wider text-[10px]">{event.frequency}</p>
            <p className="text-white/40 font-body font-light mt-0.5">{event.timing}</p>
          </div>
        </div>

        <div className="flex items-start gap-4 text-xs">
          <MapPin className="w-4 h-4 text-lilac-300/70 shrink-0 mt-0.5" />
          <div>
            <p className="text-white/80 font-body font-light leading-relaxed">{event.venue}</p>
          </div>
        </div>

        {/* Online Zoom widget */}
        {event.id === 'midnight-watch' && event.link && (
          <div className="mt-8 p-5 rounded-2xl bg-night-950/40 border border-white/5 space-y-4">
            <div className="flex items-center justify-between text-[10px] tracking-wider font-sans text-white/40">
              <span className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-lilac-300" />
                PASSCODE: <strong className="text-white font-mono font-medium">{event.passcode}</strong>
              </span>
              <button
                onClick={() => copyToClipboard('4493997238')}
                className="flex items-center gap-1 hover:text-lilac-300 transition-colors cursor-pointer"
                id="copy-zoom-id-btn"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                ID: 449 399 7238
              </button>
            </div>
            
            <a
              href={event.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-white hover:bg-lilac-300 text-black text-xs uppercase tracking-widest font-sans font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer hover:scale-[1.02]"
              id="join-zoom-btn"
            >
              Enter Watch Portal
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

