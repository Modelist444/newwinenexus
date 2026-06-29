import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, CheckCircle, Landmark, TreePine, Radio, Compass, ShieldAlert, Users, Award, Hammer, Sparkles, Navigation } from 'lucide-react';

interface PlotInfo {
  id: string;
  number: string;
  title: string;
  purpose: string;
  status: 'Acquired' | 'In Progress' | 'Planned';
  size: string;
  highlights: string[];
  icon: React.ReactNode;
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    }
  }
};

const plotVariants = {
  hidden: { 
    opacity: 0, 
    y: 35 
  },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 90,
      damping: 14
    }
  }
};

export const LandMap: React.FC = () => {
  const [hoveredPlot, setHoveredPlot] = useState<string | null>(null);
  const [selectedPlot, setSelectedPlot] = useState<string | null>('plot-1');

  const plots: PlotInfo[] = [
    {
      id: 'plot-1',
      number: '01',
      title: 'SOTS Sanctuary Site',
      purpose: 'The central auditorium and equipping sanctuary for primary school services, conferences, and apostolic summits.',
      status: 'Acquired',
      size: '1,200 SQM (Main Plot)',
      highlights: ['1,500 capacity auditorium', 'Apostolic portal altar', 'High-fidelity acoustic engineering'],
      icon: <Hammer className="w-5 h-5 text-[#DFB15B]" />
    },
    {
      id: 'plot-2',
      number: '02',
      title: 'Apostolic HQ & Admin',
      purpose: 'Administrative nerve center of SOTS, housing offices, consultation suites, and the theological archives database.',
      status: 'Acquired',
      size: '900 SQM (HQ Plot)',
      highlights: ['Apostle Babs Adewunmi Office', 'Intercessory prayer hub room', 'Landed property archive vaults'],
      icon: <Landmark className="w-5 h-5 text-[#DFB15B]" />
    },
    {
      id: 'plot-3',
      number: '03',
      title: 'Prayer & Meditation Garden',
      purpose: 'An open-air, beautifully landscaped sanctuary designated for continuous intercessory watches, prayers, and silent retreats.',
      status: 'Acquired',
      size: '1,000 SQM',
      highlights: ['Volumetric mist fountains', '24/7 silent prayer spots', 'Native cedar landscaping'],
      icon: <TreePine className="w-5 h-5 text-[#DFB15B]" />
    },
    {
      id: 'plot-4',
      number: '04',
      title: 'Digital Media & Broadcasting Hub',
      purpose: 'Ultra-modern broadcasting and production facility for real-time video streaming, podcast releases, and digital courses.',
      status: 'Acquired',
      size: '950 SQM',
      highlights: ['Waystream live control deck', 'High-res recording chambers', 'Apostolic publication wing'],
      icon: <Radio className="w-5 h-5 text-[#DFB15B]" />
    },
    {
      id: 'plot-5',
      number: '05',
      title: 'Hospitality & Fellowship Suites',
      purpose: 'Suites and lounge for visiting international ministers, regional delegates, and SOTS summit guest ministers.',
      status: 'Acquired',
      size: '1,100 SQM',
      highlights: ['Executive clergy suites', 'Apostolic fellowship deck', 'Lounge & reception courtyard'],
      icon: <Users className="w-5 h-5 text-[#DFB15B]" />
    },
    {
      id: 'plot-6',
      number: '06',
      title: 'Recreational & Parking Coordinates',
      purpose: 'Secured logistics arena, parking lots, and utility infrastructure supporting large-scale convocations and summits.',
      status: 'Acquired',
      size: '1,300 SQM',
      highlights: ['Secure car park structure', 'Emergency response units', 'Central green power generator grid'],
      icon: <Compass className="w-5 h-5 text-[#DFB15B]" />
    }
  ];

  const activePlotId = hoveredPlot || selectedPlot;
  const activePlot = plots.find(p => p.id === activePlotId) || plots[0];

  // Isometric configurations for 3x2 grid of plots
  // columns (c): 0, 1, 2
  // rows (r): 0, 1
  const cx = 350; // Center X of isometric projection
  const cy = 110; // Center Y of isometric projection
  const thickness = 22; // 3D Extrusion thickness

  const plotPositions = [
    { id: 'plot-1', r: 0, c: 0 },
    { id: 'plot-2', r: 0, c: 1 },
    { id: 'plot-3', r: 0, c: 2 },
    { id: 'plot-4', r: 1, c: 0 },
    { id: 'plot-5', r: 1, c: 1 },
    { id: 'plot-6', r: 1, c: 2 },
  ];

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center text-left" id="land-interactive-map-container">
      {/* 1. Map Projection Canvas Column (Left 7 Columns) */}
      <div className="lg:col-span-7 flex flex-col items-center">
        <div className="w-full max-w-2xl aspect-[16/10] bg-zinc-950/40 border border-white/5 rounded-3xl p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between">
          
          {/* Subtle Map HUD Overlays */}
          <div className="flex items-center justify-between w-full relative z-10">
            <div className="flex items-center gap-2">
              <Navigation className="w-4 h-4 text-[#DFB15B] animate-pulse" />
              <span className="text-[9px] tracking-widest font-sans font-bold text-white/40 uppercase">RAYFIELD LAND INVENTORY</span>
            </div>
            <div className="text-[9px] tracking-widest font-mono text-[#DFB15B] uppercase px-3 py-1 bg-[#DFB15B]/5 border border-[#DFB15B]/15 rounded-full">
              6 Plots · Secured
            </div>
          </div>

          {/* SVG Map Container */}
          <div className="w-full h-full min-h-[250px] relative flex items-center justify-center py-4">
            <motion.svg 
              viewBox="0 0 700 360" 
              className="w-full h-full select-none"
              id="interactive-svg-isometric-map"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <defs>
                {/* Glowing Gradients */}
                <linearGradient id="glow-gold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#DFB15B" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#DFB15B" stopOpacity="0.05" />
                </linearGradient>
                <linearGradient id="plot-dark" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#121212" />
                  <stop offset="100%" stopColor="#080808" />
                </linearGradient>
                <linearGradient id="plot-accent-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#DFB15B" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#DFB15B" stopOpacity="0.25" />
                </linearGradient>
                <filter id="shadow-blur" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="8" result="blur" />
                </filter>
              </defs>

              {/* Shadow Base Grid */}
              <ellipse 
                cx="350" 
                cy="230" 
                rx="280" 
                ry="80" 
                fill="#050505" 
                filter="url(#shadow-blur)"
                opacity="0.9"
              />

              {/* Grid Lines for technical alignment feeling */}
              <path 
                d="M 120,200 L 350,85 L 580,200 M 120,200 L 350,315 L 580,200" 
                fill="none" 
                stroke="rgba(255, 255, 255, 0.02)" 
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />

              {/* Isometric Plots Rendering */}
              {plotPositions.map((pos) => {
                const isHovered = hoveredPlot === pos.id;
                const isSelected = selectedPlot === pos.id;
                const isActive = isHovered || isSelected;

                // Base offsets
                const dx = pos.c * 105 - pos.r * 105;
                const dy = pos.c * 52.5 + pos.r * 52.5;

                const x = cx + dx;
                const y = cy + dy;

                // Vertices
                const p0 = { x, y };
                const p1 = { x: x + 90, y: y + 45 };
                const p2 = { x, y: y + 90 };
                const p3 = { x: x - 90, y: y + 45 };

                return (
                  <motion.g 
                    key={pos.id}
                    variants={plotVariants}
                    onMouseEnter={() => setHoveredPlot(pos.id)}
                    onMouseLeave={() => setHoveredPlot(null)}
                    onClick={() => setSelectedPlot(pos.id)}
                    className="cursor-pointer group"
                  >
                    {/* Glowing underlay for active/selected state */}
                    {isActive && (
                      <polygon
                        points={`${p0.x},${p0.y+5} ${p1.x},${p1.y+5} ${p2.x},${p2.y+5} ${p3.x},${p3.y+5}`}
                        fill="url(#glow-gold)"
                        opacity="0.8"
                        className="transition-all duration-700"
                      />
                    )}

                    {/* Left 3D Side Face */}
                    <polygon
                      points={`${p3.x},${p3.y} ${p2.x},${p2.y} ${p2.x},${p2.y + thickness} ${p3.x},${p3.y + thickness}`}
                      fill={isActive ? "#7a5c28" : "#0d0d0d"}
                      stroke="rgba(255,255,255,0.03)"
                      strokeWidth="0.5"
                      className="transition-all duration-500"
                    />

                    {/* Right 3D Side Face */}
                    <polygon
                      points={`${p1.x},${p1.y} ${p2.x},${p2.y} ${p2.x},${p2.y + thickness} ${p1.x},${p1.y + thickness}`}
                      fill={isActive ? "#aa833e" : "#141414"}
                      stroke="rgba(255,255,255,0.03)"
                      strokeWidth="0.5"
                      className="transition-all duration-500"
                    />

                    {/* Top Land Face */}
                    <polygon
                      points={`${p0.x},${p0.y} ${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y}`}
                      fill={isActive ? "url(#plot-accent-grad)" : "url(#plot-dark)"}
                      stroke={isActive ? "#DFB15B" : "rgba(255, 255, 255, 0.08)"}
                      strokeWidth={isActive ? "1.5" : "0.75"}
                      className="transition-all duration-500 hover:brightness-110"
                    />

                    {/* Plot coordinates text center label */}
                    <text
                      x={x}
                      y={y + 52}
                      textAnchor="middle"
                      fill={isActive ? "#000000" : "rgba(255, 255, 255, 0.4)"}
                      className="text-[10px] font-sans font-bold select-none transition-colors duration-500"
                    >
                      PLOT {pos.id.split('-')[1]}
                    </text>

                    {/* Tiny blinking coordinate pin on active */}
                    {isActive && (
                      <g transform={`translate(${x}, ${y + 20})`} className="animate-bounce">
                        <circle cx="0" cy="0" r="4" fill="#FFFFFF" />
                        <circle cx="0" cy="0" r="8" fill="none" stroke="#FFFFFF" strokeWidth="1" className="animate-ping" />
                      </g>
                    )}
                  </motion.g>
                );
              })}
            </motion.svg>
          </div>

          {/* Quick instructions indicator */}
          <div className="flex items-center justify-between w-full relative z-10 text-[9px] font-sans tracking-widest text-white/30 uppercase border-t border-white/5 pt-4">
            <span>MAP SCALE: 1:150</span>
            <span>CLICK TO SECURE INSPECTION</span>
          </div>
        </div>
      </div>

      {/* 2. Detailed Plot Description Sidebar Column (Right 5 Columns) */}
      <div className="lg:col-span-5 space-y-8" id="land-interactive-map-sidebar">
        {/* Dynamic header info */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-sans tracking-[0.25em] text-[#DFB15B] uppercase">PLOT {activePlot.number} DETAILS</span>
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          </div>
          
          <h3 className="font-heading font-medium text-white text-3xl sm:text-4xl tracking-tight leading-tight">
            {activePlot.title}
          </h3>
          <p className="text-sm text-white/50 font-body font-light leading-relaxed">
            {activePlot.purpose}
          </p>
        </div>

        {/* Spec table sheet */}
        <div className="bg-zinc-950/60 border border-white/10 rounded-2xl p-6 space-y-4">
          <div className="flex justify-between items-center text-xs">
            <span className="text-white/40 font-sans tracking-wider uppercase text-[10px]">PARCEL COORD:</span>
            <span className="text-white font-mono font-medium">RF-0{activePlot.number}-JOS</span>
          </div>
          <div className="flex justify-between items-center text-xs pt-3 border-t border-white/5">
            <span className="text-white/40 font-sans tracking-wider uppercase text-[10px]">ESTIMATED DIMENSIONS:</span>
            <span className="text-[#DFB15B] font-semibold">{activePlot.size}</span>
          </div>
          <div className="flex justify-between items-center text-xs pt-3 border-t border-white/5">
            <span className="text-white/40 font-sans tracking-wider uppercase text-[10px]">CURRENT LEGAL STATUS:</span>
            <span className="bg-green-500/10 text-green-400 border border-green-500/20 px-2.5 py-1 rounded-full font-bold uppercase text-[9px] tracking-widest">
              {activePlot.status}
            </span>
          </div>
        </div>

        {/* Highlight bullets */}
        <div className="space-y-3">
          <span className="text-[9px] tracking-[0.2em] text-white/30 font-sans uppercase block">Planned Key Features:</span>
          <div className="grid grid-cols-1 gap-2">
            {activePlot.highlights.map((h, i) => (
              <div key={i} className="flex items-center gap-3 text-xs text-white/80">
                <CheckCircle className="w-4 h-4 text-[#DFB15B] shrink-0" />
                <span className="font-body font-light">{h}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Plot switching row indicators for quick mobile selection */}
        <div className="pt-6 border-t border-white/5">
          <span className="text-[9px] tracking-[0.2em] text-white/30 font-sans uppercase block mb-3">Quick Coordinate Select:</span>
          <div className="flex flex-wrap gap-2">
            {plots.map((p) => {
              const isSel = selectedPlot === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setSelectedPlot(p.id)}
                  className={`text-[9px] tracking-widest font-sans font-bold px-3 py-1.5 rounded-lg border uppercase cursor-pointer transition-all ${
                    isSel 
                      ? 'bg-white text-black border-transparent' 
                      : 'bg-white/5 text-white/60 border-white/5 hover:bg-white/10'
                  }`}
                >
                  PLOT {p.number}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
