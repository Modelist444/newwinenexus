import { useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { ArrowRight, Youtube } from 'lucide-react';
import { SITE, formatTime } from '../../data/site';
import { handsRaised } from '../../data/photos';
import { onAnchorClick } from '../../lib/scroll';
import { Photo } from '../ui/Photo';

/*
 * The hero's entrance runs on CSS keyframes (.hero-rise, .hero-fade, .hero-nudge in index.css), because the page is
 * prerendered: it starts on the first paint of the static HTML, before any JavaScript. Transform and opacity only.
 * When the opening plays (index.html), --intro-offset holds everything back until the curtain lifts.
 */
const delay = (s: number): CSSProperties => ({ '--delay': `${+s.toFixed(2)}s` }) as CSSProperties;

/** One headline line that rises out of a mask. */
function Line({ children, i, className = '' }: { children: ReactNode; i: number; className?: string }) {
  return (
    <span className={`block overflow-hidden pb-[0.08em] ${className}`}>
      <span className="hero-rise block whitespace-nowrap" style={delay(0.05 + i * 0.11)}>
        {children}
      </span>
    </span>
  );
}

/**
 * Photo parallax: drifts down to 16% of its height as the hero scrolls away. Transform only, one write per frame,
 * off for reduced motion and the lite tier.
 */
function useHeroParallax(section: RefObject<HTMLElement | null>, layer: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const s = section.current;
    const el = layer.current;
    const root = document.documentElement;
    if (!s || !el || root.classList.contains('tier-lite') || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const progress = Math.min(Math.max(window.scrollY / s.offsetHeight, 0), 1);
      el.style.transform = `translate3d(0, ${(progress * 16).toFixed(2)}%, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [section, layer]);
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  useHeroParallax(ref, photo);

  return (
    <section
      ref={ref}
      id="top"
      aria-labelledby="hero-title"
      className="theme-photo relative isolate flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* The photo, graded to the logo in the files themselves (ink shadows, plum midtones, champagne highlights) */}
      <div aria-hidden="true" className="absolute inset-0 -z-20 overflow-hidden bg-ink-950">
        <div ref={photo} className="absolute inset-0 will-change-transform">
          <Photo
            photo={handsRaised}
            variant="duo"
            sizes="100vw"
            priority
            decorative
            style={{ objectPosition: undefined }}
            className="h-[116%] w-full object-cover object-[66%_38%] md:object-[74%_20%] lg:object-[76%_26%]"
          />
        </div>
      </div>

      {/* Depth: ink from the lower left for the words, ink at the top for the header, a champagne pool over the hands.
          Phones get a lighter top so the photo still reads above the words. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(110%_58%_at_0%_100%,rgb(12_4_13/0.9)_24%,transparent_72%),linear-gradient(180deg,rgb(12_4_13/0.35)_0%,rgb(12_4_13/0.08)_30%,rgb(12_4_13/0.35)_60%,rgb(12_4_13/0.9)_100%)] sm:hidden"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden sm:block bg-[radial-gradient(110%_80%_at_0%_100%,rgb(12_4_13/0.95)_20%,transparent_70%),linear-gradient(180deg,rgb(12_4_13/0.6)_0%,rgb(12_4_13/0.05)_34%,rgb(12_4_13/0.88)_100%)]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(38%_34%_at_70%_22%,rgb(254_218_182/0.16),transparent_70%)]" />
      {/* One drifting light over the hands (capable devices only) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <span className="light-leak left-[50%] top-[2%] h-[44vmax] w-[44vmax]" />
      </div>
      <div aria-hidden="true" className="grain pointer-events-none absolute inset-0 -z-10" />

      <div className="container-x flex flex-1 flex-col justify-end pb-[calc(6.5rem+env(safe-area-inset-bottom))] pt-24 sm:pt-28 lg:pb-12 lg:pt-32">
        <p className="hero-fade eyebrow is-lit" style={delay(0)}>
          <span>
            Jos, Nigeria<span className="hidden sm:inline"> · {SITE.tagline}</span>
          </span>
        </p>

        <h1
          id="hero-title"
          className="mt-5 font-heading text-[min(var(--text-step-7),17svh)] font-medium leading-[0.86] tracking-[-0.04em] [word-spacing:0.04em] text-fg-strong"
        >
          <Line i={0}>New Wine</Line>
          <Line i={1}>School of the</Line>
          <Line i={2} className="-mt-[0.06em] ml-[0.55em]">
            <em className="pr-[0.06em] text-champagne-300">Spirit</em>
          </Line>
        </h1>

        <div className="mt-8 grid gap-9 lg:mt-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            {/* Likely LCP element: slides up but stays opaque, so it counts as painted on the first frame */}
            <p className="hero-nudge max-w-xl" style={delay(0.5)}>
              <span className="block font-heading text-step-3 font-medium leading-none tracking-[-0.015em] text-fg-strong">
                Come thirsty. Be filled.
              </span>
              <span className="mt-4 block text-step-0 leading-relaxed text-fg sm:text-step-1">
                Sundays we leap, Mondays we learn. In Jos or online, there is a seat for you.
              </span>
            </p>
            <div className="hero-fade mt-7 grid grid-cols-2 gap-3 sm:flex sm:items-center" style={delay(0.6)}>
              <a href="#plan-visit" onClick={onAnchorClick} className="btn btn-primary px-4 sm:min-w-44">
                Plan your visit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" className="btn btn-secondary px-4 sm:min-w-40">
                <Youtube className="h-4 w-4" aria-hidden="true" />
                Watch online
              </a>
              {/* On phones Give is in the bottom action bar */}
              <a href="#give" onClick={onAnchorClick} className="link-quiet hidden min-h-11 items-center px-3 text-sm sm:inline-flex">
                Give
              </a>
            </div>
          </div>

          {/* The two weekly meetings as large numerals, under a thread of champagne light */}
          <div className="hero-fade lg:min-w-[30rem]" style={delay(0.55)}>
            {/* The thread of light draws itself in after the numerals arrive */}
            <div aria-hidden="true" className="light-rule thread-draw" style={delay(0.8)} />
            <dl className="grid grid-cols-2 gap-6 pt-5 sm:gap-12">
              {SITE.meetings.map((m) => {
                const [time, ampm] = formatTime(m.time).split(' ');
                const [hh, mm] = time.split(':');
                return (
                  <div key={m.id}>
                    <dt className="text-xs font-bold uppercase tracking-[0.16em] text-accent">{m.day}s</dt>
                    <dd className="mt-2">
                      <span className="numeral text-[2.75rem] tracking-[-0.02em] sm:text-7xl">
                        {hh}
                        <span className="numeral-colon">:</span>
                        {mm}
                      </span>
                      <span className="ml-1.5 whitespace-nowrap text-sm font-bold text-fg-muted">
                        {ampm} {SITE.timezoneLabel}
                      </span>
                      <span className="mt-1.5 block text-balance text-[0.8125rem] leading-snug text-fg sm:max-w-[13rem] sm:text-sm">{m.name}</span>
                    </dd>
                  </div>
                );
              })}
            </dl>
            <p className="mt-5 text-sm leading-relaxed text-fg-muted">
              <a href={SITE.venue.directionsUrl} target="_blank" rel="noopener noreferrer" className="link-quiet text-fg">
                {SITE.venue.short}
              </a>
              <span className="whitespace-nowrap"> · {SITE.timezoneLabel} is UTC+1</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
