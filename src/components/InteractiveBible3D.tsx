import React, { useState, useEffect, useRef } from 'react';
import { motion, useSpring, useMotionValue } from 'motion/react';
import { Sparkles, BookOpen } from 'lucide-react';

export const InteractiveBible3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Smooth springs for rotation coordinates to prevent jittery movement
  const rotateX = useSpring(0, { stiffness: 60, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 60, damping: 20 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      // Calculate cursor position relative to the center of the component
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;

      // Limit the max rotation angles (e.g., -25 to +25 degrees)
      const limitY = Math.min(Math.max((dx / window.innerWidth) * 45, -35), 35);
      const limitX = Math.min(Math.max((-dy / window.innerHeight) * 45, -35), 35);

      rotateX.set(limitX);
      rotateY.set(limitY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [rotateX, rotateY]);

  // Reset to neutral angle on mouse leave or mouse down
  const handleReset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full max-w-sm aspect-square flex flex-col items-center justify-center cursor-grab active:cursor-grabbing"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        handleReset();
      }}
      id="3d-interactive-anchor"
    >
      {/* Interactive Ambient Aura */}
      <div className={`absolute w-72 h-72 rounded-full bg-[#F2B8C0]/5 filter blur-[60px] transition-all duration-1000 pointer-events-none ${
        isHovered ? 'scale-125 opacity-100 bg-[#F2B8C0]/10' : 'scale-100 opacity-60'
      }`} />

      {/* 3D Perspective Box */}
      <div 
        className="w-48 h-64 relative"
        style={{ perspective: '1200px' }}
      >
        <motion.div
          className="w-full h-full relative"
          style={{
            transformStyle: 'preserve-3d',
            rotateX,
            rotateY,
          }}
        >
          {/* FRONT COVER (facing viewer at Z = 15px) */}
          <div 
            className="absolute inset-0 rounded-r-2xl border border-[#F2B8C0]/20 bg-gradient-to-br from-[#121212] via-[#0c0c0c] to-[#050505] shadow-[0_25px_50px_rgba(0,0,0,0.8)] p-6 flex flex-col justify-between"
            style={{
              transform: 'translateZ(15px)',
              backfaceVisibility: 'hidden',
              boxShadow: 'inset 0 0 20px rgba(242, 184, 192, 0.05)',
            }}
          >
            {/* Elegant Double Border (Classical Style) */}
            <div className="absolute inset-2 border border-[#F2B8C0]/10 rounded-xl pointer-events-none" />
            <div className="absolute inset-3 border border-[#F2B8C0]/5 rounded-lg pointer-events-none" />

            {/* Top Logo Badge */}
            <div className="flex justify-between items-center relative z-10">
              <span className="text-[7px] tracking-[0.3em] font-sans text-[#F2B8C0] uppercase font-bold">
                SPIRIT AGENCY
              </span>
              <Sparkles className="w-4 h-4 text-[#F2B8C0]/40 animate-pulse" />
            </div>

            {/* Central Holy Cross Embossing (Gold Foil) */}
            <div className="flex-1 flex flex-col justify-center items-center relative z-10 py-6">
              <svg 
                viewBox="0 0 100 140" 
                className="w-16 h-24 filter drop-shadow-[0_4px_10px_rgba(242, 184, 192,0.2)]"
              >
                {/* Golden Embossed Cross Pattern */}
                <path 
                  d="M 45,10 L 55,10 L 55,45 L 90,45 L 90,55 L 55,55 L 55,130 L 45,130 L 45,55 L 10,55 L 10,45 L 45,45 Z" 
                  fill="url(#gold-shimmer-grad)"
                  stroke="#F2B8C0"
                  strokeWidth="1.5"
                />
                {/* Inner Cross Inlay */}
                <path 
                  d="M 48,15 L 52,15 L 52,48 L 85,48 L 85,52 L 52,52 L 52,125 L 48,125 L 48,52 L 15,52 L 15,48 L 48,48 Z" 
                  fill="none"
                  stroke="rgba(0,0,0,0.5)"
                  strokeWidth="1"
                />
                <defs>
                  <linearGradient id="gold-shimmer-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F2B8C0" />
                    <stop offset="30%" stopColor="#FFF2CC" />
                    <stop offset="70%" stopColor="#F2B8C0" />
                    <stop offset="100%" stopColor="#aa833e" />
                  </linearGradient>
                </defs>
              </svg>
              <h4 className="font-heading font-medium text-[#F2B8C0] uppercase tracking-[0.2em] text-sm mt-3">
                SOTS
              </h4>
            </div>

            {/* Title / Description */}
            <div className="text-center relative z-10 space-y-1">
              <p className="font-heading italic text-white/90 text-sm tracking-widest">Holy Scripture</p>
              <p className="text-[7px] font-mono tracking-widest text-white/40 uppercase">Wine Mandate Blueprint</p>
            </div>
          </div>

          {/* BACK COVER (facing away from viewer at Z = -15px) */}
          <div 
            className="absolute inset-0 rounded-l-2xl border border-[#F2B8C0]/10 bg-[#080808]"
            style={{
              transform: 'translateZ(-15px) rotateY(180deg)',
              backfaceVisibility: 'hidden',
            }}
          >
            <div className="absolute inset-2 border border-white/5 rounded-xl" />
          </div>

          {/* SPINAL SPINE (Z connecting left edge of front and back) */}
          <div 
            className="absolute bg-gradient-to-r from-[#0a0a0a] via-[#1c1c1c] to-[#050505] border-y border-l border-[#F2B8C0]/15"
            style={{
              width: '30px',
              height: '100%',
              top: 0,
              left: '-15px',
              transform: 'rotateY(-90deg)',
              borderRadius: '3px 0 0 3px',
              boxShadow: 'inset 5px 0 10px rgba(0,0,0,0.8)',
            }}
          >
            {/* Spinal Horizontal Gold Bands */}
            <div className="h-full flex flex-col justify-around py-6 px-1">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-[2px] bg-gradient-to-r from-[#F2B8C0]/50 to-transparent w-full" />
              ))}
            </div>
          </div>

          {/* RIGHT PAGES BLOCK (gilded leaf edge connecting right edge at Z coords) */}
          <div 
            className="absolute bg-gradient-to-r from-[#e6ce9e] via-[#c2ab7c] to-[#F2B8C0]"
            style={{
              width: '30px',
              height: '97%',
              top: '1.5%',
              right: '-15px',
              transform: 'rotateY(90deg)',
              boxShadow: 'inset 0 0 10px rgba(0,0,0,0.3)',
            }}
          >
            {/* Page texture layers */}
            <div className="w-full h-full opacity-60 flex flex-col justify-between py-1">
              {[...Array(60)].map((_, i) => (
                <div key={i} className="h-[1px] bg-[#0D0A22]/10 w-full" />
              ))}
            </div>
          </div>

          {/* TOP PAGES BLOCK (gilded leaf edge connecting top edge at Z coords) */}
          <div 
            className="absolute bg-gradient-to-b from-[#e6ce9e] via-[#c2ab7c] to-[#F2B8C0]"
            style={{
              width: '97%',
              height: '30px',
              left: '1.5%',
              top: '-15px',
              transform: 'rotateX(90deg)',
              boxShadow: 'inset 0 0 10px rgba(0,0,0,0.3)',
            }}
          >
            {/* Page lines */}
            <div className="w-full h-full opacity-60 flex justify-between px-1">
              {[...Array(40)].map((_, i) => (
                <div key={i} className="w-[1px] bg-[#0D0A22]/10 h-full" />
              ))}
            </div>
          </div>

          {/* BOTTOM PAGES BLOCK (gilded leaf edge connecting bottom edge at Z coords) */}
          <div 
            className="absolute bg-gradient-to-t from-[#e6ce9e] via-[#c2ab7c] to-[#F2B8C0]"
            style={{
              width: '97%',
              height: '30px',
              left: '1.5%',
              bottom: '-15px',
              transform: 'rotateX(-90deg)',
              boxShadow: 'inset 0 0 10px rgba(0,0,0,0.3)',
            }}
          >
            {/* Page lines */}
            <div className="w-full h-full opacity-60 flex justify-between px-1">
              {[...Array(40)].map((_, i) => (
                <div key={i} className="w-[1px] bg-[#0D0A22]/10 h-full" />
              ))}
            </div>
          </div>

        </motion.div>
      </div>

      {/* Floating Instructions Tooltip below the interactive item */}
      <div className="mt-8 flex items-center gap-2 text-[9px] font-sans tracking-[0.25em] text-white/30 uppercase">
        <BookOpen className="w-3.5 h-3.5 text-[#F2B8C0]/60" />
        <span>Gently slide cursor over scripture</span>
      </div>
    </div>
  );
};
