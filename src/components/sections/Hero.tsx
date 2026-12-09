import { useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { ArrowRight, Youtube } from 'lucide-react';
import { SITE, formatTime } from '../../data/site';
import { tambourineHero } from '../../data/photos';
import { onAnchorClick } from '../../lib/scroll';
import { Photo, type PhotoCrop } from '../ui/Photo';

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

/**
 * Phones and tablets: the part of the photo they show (her face and hands), cropped right of the tambourine so nothing
 * glints at the frame's edge, in a lighter file of its own. Large screens use the retouched full frame (tambourineHero).
 */
const PHONE_CROP: PhotoCrop = { id: 'inwas-tambourine-phone', widths: [800, 1100, 1600], media: '(max-width: 1023px)', sizes: '100vw' };

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  useHeroParallax(ref, photo);

  return (
    <section ref={ref} id="top" aria-labelledby="hero-title" className="theme-photo relative isolate overflow-hidden">
      {/* The stage: the photo in its true colour with the words on its calm side. Nothing sits on her face or hands. */}
      <div className="relative isolate flex flex-col bg-ink-900 lg:min-h-[calc(100svh-13.5rem)] lg:bg-transparent">
        {/* Phones and tablets: the photo on its own just below the header (nothing over her head), her face clear, the
            words on ink below it. Large screens: the full frame behind the words, her face to the right of the headline. */}
        <div aria-hidden="true" className="relative mt-16 h-[30svh] overflow-hidden bg-ink-950 sm:mt-20 sm:h-[44svh] lg:absolute lg:inset-0 lg:-z-20 lg:mt-0 lg:h-auto">
          <div ref={photo} className="absolute inset-0 will-change-transform">
            <Photo
              photo={tambourineHero}
              sizes="100vw"
              priority
              extraWidths={[1200]}
              crop={PHONE_CROP}
              decorative
              style={{ objectPosition: undefined }}
              className="h-full w-full object-cover object-[50%_0%] lg:h-[106%] lg:object-[0%_30%]"
            />
          </div>
          <span className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-ink-900 to-transparent lg:hidden" />
        </div>

        {/* Scrims, neutral ink and only where words sit: a short band under the header, and a soft pool behind the
            words in the lower left. Her face and hands stay clean. */}
        <div aria-hidden="true" className="hero-scrim absolute inset-0 -z-10 hidden lg:block" />
        {/* Large screens: the photo eases into the strip of times below it rather than stopping at a hard edge */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 hidden h-28 bg-gradient-to-t from-[rgb(18_6_19/0.7)] to-transparent lg:block" />

        <div className="container-x flex flex-1 flex-col justify-end pb-8 pt-3 sm:pb-10 sm:pt-10 lg:pb-10 lg:pt-28">
          <p className="hero-fade eyebrow is-lit lg:text-sm" style={delay(0)}>
            <span>
              Jos, Nigeria
              <span className="hidden sm:inline"> · {SITE.tagline}</span>
            </span>
          </p>

          <h1
            id="hero-title"
            className="mt-5 font-heading text-[min(var(--text-step-7),17svh)] lg:text-[min(var(--text-step-7),13svh)] font-medium leading-[0.86] tracking-[-0.04em] [word-spacing:0.04em] text-fg-strong"
          >
            {/* The spaces between the lines keep the heading's text whole for screen readers, search and copy:
                "New Wine School of the Spirit". Spaces between block lines are not drawn. */}
            <Line i={0}>New Wine</Line>{' '}
            <Line i={1}>School of the</Line>{' '}
            <Line i={2} className="-mt-[0.06em]">
              <em className="pr-[0.06em] text-champagne-300">Spirit</em>
            </Line>
          </h1>

          <div className="mt-6 sm:mt-8">
            <div>
              {/* Likely LCP element: slides up but stays opaque, so it counts as painted on the first frame */}
              <p className="hero-nudge max-w-xl" style={delay(0.5)}>
                <span className="block font-heading text-step-2 font-medium leading-none tracking-[-0.01em] text-fg-strong">
                  Come thirsty. Be filled.
                </span>
                <span className="mt-4 block text-step-0 leading-relaxed text-fg sm:text-step-1">
                  Sundays we leap, Mondays we learn. In Jos or online, there is a seat for you.
                </span>
              </p>
              {/* Phones: the times in one line, above the fold; the strip below gives them in full */}
              <p aria-hidden="true" className="hero-fade mt-5 text-sm font-bold text-accent sm:hidden" style={delay(0.55)}>
                {SITE.meetings.map((m) => `${m.day}s ${formatTime(m.time)}`).join(' · ')} {SITE.timezoneLabel}
              </p>
              <div id="hero-actions" className="hero-fade mt-6 grid grid-cols-2 gap-3 sm:mt-7 sm:flex sm:items-center" style={delay(0.6)}>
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
          </div>
        </div>
      </div>

      {/* The two weekly meetings on a strip of ink under the photo: never over a face, on every screen */}
      <div className="theme-dark relative border-t border-line">
        <div className="container-x py-7 lg:py-6">
          <div className="hero-fade grid gap-5 lg:grid-cols-[2fr_1fr] lg:items-end lg:gap-10" style={delay(0.55)}>
            <dl className="grid grid-cols-2 gap-6 sm:gap-12">
              {SITE.meetings.map((m) => {
                const [time, ampm] = formatTime(m.time).split(' ');
                const [hh, mm] = time.split(':');
                return (
                  <div key={m.id}>
                    <dt className="text-xs font-bold uppercase tracking-[0.16em] text-accent">{m.day}s</dt>
                    <dd className="mt-2">
                      <span className="numeral text-[2.75rem] tracking-[-0.02em] sm:text-6xl">
                        {hh}
                        <span className="numeral-colon">:</span>
                        {mm}
                      </span>
                      <span className="ml-1.5 whitespace-nowrap text-sm font-bold text-fg-muted">
                        {ampm} {SITE.timezoneLabel}
                      </span>
                      <span className="mt-1.5 block text-balance text-[0.8125rem] leading-snug text-fg sm:max-w-[15rem] sm:text-[0.9375rem]">
                        {m.name}
                      </span>
                    </dd>
                  </div>
                );
              })}
            </dl>
            <p className="text-sm leading-relaxed text-fg-muted lg:border-l lg:border-line lg:pb-1 lg:pl-10 lg:text-[0.9375rem]">
              <a href={SITE.venue.directionsUrl} target="_blank" rel="noopener noreferrer" className="link-quiet text-fg">
                {SITE.venue.short}
              </a>
              <span className="whitespace-nowrap max-lg:before:content-['_·_'] lg:mt-1 lg:block">{SITE.timezoneLabel} is UTC+1</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
