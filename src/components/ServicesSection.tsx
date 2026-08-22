import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const ServicesSection = () => {
  const headerRef = useRef(null);
  const cardsRef = useRef(null);

  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });
  const cardsInView = useInView(cardsRef, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="bg-black py-28 md:py-40 px-6 overflow-hidden flex justify-center relative">
      {/* Subtle radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.02)_0%,_transparent_60%)] pointer-events-none" />

      <div className="w-full max-w-6xl space-y-16 relative z-10 text-left">
        {/* Header row */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7 }}
          className="flex justify-between items-end border-b border-white/10 pb-6"
        >
          <h2 className="text-3xl md:text-5xl text-white tracking-tight font-light">What we do</h2>
          <span className="text-white/40 text-sm hidden md:inline tracking-wider uppercase font-sans">Our services</span>
        </motion.div>

        {/* Two-card grid */}
        <motion.div
          ref={cardsRef}
          variants={containerVariants}
          initial="hidden"
          animate={cardsInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
        >
          {/* Card 1 */}
          <motion.div
            variants={cardVariants}
            className="liquid-glass rounded-3xl overflow-hidden group border border-white/5 bg-zinc-900/20"
          >
            {/* Card video area */}
            <div className="aspect-video overflow-hidden relative">
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              >
                <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
            </div>

            {/* Card body */}
            <div className="p-6 md:p-8 flex flex-col justify-between h-[200px]">
              <div className="flex justify-between items-start">
                <span className="uppercase tracking-widest text-white/40 text-xs font-sans">Strategy</span>
                <div className="liquid-glass rounded-full p-2 circle text-white hover:bg-white hover:text-black transition-colors duration-300">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
              <div>
                <h3 className="text-white text-xl md:text-2xl mb-2 tracking-tight">Research & Insight</h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  We dig deep into data, culture, and human behavior to surface the insights that drive meaningful, lasting change.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            variants={cardVariants}
            className="liquid-glass rounded-3xl overflow-hidden group border border-white/5 bg-zinc-900/20"
          >
            {/* Card video area */}
            <div className="aspect-video overflow-hidden relative">
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              >
                <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260324_151826_c7218672-6e92-402c-9e45-f1e0f454bdc4.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
            </div>

            {/* Card body */}
            <div className="p-6 md:p-8 flex flex-col justify-between h-[200px]">
              <div className="flex justify-between items-start">
                <span className="uppercase tracking-widest text-white/40 text-xs font-sans">Craft</span>
                <div className="liquid-glass rounded-full p-2 circle text-white hover:bg-white hover:text-black transition-colors duration-300">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
              <div>
                <h3 className="text-white text-xl md:text-2xl mb-2 tracking-tight">Design & Execution</h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  From concept to launch, we obsess over every detail to deliver experiences that feel effortless and look extraordinary.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;