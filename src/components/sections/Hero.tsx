import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Youtube } from 'lucide-react';
import { SITE, formatTime } from '../../data/site';
import { onAnchorClick } from '../../lib/scroll';

const EASE = [0.22, 1, 0.36, 1] as const;

/** One headline line that rises out of a mask. */
function Line({ children, i }: { children: ReactNode; i: number }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={{ y: '105%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.05 + i * 0.1 }}
      >
        {children}
      </motion.span>
    </span>
  );
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: EASE, delay },
});

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  // Parallax with transform only; off for reduced motion
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%']);

  return (
    <section
      ref={ref}
      id="top"
      aria-labelledby="hero-title"
      className="theme-photo relative isolate flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* Photo: real congregation at worship */}
      <motion.div style={{ y }} className="absolute inset-0 -z-20 will-change-transform">
        <picture>
          <source
            type="image/webp"
            srcSet="/images/hero/worship-congregation-640.webp 640w, /images/hero/worship-congregation-1024.webp 1024w"
            sizes="100vw"
          />
          <img
            src="/images/gallery/gallery_new_3.jpg"
            alt=""
            width={1024}
            height={682}
            fetchPriority="high"
            decoding="async"
            className="h-[115%] w-full object-cover object-[50%_35%] saturate-[0.8]"
          />
        </picture>
      </motion.div>

      {/* Plum tint (multiply) so the photo reads as one colour field, then a mesh of light */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-plum-3 mix-blend-multiply opacity-80" />
      {/* Rich purple light: mesh of radial gradients over the photo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(110%_80%_at_0%_100%,rgb(12_4_13/0.96)_25%,transparent_75%),radial-gradient(70%_60%_at_100%_0%,rgb(64_12_60/0.75),transparent_70%),linear-gradient(180deg,rgb(18_6_19/0.6)_0%,rgb(33_8_41/0.35)_40%,rgb(12_4_13/0.97)_100%)]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(50%_40%_at_75%_30%,rgb(254_218_182/0.14),transparent_70%)]" />
      <div aria-hidden="true" className="grain pointer-events-none absolute inset-0 -z-10" />

      <div className="container-x flex flex-1 flex-col justify-end pb-10 pt-28 sm:pb-16 lg:pt-40">
        <motion.p {...fadeUp(0)} className="eyebrow">
          {SITE.tagline} · Jos, Nigeria
        </motion.p>

        <h1
          id="hero-title"
          className="mt-6 font-heading font-medium text-[clamp(3rem,11vw,9rem)] leading-[0.9] tracking-[-0.045em] text-fg-strong"
        >
          <Line i={0}>New Wine</Line>
          <Line i={1}>School of the</Line>
          <Line i={2}>
            <em className="text-champagne-300">Spirit</em>
          </Line>
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            {/* Likely LCP element: slides up but stays opaque, so it counts as painted on the first frame */}
            <motion.p initial={{ y: 14 }} animate={{ y: 0 }} transition={{ duration: 0.7, ease: EASE, delay: 0.3 }} className="max-w-xl text-lg leading-relaxed text-fg sm:text-xl">
              A home in Jos to worship, grow in the Word and be equipped in the things of the Spirit. Everyone is welcome.
            </motion.p>
            <motion.div {...fadeUp(0.4)} className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:items-center">
              <a href="#plan-visit" onClick={onAnchorClick} className="btn btn-primary px-4 sm:min-w-40">
                Join us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" className="btn btn-secondary px-4 sm:min-w-40">
                <Youtube className="h-4 w-4" aria-hidden="true" />
                Watch online
              </a>
              <a href="#give" onClick={onAnchorClick} className="link-quiet col-span-2 inline-flex min-h-11 items-center justify-center px-3 text-sm sm:justify-start">
                Give
              </a>
            </motion.div>
          </div>

          {/* The two weekly meetings as large numerals */}
          <motion.dl {...fadeUp(0.5)} className="grid grid-cols-2 gap-6 border-t border-line-strong pt-6 sm:gap-12 lg:min-w-[30rem]">
            {SITE.meetings.map((m) => {
              const [time, ampm] = formatTime(m.time).split(' ');
              return (
                <div key={m.id}>
                  <dt className="text-xs font-bold uppercase tracking-[0.16em] text-accent">{m.day}</dt>
                  <dd className="mt-3">
                    <span className="numeral text-[3rem] sm:text-7xl">{time}</span>
                    <span className="ml-1.5 whitespace-nowrap text-sm font-bold text-fg-muted">
                      {ampm} {SITE.timezoneLabel}
                    </span>
                    <span className="mt-2 block max-w-[13rem] text-sm leading-snug text-fg">{m.name}</span>
                  </dd>
                </div>
              );
            })}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
