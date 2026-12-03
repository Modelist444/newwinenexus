import React, { useState } from 'react';
import { MapPin, Navigation, Compass, ExternalLink } from 'lucide-react';

export const LocationMap: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ text: string; type: 'info' | 'success' | 'error' } | null>(null);

  const destinationText = "Newwine Nexus Centre, Off Government House Roundabout – Bukuru New Express Road, Little Rayfield, Jos, Plateau, Nigeria";
  const mapsShareLink = "https://maps.app.goo.gl/zDfZkh1VrspoHJgk9";
  const destinationCoords = "9.8315183,8.8924294";

  const handleGetDirections = () => {
    if (!navigator.geolocation) {
      // No geolocation support — open fallback map directly
      window.open(mapsShareLink, '_blank', 'noopener,noreferrer');
      return;
    }

    setLoading(true);
    setStatusMsg({ text: "Detecting your location...", type: 'info' });

    // Open a new tab immediately (while we're still in the click handler)
    // so the browser doesn't block it as a popup. We'll redirect it once
    // geolocation resolves.
    const newTab = window.open('', '_blank', 'noopener,noreferrer');

    // Set a loading page in the tab so user knows it's working
    if (newTab) {
      newTab.document.write(`
        <html><head><title>Getting Directions...</title>
        <style>body{font-family:sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;background:#0a0a0a;color:#F2B8C0;flex-direction:column;gap:12px;}
        .spinner{width:32px;height:32px;border:3px solid #F2B8C033;border-top-color:#F2B8C0;border-radius:50%;animation:spin 0.8s linear infinite;}
        @keyframes spin{to{transform:rotate(360deg);}}</style></head>
        <body><div class="spinner"></div><p>Getting your location...</p></body></html>
      `);
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const directionsUrl = `https://www.google.com/maps/dir/?api=1&origin=${latitude},${longitude}&destination=${destinationCoords}`;

        if (newTab && !newTab.closed) {
          newTab.location.href = directionsUrl;
        } else {
          // Tab was closed; fall back to same-tab redirect
          window.location.href = directionsUrl;
        }

        setStatusMsg({ text: "Directions opened! Follow the route.", type: 'success' });
        setLoading(false);
        setTimeout(() => setStatusMsg(null), 4000);
      },
      (error) => {
        console.error("Geolocation error:", error);

        // Redirect already-open tab to the fallback map link
        if (newTab && !newTab.closed) {
          newTab.location.href = mapsShareLink;
        } else {
          window.open(mapsShareLink, '_blank', 'noopener,noreferrer');
        }

        let msg = "Location denied — opening map location instead.";
        if (error.code === error.POSITION_UNAVAILABLE) msg = "Location unavailable — opening map location instead.";
        if (error.code === error.TIMEOUT) msg = "Location timed out — opening map location instead.";

        setStatusMsg({ text: msg, type: 'error' });
        setLoading(false);
        setTimeout(() => setStatusMsg(null), 5000);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  return (
    <div id="location-beacon-section" className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center text-left mt-12 sm:mt-20 pt-12 sm:pt-20 border-t border-white/5">
      {/* Informational Column (Left 5 Columns) */}
      <div className="lg:col-span-5 space-y-6">
        <div>
          <span className="text-[9px] font-sans tracking-[0.2em] text-[#F2B8C0] uppercase bg-[#F2B8C0]/5 px-3.5 py-1.5 rounded-full border border-[#F2B8C0]/20 block w-max mb-6">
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
        <div className="bg-zinc-950/60 border border-white/10 rounded-2xl p-6 space-y-4">
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4 text-[#F2B8C0]" />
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
            className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs uppercase tracking-[0.15em] font-sans font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer hover:scale-[1.02]"
            id="beacon-map-link"
          >
            View Map Location
            <ExternalLink className="w-4 h-4 text-[#F2B8C0]" />
          </a>

          {/* Directional GPS Map Button */}
          <button
            onClick={handleGetDirections}
            disabled={loading}
            className="flex-1 bg-white text-black hover:bg-[#F2B8C0] text-xs uppercase tracking-[0.15em] font-sans font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50 hover:scale-[1.02]"
            id="live-gps-directions-btn"
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
                Locating...
              </>
            ) : (
              <>
                Get Live GPS Directions
                <Navigation className="w-4 h-4 fill-current" />
              </>
            )}
          </button>
        </div>

        {/* Feedback / Alert notifications */}
        {statusMsg && (
          <div className={`flex items-start gap-3 p-4 rounded-xl text-xs transition-all ${
            statusMsg.type === 'success'
              ? 'bg-green-500/10 border border-green-500/20 text-green-400'
              : statusMsg.type === 'error'
              ? 'bg-red-500/10 border border-red-500/20 text-red-400'
              : 'bg-[#F2B8C0]/5 border border-[#F2B8C0]/20 text-[#F2B8C0] animate-pulse'
          }`}>
            <Compass className="w-4 h-4 shrink-0 mt-0.5" />
            <p className="font-body">{statusMsg.text}</p>
          </div>
        )}
      </div>

      {/* Decorative Interactive Map Simulator Column (Right 7 Columns) */}
      <div className="lg:col-span-7">
        <div className="liquid-glass rounded-3xl p-4 sm:p-6 border border-white/5 relative overflow-hidden bg-zinc-950/20 aspect-[16/10] flex flex-col justify-between">
          {/* Subtle Map HUD Overlays */}
          <div className="flex items-center justify-between w-full relative z-10">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#F2B8C0] animate-spin" style={{ animationDuration: '6s' }} />
              <span className="text-[9px] tracking-widest font-sans font-bold text-white/40 uppercase">LIVE DIRECTIONAL PORTAL</span>
            </div>
            <div className="text-[9px] tracking-widest font-mono text-[#F2B8C0] uppercase px-3 py-1 bg-[#F2B8C0]/5 border border-[#F2B8C0]/15 rounded-full">
              GPS Navigation Active
            </div>
          </div>

          {/* Minimalist Graphic Map Representation */}
          <div className="w-full h-full min-h-[200px] flex items-center justify-center relative">
            {/* Grid styling */}
            <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            
            {/* Decorative Map Coordinates & Path */}
            <svg viewBox="0 0 500 240" className="w-full h-full max-w-md select-none opacity-40">
              {/* Radar waves from Nexus Centre */}
              <circle cx="380" cy="80" r="16" fill="none" stroke="#F2B8C0" strokeWidth="1" className="animate-ping" style={{ animationDuration: '3s' }} />
              <circle cx="380" cy="80" r="32" fill="none" stroke="#F2B8C0" strokeWidth="0.5" className="opacity-50" />
              <circle cx="380" cy="80" r="60" fill="none" stroke="#F2B8C0" strokeWidth="0.5" strokeDasharray="3 3" className="opacity-30" />
              
              {/* Fake route line */}
              <path d="M 80 180 Q 200 160 260 110 T 375 80" fill="none" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="3" />
              <path d="M 80 180 Q 200 160 260 110 T 375 80" fill="none" stroke="#F2B8C0" strokeWidth="1.5" strokeDasharray="5 5" className="animate-pulse" />

              {/* User location pin */}
              <g transform="translate(80, 180)">
                <circle cx="0" cy="0" r="6" fill="#FFFFFF" />
                <circle cx="0" cy="0" r="12" fill="none" stroke="#FFFFFF" strokeWidth="1.5" className="animate-ping" style={{ animationDuration: '2s' }} />
                <text x="0" y="22" textAnchor="middle" fill="rgba(255, 255, 255, 0.5)" className="text-[8px] font-sans font-bold">YOUR LOCATION</text>
              </g>

              {/* Target location pin */}
              <g transform="translate(380, 80)">
                <path d="M0 -15 C-5 -15 -8 -11 -8 -7 C-8 0 0 10 0 10 C0 10 8 0 8 -7 C8 -11 5 -15 0 -15 Z" fill="#F2B8C0" />
                <circle cx="0" cy="-7" r="3" fill="#000000" />
                <text x="0" y="22" textAnchor="middle" fill="#F2B8C0" className="text-[8px] font-sans font-bold">NEXUS CENTRE</text>
              </g>
            </svg>
          </div>

          {/* Map bottom specs */}
          <div className="flex flex-wrap items-center justify-between w-full relative z-10 text-[9px] font-sans tracking-widest text-white/30 uppercase border-t border-white/5 pt-4 gap-2">
            <span>COORDINATE DESTINATION: JOS, NIGERIA</span>
            <span>MOBILE GPS ENABLED</span>
          </div>
        </div>
      </div>
    </div>
  );
};
