import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { TextRepel } from './TextRepel';

const Hero = () => {
    const [activeBackdrop, setActiveBackdrop] = useState<'logo' | 'glory'>('logo');

    const backdrops = {
        logo: '/logo-backdrop.jpeg',
        glory: '/assets/glory_wisdom_surge.png',
    };

    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative pt-20 overflow-hidden">

            {/* Backdrop image */}
            <div
                className="absolute inset-0 z-0 transition-all duration-1000"
                style={{
                    backgroundImage: `url(${backdrops[activeBackdrop]})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    filter: activeBackdrop === 'logo' ? 'brightness(0.4)' : 'brightness(0.18) blur(2px)',
                }}
            />

            {/* Floating Menorah - subtle overlay */}
            <div
                className="absolute top-1/4 left-1/2 -translate-x-1/2 text-[250px] opacity-[0.03] pointer-events-none select-none z-10"
                style={{ animation: 'gentleFloat 20s ease-in-out infinite' }}
            >
                🕎
            </div>

            <div className="text-center z-20 px-4 max-w-5xl mx-auto space-y-6">

                {/* Interactive TextRepel title */}
                <div style={{ animation: 'fadeInUp 1s ease-out 0.1s both' }}>
                    <TextRepel
                        text="Welcome to New Wine"
                        className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight uppercase italic w-full justify-center"
                        letterClassName="text-white hover:text-amber-300 transition-colors"
                        radius={130}
                        strength={55}
                        mode="repel"
                    />
                </div>

                <h3
                    className="text-2xl md:text-4xl lg:text-5xl font-semibold text-slate-300 mb-4"
                    style={{ animation: 'fadeInUp 1s ease-out 0.3s both' }}
                >
                    School of the Spirit
                </h3>

                {/* Tagline */}
                <p
                    className="text-lg md:text-xl text-amber-400/80 font-medium tracking-widest uppercase mb-6"
                    style={{ animation: 'fadeInUp 1s ease-out 0.5s both' }}
                >
                    Faith • Prophecy • Miracles
                </p>

                {/* Mission Statement Box */}
                <div
                    className="max-w-3xl mx-auto bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-amber-500/20"
                    style={{ animation: 'fadeInUp 1s ease-out 0.6s both' }}
                >
                    <p className="text-xl md:text-2xl text-amber-100/90 font-medium leading-relaxed italic">
                        "A Kingdom prophetic and apostolic equipping platform. Come encounter the presence of God, be transformed by His Spirit, and discover your divine purpose."
                    </p>
                </div>

                {/* Coordinator */}
                <p
                    className="text-sm text-slate-500 italic"
                    style={{ animation: 'fadeInUp 1s ease-out 1.1s both' }}
                >
                    Coordinated by <span className="text-amber-400/70">Babs Adewunmi</span>
                </p>

                {/* Backdrop switcher */}
                <div
                    className="flex gap-3 justify-center mt-4"
                    style={{ animation: 'fadeInUp 1s ease-out 1.3s both' }}
                >
                    <button
                        onClick={() => setActiveBackdrop('logo')}
                        className={`px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 border ${
                            activeBackdrop === 'logo'
                                ? 'bg-amber-400 text-black border-amber-400'
                                : 'bg-transparent text-amber-400/60 border-amber-400/30 hover:border-amber-400/60'
                        }`}
                    >
                        Backdrop A
                    </button>
                    <button
                        onClick={() => setActiveBackdrop('glory')}
                        className={`px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 border ${
                            activeBackdrop === 'glory'
                                ? 'bg-amber-400 text-black border-amber-400'
                                : 'bg-transparent text-amber-400/60 border-amber-400/30 hover:border-amber-400/60'
                        }`}
                    >
                        Backdrop B
                    </button>
                </div>
            </div>

            {/* Scroll indicator */}
            <div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
                style={{ animation: 'bounce 2s infinite' }}
            >
                <ChevronDown className="text-amber-400/60" size={36} />
            </div>
        </section>
    );
};

export default Hero;
