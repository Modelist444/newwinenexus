import { useEffect, useState, type CSSProperties } from 'react';
import { ArrowRight, CalendarPlus, Download, MapPin, Play, Share2 } from 'lucide-react';
import { SITE, formatTime, type Meeting } from '../../data/site';
import { SPECIAL_GATHERINGS } from '../../data/gatherings';
import { EVENTS, armsWide, crowdHandsUp, kneelingPrayer, listening, purpleBanner, type Photo as PhotoData } from '../../data/photos';
import { meetingIcsUrl, nextOccurrence } from '../../lib/calendar';
import { countdown, fillLevel, josDate, localTime, nextStart, upcoming, useNow, useWrittenAt, visitorZone } from '../../lib/live';
import { onAnchorClick } from '../../lib/scroll';
import { Photo } from '../ui/Photo';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { ActMark, Vessel } from '../ui/Vessel';

/**
 * A photo for each special gathering, from the ministry's own photographs. Only the summit has photos of its own; the
 * other two show moments from the summit and say so in a caption, so no photo passes for a gathering it is not from.
 */
const SPECIAL_PHOTOS: Record<string, { photo: PhotoData; focal?: readonly [number, number]; fromSummit?: boolean } | undefined> = {
  'prayer-surges': { photo: kneelingPrayer, focal: [72, 45], fromSummit: true },
  'healing-streams': { photo: crowdHandsUp, fromSummit: true },
  'i-nwas': { photo: purpleBanner },
};

const MEETING_PHOTO = { 'supernatural-quantum-leap': armsWide, 'school-of-the-spirit': listening } as const;

/**
 * The next gathering, live: a countdown in days, hours and minutes, the start in WAT and in the visitor's own time,
 * While a meeting is on it says so and offers the live stream.
 * Before the browser knows the time (the prerendered page, and visitors without JavaScript) it shows the next
 * gathering as of the build: its name, day, date and time in WAT, never an empty countdown. Once the page is running
 * that becomes the live countdown.
 */
function NextGathering() {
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
      <div className="grid gap-7 p-6 sm:gap-8 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:p-12">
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
            {live && SITE.liveUrl ? (
              <a href={SITE.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary px-4">
                <Play className="h-4 w-4" aria-hidden="true" />
                Watch live
              </a>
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
            {live ? (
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
        </div>

        {live && SITE.liveUrl ? (
          /* While live: one large target to the stream, the logo's ring around a play mark */
          <a
            href={SITE.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Watch ${next.meeting.name} live on YouTube`}
            className="group mx-auto hidden h-44 w-44 place-items-center sm:grid rounded-full border border-champagne-300/60 shadow-[0_0_40px_rgb(254_218_182/0.25)] transition-transform duration-500 hover:scale-105 sm:h-56 sm:w-56 lg:mx-0"
          >
            <span className="grid h-20 w-20 place-items-center rounded-full bg-champagne-400 text-ink-900">
              <Play className="ml-1 h-8 w-8 fill-current" aria-hidden="true" />
            </span>
          </a>
        ) : (
          /* The countdown is the vessel filling toward the gathering (docs/origin.md): the ring's level is the time
             passed since the last gathering ended, and the figures sit inside it. To the minute; nothing ticks every
             second. Before the time is known: the date and time, and the level as of the build. */
          <div className="countdown-vessel mx-auto lg:mx-0">
          <Vessel level={level} className="countdown-ring">
          <dl className="relative flex gap-[clamp(0.9rem,3.5vw,1.6rem)] text-center" aria-hidden={left ? undefined : true}>
            {(left
              ? [
                  ['Days', String(left.days).padStart(2, '0'), 'days'],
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
                  <span className="numeral block text-[clamp(2rem,9vw,2.65rem)] tabular-nums sm:text-[2.85rem] lg:text-[3.25rem]">{value}</span>
                  <span aria-hidden="true" className="mt-1.5 block text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-fg">
                    {label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
          </Vessel>
          <p aria-hidden="true" className="mt-4 text-center text-xs font-bold uppercase tracking-[0.16em] text-accent">
            {left ? 'Filling toward ' + next.meeting.day : 'The next gathering'}
          </p>
          </div>
        )}
      </div>
    </div>
  );
}

/** "8:30 AM in London": the visitor's own time for a meeting. Shown only in the browser, and not to visitors on WAT. */
function YourTime({ meeting }: { meeting: Meeting }) {
  const now = useNow(60_000);
  const zone = now ? visitorZone(now) : null;
  if (!now || !zone || zone.sameAsJos) return null;
  const { start } = nextOccurrence(meeting, now);
  return (
    <p className="mt-3 text-step-0 font-semibold text-fg-strong">
      {localTime(start, false)} in {zone.city}
      <span className="font-normal text-fg-muted"> (your time)</span>
    </p>
  );
}

const FLYER_SRC = encodeURI(SITE.downloads.meetingsFlyer);
// Lighter WebP copies of that flyer for display only; Download and Share use the original above.
// If the flyer JPG is replaced, regenerate these two (400 and 640 px wide) or the old flyer will show.
// The alt text leaves out the street address: the current flyer still prints the old one.
const FLYER_WEBP = '/images/flyer/sunday-and-monday-flyer-400.webp 400w, /images/flyer/sunday-and-monday-flyer-640.webp 640w';
const FLYER_ALT =
  "Meetings flyer: Supernatural Quantum Leap with Babs Adewunmi, Sundays 9:30 AM and Mondays 4:30 PM, at the Newwine Nexus Centre in Jos.";

function useShareFlyer() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const share = async () => {
    const [sunday, monday] = SITE.meetings;
    const text = `Join us at ${SITE.name}: ${sunday.day}s ${formatTime(sunday.time)} and ${monday.day}s ${formatTime(monday.time)} (${SITE.timezoneLabel}), ${SITE.venue.short}.`;
    const url = `${SITE.url}/#gatherings`;
    try {
      if (navigator.share) {
        // Share the flyer image itself where the device supports sharing files
        try {
          const blob = await (await fetch(FLYER_SRC)).blob();
          const file = new File([blob], 'new-wine-meetings.jpg', { type: blob.type || 'image/jpeg' });
          if (navigator.canShare?.({ files: [file] })) {
            await navigator.share({ files: [file], title: SITE.name, text });
            return;
          }
        } catch {
          /* fall through to sharing the link */
        }
        await navigator.share({ title: SITE.name, text, url });
        return;
      }
      await navigator.clipboard.writeText(`${text} ${url}`);
      setStatus('copied');
      window.setTimeout(() => setStatus('idle'), 2500);
    } catch (err) {
      // The visitor closing the share sheet is not an error
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setStatus('error');
      window.setTimeout(() => setStatus('idle'), 2500);
    }
  };

  return { share, status };
}

/** The mark for each special gathering, in the order of SPECIAL_GATHERINGS: ink line, plum, champagne */
const MARK = ['bg-ink-900', 'bg-plum-3', 'bg-champagne-300'];
/** How a month holding that gathering is filled on the calendar (the monthly one is a line instead) */
const FILL = ['', 'bg-plum-3 text-ivory-50', 'bg-champagne-300 text-ink-900'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * The year at a glance: twelve months. A gathering held every month runs as a line along the bottom; the others
 * fill the months they fall in, with their names. A picture of the list below it (which carries the same facts in
 * words), so it is hidden from screen readers.
 */
function YearCalendar() {
  const everyMonth = SPECIAL_GATHERINGS.findIndex((g) => g.months.length === 12);
  // This month, marked after the page has loaded (the prerendered page cannot know the date)
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => setNow(new Date().getMonth()), []);
  return (
    // Drawn for the eye only: the list below it says the same in words
    <div aria-hidden="true" className="mt-10">
    <ol className="grid grid-cols-6 overflow-hidden rounded-t-card border border-line md:grid-cols-12">
      {MONTHS.map((m, i) => {
        const j = SPECIAL_GATHERINGS.findIndex((g, k) => k !== everyMonth && g.months.includes(i + 1));
        const borders = `${i % 6 ? 'border-l border-line' : ''} ${i >= 6 ? 'border-t border-line md:border-t-0' : ''} ${i === 6 ? 'md:border-l' : ''}`;
        return (
          <li
            key={m}
            className={`relative flex min-h-24 flex-col justify-between gap-2 p-2.5 sm:min-h-28 sm:p-4 ${borders} ${j >= 0 ? FILL[j] : 'text-fg-strong'}`}
          >
            <span className="flex flex-col items-start gap-1 font-heading text-lg font-medium sm:text-xl">
              {m}
              {now === i && (
                <span className="rounded-full bg-champagne-300 px-1.5 py-0.5 font-body text-[0.625rem] font-bold uppercase leading-none tracking-[0.1em] text-ink-900">
                  Now
                </span>
              )}
            </span>
            {j >= 0 && (
              <span className={`text-[0.6875rem] font-bold leading-tight tracking-tight sm:text-sm sm:tracking-normal ${SPECIAL_GATHERINGS[j].short ? 'whitespace-nowrap' : ''}`}>{SPECIAL_GATHERINGS[j].short ?? SPECIAL_GATHERINGS[j].title}</span>
            )}
          </li>
        );
      })}
    </ol>
    {/* The monthly gathering runs the whole year: one labelled band under every month */}
    {everyMonth >= 0 && (
      <div className={`flex min-h-9 items-center rounded-b-card px-3 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ivory-50 sm:px-4 sm:text-xs ${MARK[everyMonth]}`}>
        {SPECIAL_GATHERINGS[everyMonth].short ?? SPECIAL_GATHERINGS[everyMonth].title} · {SPECIAL_GATHERINGS[everyMonth].when}
      </div>
    )}
    </div>
  );
}

export function Gatherings() {
  const { share, status } = useShareFlyer();

  return (
    <section id="gatherings" aria-labelledby="gatherings-title" className="theme-paper section-y scroll-mt-16 has-act">
      <div className="container-x">
        {/* Movement II of the page (docs/origin.md): the vessel filling */}
        <ActMark n="II" words="Be filled." level={0.56} className="act-band" />
        <Reveal>
          <SectionHeading
            split
            medium
            id="gatherings-title"
            title={
              <>
                Every Sunday, every <em>Monday</em>
              </>
            }
          >
            <p>Two weekly gatherings at {SITE.venue.name}. Everyone is welcome. All times are West Africa Time (UTC+1).</p>
          </SectionHeading>
        </Reveal>

        <Reveal>
          <NextGathering />
        </Reveal>

        {/* Weekly meetings: giant numerals and rules instead of boxes */}
        <ul className="mt-14 grid border-t rule md:grid-cols-2">
          {SITE.meetings.map((meeting, i) => {
            const [time, ampm] = formatTime(meeting.time).split(' ');
            return (
              <li key={meeting.id} className={`group border-b rule py-10 md:py-14 ${i === 0 ? 'md:border-r md:pr-12' : 'md:pl-12'}`}>
                <Reveal delay={i * 0.1} className="h-full">
                  <article aria-labelledby={`${meeting.id}-title`} className="flex h-full flex-col">
                    <div className="frame mb-8 aspect-[4/3] overflow-hidden rounded-card">
                      <Photo blur={false}
                        photo={MEETING_PHOTO[meeting.id as keyof typeof MEETING_PHOTO]}
                        sizes="(min-width: 768px) 45vw, 100vw"
                        className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:scale-[1.03]"
                      />
                    </div>
                    <p className="eyebrow">Every {meeting.day}</p>
                    <p className="mt-6 flex items-start gap-3">
                      <span className="numeral text-[clamp(3rem,8vw,4.25rem)]">
                        {time.split(':')[0]}
                        <span className="numeral-colon">:</span>
                        {time.split(':')[1]}
                      </span>
                      <span className="mt-1 flex flex-col text-base font-bold leading-tight sm:text-lg">
                        <span className="text-fg-strong">{ampm}</span>
                        <span className="text-fg-muted">{SITE.timezoneLabel}</span>
                      </span>
                    </p>
                    <YourTime meeting={meeting} />
                    <h3 id={`${meeting.id}-title`} className="mt-7 text-3xl sm:text-4xl">
                      {meeting.name}
                    </h3>
                    <p className="mt-3 max-w-md text-fg">{meeting.description}</p>
                    <div className="mt-auto flex flex-wrap gap-x-6 gap-y-1 pt-6 text-sm">
                      <a
                        href={SITE.venue.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-quiet inline-flex min-h-11 items-center gap-2 text-fg"
                        aria-label={`Directions to ${SITE.venue.short}`}
                      >
                        <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                        {SITE.venue.short}
                      </a>
                      <a
                        href={meetingIcsUrl(meeting)}
                        className="link-quiet inline-flex min-h-11 items-center gap-2 text-fg"
                        aria-label={`Add ${meeting.name} to your calendar`}
                      >
                        <CalendarPlus className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                        Add to calendar
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>

        {/* Flyer: the one elevated object in the section */}
        <Reveal className="mt-16 md:mt-24">
          <aside aria-labelledby="flyer-title" className="grid items-center gap-10 md:grid-cols-[minmax(0,16.25rem)_1fr] lg:gap-20">
            <a
              href={FLYER_SRC}
              target="_blank"
              rel="noopener noreferrer"
              className="mx-auto block w-full max-w-60 overflow-hidden rounded-lg border border-line-strong bg-ivory-50 p-4 shadow-[var(--shadow-e1)] transition-shadow duration-500 md:mx-0 md:max-w-none [@media(hover:hover)]:hover:shadow-[var(--shadow-e2)]"
            >
              <picture>
                <source type="image/webp" srcSet={FLYER_WEBP} sizes="(min-width: 768px) 16.25rem, 16rem" />
                <img src={FLYER_SRC} alt={FLYER_ALT} width={889} height={1280} loading="lazy" decoding="async" className="h-auto w-full rounded-sm" />
              </picture>
            </a>
            <div>
              <p className="eyebrow">Our meetings flyer</p>
              <h3 id="flyer-title" className="mt-4 text-4xl sm:text-5xl">
                Bring someone with you
              </h3>
              <p className="lede mt-4">Share our Sunday and Monday flyer with a friend or family member, or save it to your phone.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button type="button" onClick={share} className="btn btn-primary">
                  <Share2 className="h-4 w-4" aria-hidden="true" />
                  Share the flyer
                </button>
                <a href={FLYER_SRC} download="new-wine-meetings.jpg" className="btn btn-secondary">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download
                </a>
              </div>
              <p role="status" className="mt-3 min-h-6 text-sm text-fg">
                {status === 'copied' && 'Invitation and link copied.'}
                {status === 'error' && 'Sharing is not available here. Use Download instead.'}
              </p>
            </div>
          </aside>
        </Reveal>

        {/* Special gatherings: the year as a calendar, then the gatherings themselves, keyed to its marks */}
        <div id="special-gatherings" className="mt-28 scroll-mt-24 md:mt-36">
          <Reveal>
            <p className="eyebrow">Through the year</p>
            <h3 className="mt-5 text-4xl sm:text-6xl">
              Special <em>gatherings</em>
            </h3>
            <p className="mt-2 text-fg">Held at {SITE.venue.name}.</p>
          </Reveal>
          <Reveal>
            <YearCalendar />
          </Reveal>
          <ul className="mt-10 grid gap-10 md:grid-cols-3 md:gap-10">
            {SPECIAL_GATHERINGS.map((g, i) => (
              <li key={g.id}>
                {SPECIAL_PHOTOS[g.id] && (
                  <figure className="mb-6">
                    <div className="frame aspect-[4/3] overflow-hidden rounded-panel">
                      <Photo
                        photo={SPECIAL_PHOTOS[g.id]!.photo}
                        focal={SPECIAL_PHOTOS[g.id]!.focal}
                        sizes="(min-width: 768px) 30vw, 100vw"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <figcaption className="mt-2 text-xs text-fg-muted">
                      {SPECIAL_PHOTOS[g.id]!.fromSummit ? `At the ${EVENTS.inwas.title}, ${EVENTS.inwas.when}` : EVENTS.inwas.when}
                    </figcaption>
                  </figure>
                )}
                <span aria-hidden="true" className={`block h-1.5 w-12 rounded-full ${MARK[i]}`} />
                <h4 className="mt-4 text-2xl sm:text-3xl">{g.title}</h4>
                <p className="mt-2 text-sm font-bold uppercase tracking-[0.14em] text-accent">{g.when}</p>
                <p className="mt-2 text-fg">{g.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
