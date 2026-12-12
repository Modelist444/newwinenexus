import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowUpRight, Headphones, Play, Youtube } from 'lucide-react';
import { SITE, formatTime } from '../../data/site';
import { eventWhen, featuredEvent } from '../../data/events';
import { upcoming, useNow, useWrittenAt } from '../../lib/live';
import { onAnchorClick } from '../../lib/scroll';
import { ListenStatus, useListen } from '../ui/ListenLive';
import { FlyerPicture } from '../ui/FlyerPicture';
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
  // The poster stays, its button turning, until the player has loaded; then focus moves into the player
  const [frameReady, setFrameReady] = useState(false);
  useEffect(() => {
    // Into the player as soon as it is there (the poster's button, now gone or disabled, would leave focus nowhere),
    // and again once it has loaded if focus has gone back to the page
    if (loaded && (!frameReady || document.activeElement === document.body)) frame.current?.focus();
  }, [loaded, frameReady]);
  if (!on) return null;
  const play = () => online && setLoaded(window.matchMedia(WIDE).matches ? 'landscape' : 'portrait');
  const [sunday, monday] = SITE.meetings;
  const newTab = { target: '_blank', rel: 'noopener noreferrer' } as const;

  // The broadcast's title: its theme in the site's italic, the rest as given (a line never starts with its hyphen)
  const [theme, ...rest] = title.split(' - ');
  const loading = !!loaded && !frameReady;
  // Between gatherings the poster says when the next one starts, so nobody taps into a silent player unwarned
  const next = upcoming(now ?? writtenAt).meeting;

  return (
    <section
      id="listen"
      aria-labelledby="listen-title"
      className={`listen ${summitOn ? 'theme-plum listen-summit' : 'theme-dark'} relative isolate scroll-mt-[88px]`}
      style={{ '--lx': '8%', '--ly': '0%', '--light-strength': '0.14' } as CSSProperties}
    >
      <div className="container-x py-12 sm:py-16 lg:py-20">
        <p className="eyebrow is-lit">
          <span>Listen live</span>
        </p>
        <h2 id="listen-title" className="mt-5 max-w-[52rem] text-balance font-heading text-step-3 font-medium leading-[1.04] tracking-[-0.02em] text-fg-strong">
          {title ? (
            <>
              <em>{theme}</em>
              {rest.length > 0 && (
                <>
                  {'\u00a0-'}
                  {/* Wide screens: the theme on its own line, the rest under it */}
                  <br className="hidden min-[1000px]:block" />
                  <span className="min-[1000px]:hidden"> </span>
                  {rest.join(' - ')}
                </>
              )}
            </>
          ) : (
            <>
              Listen <em>live</em>, wherever you are
            </>
          )}
        </h2>

        {/* The player first, under the heading, then what to do: one column to 1000px (the portrait player), then the
            landscape player with the words under it in two columns. (.listen-body in index.css) */}
        <div className="listen-body mt-8 sm:mt-10">
          <div className="listen-side min-w-0">
            {embed && (
              <p className="js-only max-w-md text-step-0 text-fg [text-wrap:pretty]">
                {live ? 'Tap play to hear the meeting as it happens.' : 'Tap play during a gathering to hear it live.'} Audio uses less data than
                video.
              </p>
            )}
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1">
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
            <p className="listen-note mt-5 max-w-md text-sm leading-relaxed text-fg [text-wrap:pretty]">
              Audio streams during our gatherings: {sunday.day}s {formatTime(sunday.time)} and {monday.day}s {formatTime(monday.time)}{' '}
              {SITE.timezoneLabel}
              {special && !summitOn ? `, and the ${special.name}, ${eventWhen(special, false)}` : summitOn ? ', and every session of the summit' : ''}.
              Between them,{' '}
              <a href={SITE.social.youtube} {...newTab} className="link-quiet inline-flex items-center gap-1">
                <Youtube className="h-3.5 w-3.5" aria-hidden="true" />
                watch on YouTube<span className="sr-only"> (opens in a new tab)</span>
              </a>{' '}
              or see{' '}
              <a href="#next-gathering" onClick={onAnchorClick} className="link-quiet">
                the next gathering
              </a>
              .
            </p>
          </div>

          {embed && (
            <div className="listen-stage min-w-0">
              <div className="listen-frame js-only" data-lock={loaded ?? undefined}>
                {/* Our own caption, always there (so nothing moves): Waystream's player may show no title of its own */}
                <p className="listen-caption">
                  <span className="whitespace-nowrap text-champagne-300">{frameReady ? 'Now playing' : 'Live audio'}</span>
                  <span aria-hidden="true" className="text-fg-muted">·</span>
                  <span className="min-w-0 truncate">{frameReady && summitOn && special ? special.name : 'Waystream'}</span>
                </p>
                <div className="listen-player">
                  {loaded && (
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
                      onLoad={() => setFrameReady(true)}
                      className="block h-full w-full border-0"
                    />
                  )}
                  {/* The poster: the player's shape, our words. It stays, with the button turning, until the player has loaded. */}
                  {!frameReady && (
                    <button
                      type="button"
                      onClick={play}
                      disabled={loading}
                      aria-busy={loading || undefined}
                      className="listen-poster group"
                      aria-describedby="listen-poster-note"
                    >
                      <span aria-hidden="true" className={`listen-poster-art ${summitOn && special?.flyer ? 'is-flyer' : ''}`}>
                        {summitOn && special?.flyer ? (
                          <FlyerPicture flyer={special.flyer} decorative sizes="(min-width: 1000px) 13rem, 8rem" wideSizes="13rem" wideFrom={100000} className="h-full w-full object-cover" />
                        ) : (
                          <img src="/brand/logo-mark-192.webp" alt="" width={96} height={96} loading="lazy" decoding="async" />
                        )}
                      </span>
                      <span className="listen-poster-body">
                        {live && (
                          <span className="text-xs text-champagne-300">
                            <ListenStatus live />
                          </span>
                        )}
                        <span className="listen-poster-title">{summitOn && special ? special.name : 'Sunday and Monday gatherings, live in audio'}</span>
                        <span className="block text-sm text-fg">{SITE.name}</span>
                        <span className="listen-poster-play">
                          <span className={`listen-poster-button ${loading ? 'is-loading' : ''}`}>
                            {loading ? <span className="listen-spinner" /> : <Play className="ml-1 h-8 w-8 fill-current" aria-hidden="true" />}
                          </span>
                          <span className="text-base font-bold text-fg-strong">
                            {loading
                              ? 'Loading the player'
                              : !online
                                ? 'You are offline'
                                : live
                                  ? 'Play live audio'
                                  : 'Open the player'}
                          </span>
                        </span>
                        {!live && online && !loading && (
                          <span className="block text-sm font-bold text-champagne-300">
                            Next live: {next.day} {formatTime(next.time)} {SITE.timezoneLabel}
                          </span>
                        )}
                        {online && !loading && <span className="block text-sm leading-snug text-fg">Tap to load the player, then press play inside it.</span>}
                        <span id="listen-poster-note" className="block text-sm leading-snug text-fg">
                          {online
                            ? 'Plays from Waystream, which may use its own cookies and analytics.'
                            : 'The player can load when your connection is back.'}
                        </span>
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
