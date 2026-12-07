import React from 'react';
import { MapPin, Navigation, Compass, ExternalLink } from 'lucide-react';

export const LocationMap: React.FC = () => {
  const destinationText = "Newwine Nexus Centre, Off Government House Roundabout – Bukuru New Express Road, Little Rayfield, Jos, Plateau, Nigeria";
  const mapsShareLink = "https://maps.app.goo.gl/zDfZkh1VrspoHJgk9";
  const destinationCoords = "9.8315183,8.8924294";
  // No origin: Google Maps starts the route from the visitor's own location
  // (and opens the Maps app on phones), so we never need geolocation or popups here.
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${destinationCoords}`;

  return (
    <div id="location-beacon-section" className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center text-left mt-12 sm:mt-20 pt-12 sm:pt-20 border-t border-white/5">
      {/* Informational Column (Left 5 Columns) */}
      <div className="lg:col-span-5 space-y-6">
        <div>
          <span className="text-[9px] font-sans tracking-[0.2em] text-lilac-300 uppercase bg-lilac-300/5 px-3.5 py-1.5 rounded-full border border-lilac-300/20 block w-max mb-6">
            Find Us
          </span>
          <h3 className="font-heading font-medium text-white text-3xl sm:text-4xl md:text-5xl leading-none tracking-tight mb-4 sm:mb-6">
            Newwine Nexus Centre
          </h3>
          <p className="text-sm sm:text-base text-white/50 font-body font-light leading-relaxed max-w-md">
            Our physical meeting coordinate and global headquarters is located off the Government House Roundabout on Bukuru New Express Road, Little Rayfield, Jos.
          </p>
        </div>

        {/* Location Specs details */}
        <div className="bg-night-900/60 border border-white/10 rounded-2xl p-6 space-y-4">
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4 text-lilac-300" />
            </div>
            <div>
              <p className="text-white/30 text-[9px] tracking-widest font-sans uppercase mb-1">PHYSICAL ADDRESS</p>
              <p className="text-white text-sm font-medium leading-relaxed">
                {destinationText}
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          {/* Beacon Map / Location Link */}
          <a
            href={mapsShareLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs uppercase tracking-[0.12em] whitespace-nowrap font-sans font-bold py-4 px-5 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer hover:scale-[1.02]"
            id="beacon-map-link"
          >
            View Map Location
            <ExternalLink className="w-4 h-4 text-lilac-300" />
          </a>

          {/* Directional GPS Map Button */}
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-white text-black hover:bg-lilac-300 text-xs uppercase tracking-[0.12em] whitespace-nowrap font-sans font-bold py-4 px-5 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer hover:scale-[1.02]"
            id="live-gps-directions-btn"
          >
            Get Directions
            <Navigation className="w-4 h-4 fill-current" />
          </a>
        </div>
      </div>

      {/* Decorative Interactive Map Simulator Column (Right 7 Columns) */}
      <div className="lg:col-span-7">
        <div className="liquid-glass rounded-3xl p-4 sm:p-6 border border-white/5 relative overflow-hidden bg-night-900/20 aspect-[16/10] flex flex-col justify-between">
          {/* Subtle Map HUD Overlays */}
          <div className="flex items-center justify-between w-full relative z-10">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-lilac-300 animate-spin" style={{ animationDuration: '6s' }} />
              <span className="text-[9px] tracking-widest font-sans font-bold text-white/40 uppercase">Nexus Centre · Little Rayfield, Jos</span>
            </div>
            <div className="text-[9px] tracking-widest font-mono text-lilac-300 uppercase px-3 py-1 bg-lilac-300/5 border border-lilac-300/15 rounded-full">
              Illustration
            </div>
          </div>

          {/* Minimalist Graphic Map Representation */}
          <div className="w-full h-full min-h-[200px] flex items-center justify-center relative">
            {/* Grid styling */}
            <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            
            {/* Decorative Map Coordinates & Path */}
            <svg viewBox="0 0 500 240" className="w-full h-full max-w-md select-none opacity-40">
              {/* Radar waves from Nexus Centre */}
              <circle cx="380" cy="80" r="16" fill="none" stroke="#d6c1ec" strokeWidth="1" className="animate-ping" style={{ animationDuration: '3s' }} />
              <circle cx="380" cy="80" r="32" fill="none" stroke="#d6c1ec" strokeWidth="0.5" className="opacity-50" />
              <circle cx="380" cy="80" r="60" fill="none" stroke="#d6c1ec" strokeWidth="0.5" strokeDasharray="3 3" className="opacity-30" />
              
              {/* Fake route line */}
              <path d="M 80 180 Q 200 160 260 110 T 375 80" fill="none" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="3" />
              <path d="M 80 180 Q 200 160 260 110 T 375 80" fill="none" stroke="#d6c1ec" strokeWidth="1.5" strokeDasharray="5 5" className="animate-pulse" />

              {/* User location pin */}
              <g transform="translate(80, 180)">
                <circle cx="0" cy="0" r="6" fill="#FFFFFF" />
                <circle cx="0" cy="0" r="12" fill="none" stroke="#FFFFFF" strokeWidth="1.5" className="animate-ping" style={{ animationDuration: '2s' }} />
                <text x="0" y="22" textAnchor="middle" fill="rgba(255, 255, 255, 0.5)" className="text-[8px] font-sans font-bold">START</text>
              </g>

              {/* Target location pin */}
              <g transform="translate(380, 80)">
                <path d="M0 -15 C-5 -15 -8 -11 -8 -7 C-8 0 0 10 0 10 C0 10 8 0 8 -7 C8 -11 5 -15 0 -15 Z" fill="#d6c1ec" />
                <circle cx="0" cy="-7" r="3" fill="#000000" />
                <text x="0" y="22" textAnchor="middle" fill="#d6c1ec" className="text-[8px] font-sans font-bold">NEXUS CENTRE</text>
              </g>
            </svg>
          </div>

          {/* Map bottom specs */}
          <div className="flex flex-wrap items-center justify-between w-full relative z-10 text-[9px] font-sans tracking-widest text-white/30 uppercase border-t border-white/5 pt-4 gap-2">
            <span>9.8315° N, 8.8924° E</span>
            <span>Tap Get Directions for your route</span>
          </div>
        </div>
      </div>
    </div>
  );
};
