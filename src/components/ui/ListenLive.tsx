import type { CSSProperties } from 'react';
import { ArrowUpRight, Headphones } from 'lucide-react';
import { SITE } from '../../data/site';
import { eventById, eventStatus, featuredEvent } from '../../data/events';
import { upcoming, useNow } from '../../lib/live';
import { onAnchorClick } from '../../lib/scroll';

/**
 * Live audio on Waystream (src/data/site.ts). With the embed settings filled in, Waystream's own player is on the
 * page (ListenPlayer.tsx, #listen) and every "Listen live" here takes the visitor to it. Without them, every "Listen
 * live" opens the live page in a new tab.
 *
 * "Live now" only while a weekly meeting is on (Sunday 9:30 AM and Monday 4:30 PM WAT, src/data/site.ts) or while the
 * featured special gathering is happening (src/data/events.ts). Otherwise the label says "Listen on Waystream" and
 * claims nothing. Until the browser knows the time (the first HTML, and visitors without JavaScript) it is never live.
 */
export function useListen() {
  const now = useNow(60_000);
  const meetingLive = !!(now && upcoming(now).live);
  const special = now ? featuredEvent(now) : null;
  const gatheringLive = special?.status === 'happening';
  const titleEvent = SITE.liveTitleEvent ? eventById(SITE.liveTitleEvent) : undefined;
  const title =
    SITE.liveTitle && (!SITE.liveTitleEvent || (now && titleEvent && eventStatus(titleEvent, now) === 'happening')) ? SITE.liveTitle : '';
  return { on: !!SITE.waystreamLiveUrl, live: meetingLive || gatheringLive, title };
}

/** With the embed set, every Listen live goes to the player on this page (#listen); without it, to Waystream in a new tab */
const EMBED = !!(SITE.waystreamEmbedPortrait && SITE.waystreamEmbedLandscape);
const target = EMBED
  ? ({ href: '#listen', onClick: onAnchorClick } as const)
  : ({ href: SITE.waystreamLiveUrl, target: '_blank', rel: 'noopener noreferrer' } as const);
const where = EMBED ? 'go to the audio player' : 'in audio on Waystream (opens in a new tab)';
const NEW_TAB = { target: '_blank', rel: 'noopener noreferrer' } as const;

/** "Live now" with a breathing dot, or "Listen on Waystream" */
export function ListenStatus({ live, className = '' }: { live: boolean; className?: string }) {
  return live ? (
    <span className={`inline-flex items-center gap-2 font-bold uppercase tracking-[0.16em] ${className}`}>
      <span aria-hidden="true" className="live-dot-halo h-2 w-2 rounded-full bg-champagne-300" />
      Live now
    </span>
  ) : (
    <span className={`font-bold uppercase tracking-[0.16em] ${className}`}>Listen on Waystream</span>
  );
}

/** The "Listen live" button: a link to the live page, in a new tab */
export function ListenButton({ className = 'btn btn-primary', live, title }: { className?: string; live: boolean; title?: string }) {
  if (!SITE.waystreamLiveUrl) return null;
  return (
    <a
      {...target}
      className={className}
      aria-label={`Listen live${title ? `: ${title}` : ''}${live ? ', live now' : ''}, ${where}`}
    >
      <Headphones className="h-4 w-4" aria-hidden="true" />
      Listen live
    </a>
  );
}

/**
 * A quiet one-line link for tight places (the hero's meeting strip, the next-gathering card): "Listen live" and,
 * after it, "Live now" or "on Waystream". One line, the same height either way, so nothing moves when it turns live.
 */
export function ListenLink({ className = '', large = false }: { className?: string; /** the hero strip's size */ large?: boolean }) {
  const { on, live, title } = useListen();
  if (!on) return null;
  // The status sits beside the link, not inside it, so the link's underline stays under "Listen live" alone
  return (
    <span className={`inline-flex min-h-11 items-center gap-2.5 ${large ? 'gap-3' : 'text-sm'} ${className}`}>
      <a
        {...target}
        className={`link-quiet inline-flex min-h-11 items-center ${large ? 'gap-3 text-lg font-semibold' : 'gap-2'}`}
        aria-label={`Listen live${title ? `: ${title}` : ''}${live ? ', live now' : ''}, ${where}`}
      >
        {large ? (
          <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-champagne-300 text-ink-950">
            <Headphones className="h-5 w-5" />
          </span>
        ) : (
          <Headphones className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
        )}
        Listen live
      </a>
      <span aria-hidden="true" className="inline-flex items-center gap-1.5 whitespace-nowrap text-fg-muted">
        {live ? (
          <>
            <span className="live-dot-halo h-2 w-2 rounded-full bg-champagne-300" />
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-champagne-300">Live now</span>
          </>
        ) : (
          <span className={large ? 'text-sm' : ''}>on Waystream</span>
        )}
      </span>
    </span>
  );
}

/**
 * The Listen live card (Watch): the status, the broadcast's title while the summit is on, one clear button to the
 * player (or to Waystream without the embed), the links out, and an honest word about data.
 */
export function ListenCard({ id, className = "" }: { id: string; className?: string }) {
  const { on, live, title } = useListen();
  if (!on) return null;
  const [sunday, monday] = SITE.meetings;
  return (
    <aside
      aria-labelledby={id}
      className={`listen-card theme-dark light relative isolate overflow-hidden rounded-card ring-1 ring-inset ring-champagne-300/15 ${className}`}
      style={{ '--lx': '8%', '--ly': '0%', '--light-strength': '0.16' } as CSSProperties}
    >
      <div className="grid gap-7 p-6 sm:p-10 md:grid-cols-[auto_minmax(0,1fr)] md:items-center md:gap-10 lg:p-12">
        {/* The sound mark: the logo's ring around headphones, quiet unless live */}
        <span
          aria-hidden="true"
          className={`grid h-20 w-20 place-items-center rounded-full border sm:h-28 sm:w-28 ${
            live ? 'border-champagne-300/70 shadow-[0_0_36px_rgb(254_218_182/0.22)]' : 'border-champagne-300/30'
          }`}
        >
          <span className="grid h-12 w-12 place-items-center rounded-full bg-champagne-400 text-ink-900 sm:h-16 sm:w-16">
            <Headphones className="h-6 w-6 sm:h-7 sm:w-7" />
          </span>
        </span>
        <div className="min-w-0">
          <p aria-live="polite" className="text-xs text-champagne-300">
            <ListenStatus live={live} />
          </p>
          <h3 id={id} className="mt-3 font-heading text-step-3 font-medium leading-[1] tracking-[-0.02em] text-fg-strong">
            Listen <em>live</em>, wherever you are
          </h3>
          {title ? (
            <p className="mt-3 max-w-2xl text-step-0 text-fg-strong [text-wrap:pretty]">{title.replace(/ - /g, '\u00a0- ')}</p>
          ) : (
            <p className="mt-3 max-w-2xl text-step-0 text-fg [text-wrap:pretty]">
              {sunday.name} on {sunday.day}s and {monday.name.replace(/ \(.*\)$/, '')} on {monday.day}s, in audio as they happen.
            </p>
          )}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ListenButton live={live} title={title} className="btn btn-primary" />
            {EMBED && (
              <a href={SITE.waystreamLiveUrl} {...NEW_TAB} className="link-quiet inline-flex min-h-11 items-center gap-1.5 text-sm">
                Open in Waystream
                <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            {SITE.waystreamChannelUrl && (
              <a href={SITE.waystreamChannelUrl} {...NEW_TAB} className="link-quiet inline-flex min-h-11 items-center gap-1.5 text-sm">
                Waystream channel
                <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </div>
          <p className="mt-4 text-sm text-fg">
            {EMBED
              ? 'The player sits near the top of the page and keeps playing while you browse. Audio uses less data than video.'
              : 'Opens in Waystream, in a new tab. Audio uses less data than video.'}
          </p>
        </div>
      </div>
    </aside>
  );
}
