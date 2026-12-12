import { type CSSProperties, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, Youtube } from 'lucide-react';
import { SITE, formatTime } from '../../data/site';
import { tambourineFull } from '../../data/photos';
import { onAnchorClick } from '../../lib/scroll';
import { Photo, type PhotoCrop } from '../ui/Photo';
import { ListenLink } from '../ui/ListenLive';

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
 * The photo, whole (item 3 of the master queue): her lifted face, her hand and the tambourine, all in view, never
 * retouched. Large screens show a close frame of the full file (14% to 87% across, 4% to 89% down; .hero-photo in
 * index.css), so her face reads large with the tambourine whole; phones and tablets get a lighter file cropped 8% to
 * 92% across and 6% to 96% down.
 *
 * The photographer's stamp sits at 39 to 61% across and 77 to 95% down the original, just below her wrist. A solid card
 * with the meeting times covers exactly that corner, stepped down beside her wrist so it never covers her hand or the
 * instrument. Its place in each frame is that box mapped into the frame's own percentages (.hero-card in index.css).
 * The card and the photo share one box, so they can never drift apart: no parallax on this photo.
 */
const PHONE_CROP: PhotoCrop = { id: 'inwas-tambourine-frame', widths: [800, 1100, 1600], media: '(max-width: 1023px)', sizes: '100vw' };

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="theme-photo relative isolate overflow-hidden">
      {/* The stage: words on ink, the photo whole in its own frame beside them (below the header on phones). Nothing
          sits on her face, her hands or the tambourine. */}
      <div className="hero-stage relative isolate flex flex-col lg:min-h-[max(37rem,calc(100svh-13.5rem))]">
        <div className="hero-frame relative mt-16 sm:mt-20 lg:absolute lg:right-0 lg:top-20 lg:mt-0">
          <Photo
            photo={tambourineFull}
            sizes="(min-width: 1024px) 70vw, 100vw"
            priority
            extraWidths={[1200]}
            crop={PHONE_CROP}
            decorative
            style={{ objectPosition: undefined }}
            className="hero-photo absolute inset-0 h-full w-full object-cover object-[50%_0%]"
          />
          {/* Over the photographer's stamp. Phones and tablets: the times at a glance (the strip below is under the fold).
              Large screens, where the strip is in view: where to find us, so nothing is said twice. */}
          <div className="hero-card theme-dark">
            <div className="hero-card-body">
            <p aria-hidden="true" className="hero-card-times">
              {SITE.meetings.map((m) => {
                const [time, ampm] = formatTime(m.time).split(' ');
                return (
                  <span key={m.id} className="contents">
                    <span className="hero-card-day">{m.day}s</span>
                    <span className="numeral">{time}</span>
                    <span className="hero-card-ampm">
                      {ampm} {SITE.timezoneLabel}
                    </span>
                  </span>
                );
              })}
            </p>
            <a href={SITE.venue.directionsUrl} target="_blank" rel="noopener noreferrer" className="hero-card-place group">
              <span className="hero-card-name">
                {SITE.venue.name.split(' ').slice(0, -1).join(' ')}{' '}
                <span className="whitespace-nowrap">
                  {SITE.venue.name.split(' ').slice(-1)}
                  <ArrowUpRight className="ml-1 inline h-[0.8em] w-[0.8em] align-baseline text-accent transition-transform [@media(hover:hover)]:group-hover:-translate-y-0.5 [@media(hover:hover)]:group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </span>
              <span className="hero-card-where">Rayfield, Jos · West Africa Time (UTC+1)</span>
              <span className="sr-only"> (directions, opens in a new tab)</span>
            </a>
            </div>
          </div>
          {/* The card's edge, one fill line: the ledge beside her wrist, up, over, and down along her arm like a jug's lip */}
          <svg aria-hidden="true" className="hero-card-edge" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="hero-edge" x1="0" x2="100" y1="0" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#f8e4c6" stopOpacity="0.4" />
                <stop offset="0.12" stopColor="#fbeedb" />
                <stop offset="1" stopColor="#f8e4c6" stopOpacity="0.55" />
              </linearGradient>
            </defs>
            <g className="hero-edge-under">
              <polyline className="hero-edge-sm" points="0,19.53 15.15,19.53 15.15,0.4 28.03,0.4 42.23,14.42 100,14.42" />
              <polyline className="hero-edge-lg" points="0,28.97 16.74,28.97 16.74,0.6 30.96,0.6 46.65,21.38 100,21.38" />
            </g>
            <polyline className="hero-edge-sm" points="0,19.53 15.15,19.53 15.15,0.4 28.03,0.4 42.23,14.42 100,14.42" />
            <polyline className="hero-edge-lg" points="0,28.97 16.74,28.97 16.74,0.6 30.96,0.6 46.65,21.38 100,21.38" />
          </svg>
        </div>

        <div className="container-x hero-words flex flex-1 flex-col justify-end pb-8 pt-8 sm:pb-10 sm:pt-7 lg:pb-9 lg:pt-28">
          <p className="hero-fade eyebrow is-lit lg:text-sm" style={delay(0)}>
            <span>
              Jos, Nigeria
              <span className="hero-tagline hidden sm:inline lg:hidden xl:inline"> · {SITE.tagline}</span>
            </span>
          </p>

          <h1
            id="hero-title"
            className="mt-5 font-heading text-[min(var(--text-step-7),17svh)] sm:text-[min(var(--text-step-7),8.5svh)] lg:text-[min(var(--text-step-7),11svh,15.6cqi)] font-medium leading-[0.86] tracking-[-0.04em] [word-spacing:0.04em] text-fg-strong"
          >
            {/* The spaces between the lines keep the heading's text whole for screen readers, search and copy:
                "New Wine School of the Spirit". Spaces between block lines are not drawn. */}
            <Line i={0}>New Wine</Line>{' '}
            <Line i={1}>School of the</Line>{' '}
            <Line i={2} className="-mt-[0.06em]">
              <em className="pr-[0.06em] text-champagne-300">Spirit</em>
            </Line>
          </h1>

          <div className="mt-6 sm:mt-6 lg:mt-8">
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
              <div id="hero-actions" className="hero-fade mt-6 grid grid-cols-2 gap-3 sm:mt-7 sm:flex sm:items-center" style={delay(0.6)}>
                <a href="#plan-visit" onClick={onAnchorClick} className="btn btn-primary px-4 sm:min-w-44">
                  Plan your visit
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" className="btn btn-secondary px-4 sm:min-w-40">
                  <Youtube className="h-4 w-4" aria-hidden="true" />
                  Watch online
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* The two weekly meetings on a strip of ink under the photo: never over a face, on every screen */}
      <div className="hero-strip theme-dark relative">
        <div className="container-x py-7 lg:py-6">
          <div className="hero-fade grid gap-5 lg:grid-cols-[minmax(0,42rem)_auto] lg:items-start lg:gap-x-16" style={delay(0.55)}>
            <dl className="grid grid-cols-2 gap-6 sm:gap-12 lg:max-w-[42rem]">
              {SITE.meetings.map((m) => {
                const [time, ampm] = formatTime(m.time).split(' ');
                const [hh, mm] = time.split(':');
                return (
                  <div key={m.id}>
                    <dt className="text-xs font-bold uppercase tracking-[0.16em] text-fg-muted">{m.day}s</dt>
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
            {/* Live audio: a third column like the two meetings on large screens, a quiet line on smaller ones */}
            <div className="-my-2 justify-self-start lg:my-0">
              <p aria-hidden="true" className="hidden text-xs font-bold uppercase tracking-[0.16em] text-fg-muted lg:block">
                Live audio
              </p>
              <ListenLink className="lg:mt-2" large />
            </div>
            <p className="text-sm leading-relaxed text-fg-muted sm:hidden">
              <a href={SITE.venue.directionsUrl} target="_blank" rel="noopener noreferrer" className="link-quiet text-fg">
                {SITE.venue.short}
              </a>
              <span className="whitespace-nowrap max-lg:before:content-['_·_'] lg:mt-1 lg:block">West Africa Time (UTC+1)</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
