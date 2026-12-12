import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { ArrowUpRight, Headphones, Youtube } from 'lucide-react';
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

/**
 * When the player may load, so it never competes with the hero, the headline or the opening: after the page's load
 * event and once the opening is over (index.html adds .intro-done, or there was no opening). Then at live times (a
 * weekly meeting on, or the featured gathering happening) as soon as the browser is idle, so it is ready when people
 * come to listen; at other times when the visitor scrolls near it.
 */
function useReadyToLoad(box: RefObject<HTMLElement | null>, live: boolean) {
  const [settled, setSettled] = useState(false);
  const [ready, setReady] = useState(false);
  // Offline (the site itself still opens from the service worker): no player until the connection is back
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
  useEffect(() => {
    const d = document.documentElement;
    const check = () => {
      const introOver = !d.classList.contains('intro') || d.classList.contains('intro-done');
      if (document.readyState === 'complete' && introOver) setSettled(true);
    };
    const mo = new MutationObserver(check);
    mo.observe(d, { attributes: true, attributeFilter: ['class'] });
    window.addEventListener('load', check);
    check();
    return () => {
      mo.disconnect();
      window.removeEventListener('load', check);
    };
  }, []);
  useEffect(() => {
    if (!settled || ready || !online) return;
    if (live) {
      // Safari has no requestIdleCallback: a short timeout instead
      const w = window as Partial<Window> & Window;
      if (typeof w.requestIdleCallback === 'function') {
        const id = w.requestIdleCallback(() => setReady(true), { timeout: 3000 });
        return () => w.cancelIdleCallback(id);
      }
      const id = window.setTimeout(() => setReady(true), 300);
      return () => window.clearTimeout(id);
    }
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setReady(true), { rootMargin: '400px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [settled, live, ready, online, box]);
  return { ready, online };
}

/**
 * Portrait or landscape for the current width. Once the visitor has used the player it keeps its orientation, so
 * rotating a phone or resizing the window never reloads it and cuts the audio. Using it is noticed only the way the
 * browser reports it to the page (focus moving into the frame); the player itself is never read or controlled.
 */
function useOrientation(frame: RefObject<HTMLIFrameElement | null>) {
  const [wide, setWide] = useState<boolean | null>(null);
  const [locked, setLocked] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(WIDE);
    let used = false;
    const onBlur = () =>
      window.setTimeout(() => {
        if (frame.current && document.activeElement === frame.current) {
          used = true;
          setLocked(true);
        }
      }, 0);
    const onChange = () => !used && setWide(mq.matches);
    setWide(mq.matches);
    window.addEventListener('blur', onBlur);
    mq.addEventListener('change', onChange);
    return () => {
      window.removeEventListener('blur', onBlur);
      mq.removeEventListener('change', onChange);
    };
  }, [frame]);
  return { orientation: (wide ? 'landscape' : 'portrait') as 'landscape' | 'portrait', known: wide !== null, locked };
}

/**
 * Listen live (the waystream* settings in src/data/site.ts): Waystream's own player on the page, ready to play.
 *
 * It sits right after the hero and the announcement, outside the part of the page that is swapped in after loading,
 * so it is never unmounted or re-created while the visitor scrolls: the audio carries on. It never autoplays, and it
 * is never read or controlled from here: visitors use Waystream's own controls. Its space is reserved in the first
 * HTML by CSS alone (.listen-player in index.css), so nothing moves when it loads. Visitors without JavaScript get the
 * links. Without the embed settings it falls back to a "Listen live" link.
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
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const embed = !!(SITE.waystreamEmbedPortrait && SITE.waystreamEmbedLandscape);
  const { ready, online } = useReadyToLoad(box, live);
  const { orientation, known, locked } = useOrientation(frame);
  if (!on) return null;
  const src = orientation === 'landscape' ? SITE.waystreamEmbedLandscape : SITE.waystreamEmbedPortrait;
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
              Press play in the player to hear the meeting as it happens. Audio uses less data than video.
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
            <div ref={box} className="listen-player js-only" data-lock={locked ? orientation : undefined}>
              {ready && known ? (
                <iframe
                  ref={frame}
                  src={src}
                  title={`Live audio player, ${SITE.name} on Waystream`}
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  sandbox="allow-scripts allow-same-origin allow-popups allow-presentation"
                  // Waystream's own embed code asks for scrolling="no" (obsolete in HTML, still honoured)
                  {...({ scrolling: 'no' } as object)}
                  className="block h-full w-full border-0"
                />
              ) : online ? (
                <span aria-hidden="true" className="listen-player-wait">
                  <Headphones className="h-7 w-7" />
                </span>
              ) : (
                <p className="listen-player-wait px-8 text-center text-sm text-fg">
                  You are offline. The player appears here when your connection is back.
                </p>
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
