import React, { useEffect, useRef, useState } from 'react';
import { Globe, ArrowRight } from 'lucide-react';

const GradientHero = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let animId: number;

    const fadeVideo = (target: number, duration: number, callback?: () => void) => {
      const startTime = performance.now();
      const startOpacity = opacity;

      const animate = (time: number) => {
        const elapsed = time - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const currentOpacity = startOpacity + (target - startOpacity) * progress;
        setOpacity(currentOpacity);

        if (progress < 1) {
          animId = requestAnimationFrame(animate);
        } else if (callback) {
          callback();
        }
      };

      animId = requestAnimationFrame(animate);
    };

    const handleCanPlay = () => {
      video.play().catch(() => {});
      fadeVideo(1, 500);
    };

    const handleTimeUpdate = () => {
      const remaining = video.duration - video.currentTime;
      if (remaining <= 0.55 && opacity === 1) {
        // Fade out
        fadeVideo(0, 500);
      }
    };

    const handleEnded = () => {
      setOpacity(0);
      setTimeout(() => {
        video.currentTime = 0;
        video.play().then(() => {
          fadeVideo(1, 500);
        }).catch(() => {});
      }, 100);
    };

    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);

    // Initial trigger if video is already loaded
    if (video.readyState >= 3) {
      handleCanPlay();
    }

    return () => {
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="min-h-screen overflow-hidden relative flex flex-col bg-transparent">
      {/* Navbar wrapper */}
      <nav className="relative z-20 px-6 py-6 w-full">
        <div className="liquid-glass rounded-full pill max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
          {/* Left */}
          <div className="flex items-center gap-3">
            <Globe className="w-6 h-6 text-white" />
            <span className="text-white font-semibold text-lg font-sans">Asme</span>
            
            {/* Nav links (hidden on mobile) */}
            <div className="hidden md:flex items-center gap-8 ml-8">
              <a href="#features" className="text-white/80 hover:text-white text-sm font-medium transition-colors">Features</a>
              <a href="#pricing" className="text-white/80 hover:text-white text-sm font-medium transition-colors">Pricing</a>
              <a href="#about" className="text-white/80 hover:text-white text-sm font-medium transition-colors">About</a>
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-4">
            <button className="text-white text-sm font-medium hover:text-white/80 transition-colors cursor-pointer">Sign Up</button>
            <button className="liquid-glass rounded-full px-6 py-2 text-white text-sm font-medium hover:bg-white/5 transition-all cursor-pointer">Login</button>
          </div>
        </div>
      </nav>

      {/* Hero content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12 text-center -translate-y-[10%] max-w-4xl mx-auto space-y-8">
        <h1 className="text-6xl md:text-8xl lg:text-9xl text-white tracking-tight whitespace-normal font-serif leading-[0.95] select-none">
          Know it then <em className="italic font-serif">all</em>.
        </h1>

        {/* Email input */}
        <div className="max-w-xl w-full pl-6 pr-2 py-2 flex items-center gap-3 liquid-glass rounded-full border border-white/10">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 bg-transparent text-white placeholder:text-white/40 focus:outline-none text-base border-0 focus:ring-0 p-0"
          />
          <button className="bg-white rounded-full p-3 text-black hover:bg-white/90 transition-all flex items-center justify-center shrink-0 cursor-pointer">
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Subtitle */}
        <p className="text-white text-sm leading-relaxed max-w-md mx-auto">
          Stay updated with the latest news and insights. Subscribe to our newsletter today and never miss out on exciting updates.
        </p>

        {/* Manifesto button */}
        <button className="liquid-glass rounded-full px-8 py-3 text-white text-sm font-medium hover:bg-white/5 transition-colors cursor-pointer">
          Manifesto
        </button>
      </div>

      {/* Social icons footer */}
      <div className="relative z-10 flex justify-center gap-4 pb-12">
        <button className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all cursor-pointer">
          <Globe className="w-5 h-5" />
        </button>
        <button className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all cursor-pointer">
          <Globe className="w-5 h-5" />
        </button>
        <button className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all cursor-pointer">
          <Globe className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default GradientHero;