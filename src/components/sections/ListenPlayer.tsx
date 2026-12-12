import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowUpRight, Headphones, Play, Youtube } from 'lucide-react';
import { SITE, formatTime } from '../../data/site';
import { eventWhen, featuredEvent } from '../../data/events';
import { useNow, useWrittenAt } from '../../lib/live';
import { onAnchorClick } from '../../lib/scroll';
import { ListenStatus, useListen } from '../ui/ListenLive';
import { eventById, eventStatus } from '../../data/events';

/**
 * Wide screens get the landscape player, narrower ones the portrait player. Waystream's landscape player is laid out
 * for 900px and clips its own artwork and title much below that, so it starts where the box can be nearly that wide.
 * The same width as .listen-player in index.css.
 */
const WIDE = '(min-width: 1000px)';

/** Online or not (the site itself still opens offline, from the service worker) */
function useOnline(): boolean {
  const [online, setOnline] = useState(true);
  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    update();
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    };
  }, []);
  return online;
}

/**
 * Listen live (the waystream* settings in src/data/site.ts): a poster in the shape of Waystream's player, and
 * Waystream's own player in its place once the visitor taps Play. Nothing is requested from Waystream before that tap.
 *
 * It sits right after the hero and the announcement, outside the part of the page that is swapped in after loading,
 * so once loaded the player is never unmounted or re-created while the visitor scrolls: the audio carries on. Its
 * orientation is chosen at the tap and then kept, so turning a phone never reloads it. It never autoplays, and it is
 * never read or controlled from here: visitors use Waystream's own controls. The poster and the player share one box,
 * reserved by CSS in the first HTML (.listen-player in index.css), so nothing moves. Visitors without JavaScript get
 * the links. Without the embed settings it falls back to a "Listen live" link.
 *
 * While the featured gathering is happening it wears the announcement's colours and carries the broadcast's title,
 * so it reads as part of the announcement above it. One player only, so two streams can never play at once.
 */
export function ListenPlayer() {
  const { on, live } = useListen();
  const now = useNow(60_000);
  const writtenAt = useWrittenAt('next-gathering');
  // The broadcast's title, as of the build until the browser knows the time, so the heading never changes on load
  const titleEvent = SITE.liveTitleEvent ? eventById(SITE.liveTitleEvent) : undefined;
  const title = SITE.liveTitle && (!SITE.liveTitleEvent || (titleEvent && eventStatus(titleEvent, now ?? writtenAt) === 'happening')) ? SITE.liveTitle : '';
  const special = featuredEvent(now ?? writtenAt);
  const summitOn = special?.status === 'happening';
  const frame = useRef<HTMLIFrameElement>(null);
  const embed = !!(SITE.waystreamEmbedPortrait && SITE.waystreamEmbedLandscape);
  const online = useOnline();
  // Set by the tap: which of Waystream's two players, for the width at that moment, then kept
  const [loaded, setLoaded] = useState<'portrait' | 'landscape' | null>(null);
  useEffect(() => {
    if (loaded) frame.current?.focus();
  }, [loaded]);
  if (!on) return null;
  const play = () => online && setLoaded(window.matchMedia(WIDE).matches ? 'landscape' : 'portrait');
  const [sunday, monday] = SITE.meetings;
  const newTab = { target: '_blank', rel: 'noopener noreferrer' } as const;

  return (
    <section
      id="listen"
      aria-labelledby="listen-title"
      className={`listen ${summitOn ? 'theme-plum listen-summit' : 'theme-dark'} relative isolate scroll-mt-16`}
      style={{ '--lx': '8%', '--ly': '0%', '--light-strength': '0.14' } as CSSProperties}
    >
      {/* Phones: words, then the portrait player. Tablets: the portrait player beside the words. From 1000px: the words
          in one row (heading, then what to do), the landscape player under them. */}
      <div className="container-x grid gap-8 py-10 sm:py-14 md:max-[999px]:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:max-[999px]:items-center md:max-[999px]:gap-10 min-[1000px]:gap-9 lg:py-16">
        <div className="min-w-0 min-[1000px]:grid min-[1000px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] min-[1000px]:items-end min-[1000px]:gap-x-14">
          <div className="min-w-0">
          <p className="flex items-center gap-3 text-xs text-champagne-300">
            <Headphones className="h-4 w-4" aria-hidden="true" />
            <ListenStatus live={live} />
          </p>
          <h2 id="listen-title" className="mt-4 text-balance font-heading text-step-3 font-medium leading-[1.04] tracking-[-0.02em] text-fg-strong">
            {/* A line never starts with the title's hyphen */}
            {title.replace(/ - /g, '\u00a0- ') || (
              <>
                Listen <em>live</em>, wherever you are
              </>
            )}
          </h2>
          {summitOn && special && (
            <p className="mt-3 text-sm text-fg">
              {special.name}, {eventWhen(special, false)}
            </p>
          )}
          </div>
          <div className="min-w-0">
          {embed && (
            <p className="js-only mt-4 max-w-md text-step-0 min-[1000px]:mt-0 text-fg [text-wrap:pretty]">
              Tap play to hear the meeting as it happens. Audio uses less data than video.
            </p>
          )}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1">
            {!embed && (
              <a href={SITE.waystreamLiveUrl} {...newTab} className="btn btn-primary mr-2">
                <Headphones className="h-4 w-4" aria-hidden="true" />
                Listen live
              </a>
            )}
            <a href={SITE.waystreamLiveUrl} {...newTab} className="link-quiet inline-flex min-h-11 items-center gap-1.5 text-sm">
              Open in Waystream
              <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            {SITE.waystreamChannelUrl && (
              <a href={SITE.waystreamChannelUrl} {...newTab} className="link-quiet inline-flex min-h-11 items-center gap-1.5 text-sm">
                Waystream channel
                <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </div>
          </div>
        </div>

        <div className="min-w-0">
          {embed && (
            <div className="listen-player js-only" data-lock={loaded ?? undefined}>
              {loaded ? (
                <iframe
                  ref={frame}
                  src={loaded === 'landscape' ? SITE.waystreamEmbedLandscape : SITE.waystreamEmbedPortrait}
                  title={`Live audio player, ${SITE.name} on Waystream`}
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  sandbox="allow-scripts allow-same-origin allow-popups allow-presentation"
                  // Waystream's own embed code asks for scrolling="no" (obsolete in HTML, still honoured)
                  {...({ scrolling: 'no' } as object)}
                  className="block h-full w-full border-0"
                />
              ) : (
                /* The poster: the player's shape, our words. One tap loads Waystream's player in the same box. */
                <button type="button" onClick={play} className="listen-poster group" aria-describedby="listen-poster-note">
                  <span aria-hidden="true" className="listen-poster-art">
                    <img src="/brand/logo-mark-192.webp" alt="" width={96} height={96} loading="lazy" decoding="async" />
                  </span>
                  <span className="listen-poster-body">
                    <span className="text-xs text-champagne-300">
                      <ListenStatus live={live} />
                    </span>
                    <span className="listen-poster-title">{summitOn && special ? special.name : 'Sunday and Monday gatherings, live in audio'}</span>
                    <span className="block text-sm text-fg-muted">{SITE.name}</span>
                    <span className="listen-poster-play">
                      <span className="listen-poster-button">
                        <Play className="ml-1 h-8 w-8 fill-current" aria-hidden="true" />
                      </span>
                      <span className="text-base font-bold text-fg-strong">{!online ? 'You are offline' : live ? 'Play live audio' : 'Open the player'}</span>
                    </span>
                    <span id="listen-poster-note" className="block text-sm leading-snug text-fg-muted">
                      {online
                        ? 'Plays from Waystream, which may use its own cookies and analytics.'
                        : 'The player can load when your connection is back.'}
                    </span>
                  </span>
                </button>
              )}
            </div>
          )}
          <p className="mt-4 max-w-[56.25rem] text-sm leading-relaxed text-fg-muted [text-wrap:pretty]">
            Audio streams during our gatherings: {sunday.day}s {formatTime(sunday.time)} and {monday.day}s {formatTime(monday.time)} {SITE.timezoneLabel}
            {special ? `, and the ${special.name}, ${eventWhen(special, false)}` : ''}. Between them,{' '}
            <a href={SITE.social.youtube} {...newTab} className="link-quiet inline-flex items-center gap-1 text-fg">
              <Youtube className="h-3.5 w-3.5" aria-hidden="true" />
              watch on YouTube<span className="sr-only"> (opens in a new tab)</span>
            </a>{' '}
            or see{' '}
            <a href="#next-gathering" onClick={onAnchorClick} className="link-quiet text-fg">
              the next gathering
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
