import { motion } from 'framer-motion';
import { ChevronDown, Youtube } from 'lucide-react';
import { SITE, formatTime } from '../../data/site';
import { onAnchorClick } from '../../lib/scroll';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: 'easeOut' as const, delay },
});

export function Hero() {
  const [sunday, monday] = SITE.meetings;

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col items-center justify-center px-4 pt-28 pb-24 text-center sm:px-6"
    >
      <div className="mx-auto w-full max-w-5xl">
        <motion.p {...fadeUp(0)} className="eyebrow rounded-full border border-lilac-300/20 bg-lilac-300/5 px-4 py-2">
          {SITE.tagline}
        </motion.p>

        <motion.h1
          {...fadeUp(0.1)}
          id="hero-title"
          className="mt-6 font-heading font-medium text-lilac-100 tracking-tight leading-[0.98] text-[clamp(2.4rem,9vw,7.25rem)]"
        >
          New Wine School
          <span className="block text-lilac-300">of the Spirit</span>
        </motion.h1>

        <motion.p {...fadeUp(0.2)} className="mx-auto mt-6 max-w-xl text-base sm:text-lg text-mauve-300 leading-relaxed">
          Join us every {sunday.day} at {formatTime(sunday.time)} and every {monday.day} at {formatTime(monday.time)} ({SITE.timezoneLabel})
          <span className="block">at {SITE.venue.short}.</span>
        </motion.p>

        <motion.div {...fadeUp(0.3)} className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <a href="#gatherings" onClick={onAnchorClick} className="btn btn-primary sm:min-w-44">
            Join us
          </a>
          <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" className="btn btn-secondary sm:min-w-44">
            <Youtube className="h-4 w-4" aria-hidden="true" />
            Watch online
          </a>
        </motion.div>

        <motion.p {...fadeUp(0.4)} className="mt-6 text-sm text-mauve-300">
          Want to support the ministry?{' '}
          <a href="#give" onClick={onAnchorClick} className="font-bold text-lilac-200 underline decoration-lilac-300/50 underline-offset-4 hover:decoration-lilac-200">
            Give
          </a>
        </motion.p>
      </div>

      {/* The one looping decoration on the page: a gentle scroll cue */}
      <a
        href="#gatherings"
        onClick={onAnchorClick}
        aria-label="Scroll to gatherings"
        className="absolute bottom-6 left-1/2 inline-flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full text-lilac-300"
      >
        <ChevronDown className="h-5 w-5 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
