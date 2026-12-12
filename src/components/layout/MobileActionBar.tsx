import { useEffect, useState } from 'react';
import { HandHeart, Headphones, Navigation, Sparkles } from 'lucide-react';
import { SITE, formatTime } from '../../data/site';
import { featuredEvent } from '../../data/events';
import { upcoming, useNow } from '../../lib/live';
import { onAnchorClick } from '../../lib/scroll';
import { useListen } from '../ui/ListenLive';

/**
 * Phones and small tablets: a fixed bar with the three things visitors come for.
 * Hidden on large screens, and hidden while the menu is open (the header sets data-menu-open on <html>).
 *
 * "Join us" has its own job, apart from the hero's "Plan your visit" (which opens the newcomer's guide): it goes to
 * the next gathering and its time (the countdown in Gatherings), and while a meeting is on it opens the live stream.
 * While a featured special gathering is happening (src/data/events.ts), it goes to that gathering instead, and goes
 * back to the weekly gathering by itself once the gathering's last day is over.
 *
 * It rises into view once the hero's own buttons have scrolled away, so the first screen has one primary button.
 * Without JavaScript it is simply always there (the hiding rule in index.css needs the .js class).
 */
function usePastHeroButtons(): boolean {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const el = document.getElementById('hero-actions');
    if (!el) {
      setPast(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => setPast(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return past;
}

export function MobileActionBar() {
  const now = useNow(60_000);
  const next = now ? upcoming(now) : null;
  const live = !!(next?.live && SITE.liveUrl);
  const special = now ? featuredEvent(now) : null;
  const summit = special?.status === 'happening' ? special : null;
  const shown = usePastHeroButtons();
  const listen = useListen();
  const item =
    'flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-full text-[0.8125rem] font-bold leading-none transition-colors';
  const join = `${item} bg-champagne-400 text-ink-900 hover:bg-champagne-300`;
  return (
    <nav
      aria-label="Quick actions"
      data-shown={shown ? '' : undefined}
      className="mobile-bar fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      <div className="mx-auto flex max-w-md gap-1 rounded-full border border-white/10 bg-ink-900/92 p-1.5 shadow-[var(--shadow-e3)] backdrop-blur-md">
        {summit ? (
          <a href={`#${summit.id}`} onClick={onAnchorClick} aria-label={`Join us: the ${summit.name}, happening now`} className={join}>
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Join us
          </a>
        ) : live ? (
          <a
            href={SITE.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Join us live now: ${next!.meeting.name} on YouTube (opens in a new tab)`}
            className={join}
          >
            <span aria-hidden="true" className="live-dot h-2 w-2 rounded-full bg-wine-500" />
            Join us live
          </a>
        ) : (
          <a
            href="#next-gathering"
            onClick={onAnchorClick}
            aria-label={
              next
                ? `Join us: next gathering, ${next.meeting.name}, ${next.meeting.day} ${formatTime(next.meeting.time)} ${SITE.timezoneLabel}`
                : 'Join us: the next gathering and its time'
            }
            className={join}
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Join us
          </a>
        )}
        {listen.on && (
          <a
            href={SITE.waystreamLiveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Listen live${listen.live ? ', live now' : ''}, in audio on Waystream (opens in a new tab)`}
            className={`${item} relative text-ivory-50 hover:bg-white/10`}
          >
            <Headphones className="h-4 w-4 text-champagne-300" aria-hidden="true" />
            {listen.live && <span aria-hidden="true" className="live-dot absolute left-[calc(50%+0.55rem)] top-2 h-2 w-2 rounded-full bg-wine-500 ring-2 ring-ink-900" />}
            Listen live
          </a>
        )}
        <a href="#give" onClick={onAnchorClick} className={`${item} text-ivory-50 hover:bg-white/10`}>
          <HandHeart className="h-4 w-4 text-champagne-300" aria-hidden="true" />
          Give
        </a>
        <a href={SITE.venue.directionsUrl} target="_blank" rel="noopener noreferrer" className={`${item} text-ivory-50 hover:bg-white/10`}>
          <Navigation className="h-4 w-4 text-champagne-300" aria-hidden="true" />
          Directions
        </a>
      </div>
    </nav>
  );
}
