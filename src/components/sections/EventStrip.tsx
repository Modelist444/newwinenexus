import { useEffect, useState } from 'react';
import { ArrowRight, MapPin, X, Youtube } from 'lucide-react';
import { SITE } from '../../data/site';
import { eventWhen, featuredEvent, statusLabel } from '../../data/events';
import { useNow, useWrittenAt } from '../../lib/live';
import { onAnchorClick } from '../../lib/scroll';
import { FlyerPicture } from '../ui/FlyerPicture';
import { ListenButton } from '../ui/ListenLive';

/** The key a closed announcement is remembered under, on the visitor's own device only (see the privacy page) */
export const hideKey = (id: string) => `nw-hide-${id}`;

/**
 * The featured special gathering (src/data/events.ts, `featured`), announced just below the hero from the deploy that
 * adds it until its last day is over: "Happening now" while it runs, "Coming up" before. Visitors can close it.
 *
 * It is in the first HTML, so visitors without JavaScript see it too. Before the first paint, the head script
 * (index.html; the build writes its line from the same data) hides it once the gathering is over or if this visitor
 * closed it, so it never appears and then jumps away. The status itself is worked out from the dates in Jos time.
 */
export function EventStrip() {
  const now = useNow(60_000);
  // As of the build until the browser knows the time, so the first render matches the HTML
  const writtenAt = useWrittenAt('next-gathering');
  const [closed, setClosed] = useState(false);
  const e = featuredEvent(now ?? writtenAt);

  useEffect(() => {
    try {
      if (e && localStorage.getItem(hideKey(e.id))) setClosed(true);
    } catch {
      /* storage blocked: it simply stays */
    }
  }, [e?.id]);

  if (!e || closed) return null;

  const close = () => {
    try {
      localStorage.setItem(hideKey(e.id), '1');
    } catch {
      /* storage blocked: closed for this visit only */
    }
    document.documentElement.classList.add('event-strip-off');
    setClosed(true);
    // Keyboard users carry on from the page, not from the top of the document
    const main = document.getElementById('main');
    main?.setAttribute('tabindex', '-1');
    main?.focus({ preventScroll: true });
  };

  const happening = e.status === 'happening';
  const where = e.venue ? `${e.venue.name}, ${SITE.venue.locality}` : '';
  const action = 'btn min-h-11 px-4 text-sm';
  // Phones: two buttons to a row, Listen live on its own row above them, so no button is ever left alone on a row
  const listenOn = happening && !!SITE.waystreamLiveUrl;
  const directions = !!e.venue?.atChurch;

  return (
    <section id="event-strip" aria-labelledby="event-strip-title" className="event-strip theme-plum relative border-y border-b-champagne-300/15 border-t-champagne-300/45">
      <div className="container-x relative grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-4 py-5 sm:gap-x-6 sm:py-6 xl:grid-cols-[auto_minmax(0,1fr)_auto] xl:gap-x-12">
        {e.flyer && (
          <a
            href={`#${e.id}`}
            onClick={onAnchorClick}
            tabIndex={-1}
            aria-hidden="true"
            className="block w-[4.5rem] shrink-0 self-start overflow-hidden rounded-md ring-1 ring-champagne-300/25 sm:w-24 md:row-span-2 md:w-40 xl:row-span-1 xl:self-center"
          >
            <FlyerPicture flyer={e.flyer} decorative sizes="(min-width: 640px) 6rem, 4.5rem" wideSizes="10rem" className="block h-auto w-full" />
          </a>
        )}
        <div className="min-w-0 pr-10 xl:pr-0">
          <p className="flex flex-wrap items-center gap-x-2 text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-champagne-300 sm:text-xs">
            {happening && <span aria-hidden="true" className="live-dot-halo h-2 w-2 rounded-full bg-champagne-300" />}
            {statusLabel(e, e.status)}
          </p>
          <h2 id="event-strip-title" className="mt-1.5 text-balance font-heading text-[1.25rem] font-medium leading-[1.1] tracking-[-0.02em] text-fg-strong sm:text-[1.75rem]">
            {e.name}
          </h2>
          {/* The theme as the summit's subtitle; the event keeps the name the ministry gives it */}
          {e.theme && <p className="mt-1 font-serif text-base italic leading-snug text-champagne-300 sm:text-lg">{e.theme}</p>}
          <p className="mt-1.5 text-sm text-fg sm:text-base">
            <span className="whitespace-nowrap">{eventWhen(e, false)}</span>
            {where && <span className="block">{where}</span>}
          </p>
          <a
            href={SITE.social.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="link-quiet mt-0.5 inline-flex min-h-11 items-center gap-2 text-sm"
            aria-label="The sessions on YouTube: our channel (opens in a new tab)"
          >
            <Youtube className="h-4 w-4 text-champagne-300" aria-hidden="true" />
            Sessions on YouTube
          </a>
        </div>
        <div className="col-span-2 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center md:col-span-1 md:col-start-2 xl:col-start-3 xl:justify-end xl:pr-12">
          {happening && <ListenButton live title={SITE.liveTitle} className={`${action} btn-primary col-span-2 sm:col-auto`} />}
          <a href={`#${e.id}`} onClick={onAnchorClick} className={`${action} ${listenOn ? 'btn-secondary' : 'btn-primary'} ${directions ? '' : 'col-span-2 sm:col-auto'}`}>
            See the details
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          {e.venue?.atChurch && (
            <a href={SITE.venue.directionsUrl} target="_blank" rel="noopener noreferrer" className={`${action} btn-secondary`}>
              <MapPin className="h-4 w-4 text-champagne-300" aria-hidden="true" />
              Directions
            </a>
          )}
        </div>
        {/* Closing needs JavaScript, so the button appears only with it. Inside the content edge, level with the status line. */}
        <button
          type="button"
          onClick={close}
          aria-label={`Close the announcement of the ${e.name}`}
          className="event-strip-close absolute right-2 top-3 sm:right-5 lg:right-9 grid h-11 w-11 place-items-center rounded-full text-fg transition-colors hover:bg-white/10 hover:text-fg-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne-300 sm:top-4"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
