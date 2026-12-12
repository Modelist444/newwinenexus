import type { CSSProperties } from 'react';
import { CalendarPlus, Headphones, MapPin, Youtube } from 'lucide-react';
import { SITE, formatTime } from '../../data/site';
import { meetingIcsUrl } from '../../lib/calendar';
import { countdown, fillLevel, josDate, localTime, nextStart, upcoming, useNow, useWrittenAt, visitorZone } from '../../lib/live';
import { onAnchorClick } from '../../lib/scroll';
import { Vessel } from '../ui/Vessel';
import { ListenButton, ListenLink } from '../ui/ListenLive';

/**
 * The next gathering, live: a countdown in days, hours and minutes, the start in WAT and in the visitor's own time,
 * While a meeting is on it says so and offers the live stream.
 * Before the browser knows the time (the prerendered page, and visitors without JavaScript) it shows the next
 * gathering as of the build: its name, day, date and time in WAT, never an empty countdown. Once the page is running
 * that becomes the live countdown.
 */
export function NextGathering() {
  const now = useNow(30_000);
  const writtenAt = useWrittenAt('next-gathering');
  const next = now ? upcoming(now) : nextStart(writtenAt);
  const live = !!(now && next.live);
  const left = now ? countdown(next.start, now) : null;
  // The vessel fills toward the gathering: as of now in the browser, as of the build in the prerendered page
  const level = fillLevel(now ?? writtenAt, next);
  const zone = now ? visitorZone(now) : null;

  // Visitors abroad see their own time in this slot; visitors on WAT (and the prerendered page) see the venue
  const abroad = !!(next && zone && !zone.sameAsJos);
  const yourTime = !abroad
    ? ''
    : live
      ? `Started at ${localTime(next!.start, false)} in ${zone!.city}, your time`
      : `${localTime(next!.start)} in ${zone!.city}, your time`;

  return (
    <div
      id="next-gathering"
      data-from={writtenAt.toISOString()}
      className="theme-dark light relative isolate mt-12 scroll-mt-24 overflow-hidden rounded-card ring-1 ring-inset ring-champagne-300/15"
      style={{ '--lx': '85%', '--ly': '0%', '--light-strength': '0.2' } as CSSProperties}
    >
      <div className="grid gap-7 p-6 sm:gap-8 sm:p-10 md:grid-cols-[1fr_auto] md:items-center lg:p-12">
        <div aria-live="polite">
          {live ? (
            <p className="inline-flex items-center gap-2.5 rounded-full bg-champagne-300 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-ink-900">
              <span aria-hidden="true" className="live-dot h-2 w-2 rounded-full bg-wine-500" />
              Live now
            </p>
          ) : (
            <p className="eyebrow is-lit">
              <span>Next gathering</span>
            </p>
          )}
          <h3 className="mt-5 font-heading text-step-4 font-medium leading-[0.95] tracking-[-0.03em] text-fg-strong">
            {next.meeting.name}
          </h3>
          <p className="mt-4 text-step-1 text-fg">
            {/* Phones: the time on its own line, with no dot left at a line's end or start */}
            {josDate(next.start)} <span aria-hidden="true" className="hidden sm:inline">· </span>
            <span className="block whitespace-nowrap sm:inline">
              {formatTime(next.meeting.time)} {SITE.timezoneLabel}
            </span>
          </p>
          <p className="mt-2 min-h-7 text-step-0">
            {abroad ? (
              <span className="font-semibold text-fg-strong">{yourTime}</span>
            ) : (
              <a href={SITE.venue.directionsUrl} target="_blank" rel="noopener noreferrer" className="link-quiet inline-flex items-center gap-2 text-fg">
                <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {SITE.venue.short}
              </a>
            )}
          </p>
          <div className="mt-7 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            {live && SITE.waystreamLiveUrl ? (
              <ListenButton live className="btn btn-primary px-4" />
            ) : (
              <a
                href={meetingIcsUrl(next.meeting)}
                className="btn btn-primary px-4"
                aria-label={`Add ${next.meeting.name} to your calendar`}
              >
                <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                Add to calendar
              </a>
            )}
            {live && SITE.liveUrl ? (
              <a href={SITE.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary px-4" aria-label={`${next.meeting.name} on YouTube (opens in a new tab)`}>
                <Youtube className="h-4 w-4" aria-hidden="true" />
                On YouTube
              </a>
            ) : live ? (
              <a href="#plan-visit" onClick={onAnchorClick} className="btn btn-secondary px-4">
                Plan your visit
              </a>
            ) : (
              <a href={SITE.venue.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary px-4">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Directions
              </a>
            )}
          </div>
          {!live && <ListenLink className="mt-3" />}
        </div>

        {live && SITE.waystreamLiveUrl ? (
          /* While live: one large target to the live audio, the logo's ring around headphones */
          <a
            href={SITE.waystreamLiveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Listen live to ${next.meeting.name} on Waystream (opens in a new tab)`}
            className="group mx-auto hidden h-44 w-44 place-items-center sm:grid rounded-full border border-champagne-300/60 shadow-[0_0_40px_rgb(254_218_182/0.25)] transition-transform duration-500 hover:scale-105 sm:h-56 sm:w-56 md:mx-0"
          >
            <span className="grid h-20 w-20 place-items-center rounded-full bg-champagne-400 text-ink-900">
              <Headphones className="h-8 w-8" aria-hidden="true" />
            </span>
          </a>
        ) : (
          /* The countdown is the vessel filling toward the gathering (docs/origin.md): the ring's level is the time
             passed since the last gathering ended, and the figures sit inside it. To the minute; nothing ticks every
             second. Before the time is known: the date and time, and the level as of the build. */
          <div className="countdown-vessel mx-auto md:mx-0">
          <Vessel level={level} className="countdown-ring">
          <dl className="relative flex gap-[clamp(0.9rem,3.5vw,1.6rem)] text-center" aria-hidden={left ? undefined : true}>
            {(left
              ? [
                  // No days on the last day: the hours and minutes alone
                  ...(left.days ? [['Days', String(left.days).padStart(2, '0'), 'days']] : []),
                  ['Hours', String(left.hours).padStart(2, '0'), 'hours'],
                  ['Minutes', String(left.minutes).padStart(2, '0'), 'minutes'],
                ]
              : [
                  // "14" over "December", then "9:30" over "AM WAT"
                  ['Date', josDate(next.start, false).split(' ')[0], josDate(next.start, false).split(' ')[1]],
                  ['Time', formatTime(next.meeting.time).split(' ')[0], `${formatTime(next.meeting.time).split(' ')[1]} ${SITE.timezoneLabel}`],
                ]
            ).map(([term, value, label]) => (
              <div key={term}>
                <dt className="sr-only">{term}</dt>
                <dd>
                  <span className="numeral block text-[clamp(2rem,9vw,2.65rem)] tabular-nums sm:text-[2.85rem] md:text-[2.25rem] lg:text-[3.25rem]">{value}</span>
                  <span aria-hidden="true" className="mt-1.5 block text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-fg">
                    {label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
          </Vessel>
          <p aria-hidden="true" className="mt-4 text-center text-xs font-bold uppercase tracking-[0.16em] text-accent">
            {left ? `Until ${next.meeting.day} ${formatTime(next.meeting.time)} ${SITE.timezoneLabel}` : 'The next gathering'}
          </p>
          </div>
        )}
      </div>
    </div>
  );
}
