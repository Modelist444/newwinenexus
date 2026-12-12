import { ArrowRight, CalendarPlus, Download, MapPin, Share2, Youtube } from 'lucide-react';
import { SITE, formatTime } from '../../data/site';
import {
  calendarYear,
  eventMonth,
  eventStatus,
  eventsOfYear,
  eventWhen,
  josDay,
  statusLabel,
  type EventStatus,
  type SpecialEvent,
} from '../../data/events';
import { EVENTS, GALLERY_STORIES, handOnHeart, purpleBanner, stolePrayer, type Photo as PhotoData } from '../../data/photos';
import { eventIcsUrl } from '../../lib/calendar';
import { useNow } from '../../lib/live';
import { onAnchorClick } from '../../lib/scroll';
import { useShareFile } from '../../hooks/useShareFile';
import { FlyerPicture } from '../ui/FlyerPicture';
import { Photo } from '../ui/Photo';
import { Reveal } from '../ui/Reveal';

/**
 * A photo for a special gathering, from the ministry's own photographs. Only the August summit has photos of its own;
 * the yearly ones show moments from it and say so in a caption, so no photo passes for a gathering it is not from.
 */
const EVENT_PHOTOS: Record<string, { photo: PhotoData; fromSummit?: boolean } | undefined> = {
  'prayer-surges': { photo: stolePrayer, fromSummit: true },
  'healing-streams': { photo: handOnHeart, fromSummit: true },
  'i-nwas-2026': { photo: purpleBanner },
};

/** Whether a gathering's photo story is in the Gallery (it appears once it has photos) */
const hasPhotos = (e: SpecialEvent) => !!e.gallery && !!GALLERY_STORIES.find((s) => s.id === e.gallery && s.photos.length > 0);

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_LONG: string[] = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** A small status tag: happening (lit, with the live dot), coming up (outlined) or past (quiet) */
function StatusTag({ e, status, onDark = false }: { e: SpecialEvent; status: EventStatus; onDark?: boolean }) {
  const base = 'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.6875rem] font-bold uppercase leading-none tracking-[0.12em]';
  if (status === 'happening')
    return (
      <span className={`${base} bg-champagne-300 text-ink-900`}>
        {e.start && <span aria-hidden="true" className="live-dot-soft h-1.5 w-1.5 rounded-full bg-ink-900" />}
        {statusLabel(e, status)}
      </span>
    );
  if (status === 'upcoming') return <span className={`${base} border border-current ${onDark ? 'text-champagne-300' : 'text-accent'}`}>{statusLabel(e, status)}</span>;
  return <span className={`${base} ${onDark ? 'bg-white/10 text-fg' : 'bg-ivory-200 text-fg-muted'}`}>{statusLabel(e, status)}</span>;
}

/**
 * The year at a glance: twelve months, each with the gatherings in it by name. This month is lit; months gone by are
 * quiet, and a gathering of this year that is over says "Past". A gathering held every month runs as a band beneath.
 * A picture of the cards below it (which say the same in words), so it is hidden from screen readers.
 */
function YearCalendar({ at }: { at: Date }) {
  const year = calendarYear(at);
  const list = eventsOfYear(year);
  const monthly = list.find((e) => e.months.length === 12 && e.every);
  const today = josDay(at);
  const thisYear = Number(today.slice(0, 4));
  const thisMonth = Number(today.slice(5, 7));
  return (
    <div aria-hidden="true" className="mt-10">
      <div className="flex items-baseline justify-between border-b border-line pb-3">
        <p className="font-heading text-2xl font-medium tracking-[-0.02em] text-fg-strong sm:text-3xl">{year}</p>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-fg-muted">{year === thisYear ? `This month: ${MONTHS_LONG[thisMonth - 1]}` : 'The year past'}</p>
      </div>
      <ol className="mt-4 grid grid-cols-4 gap-1.5 sm:gap-2 lg:grid-cols-6">
        {MONTHS.map((m, i) => {
          const month = i + 1;
          const isNow = year === thisYear && month === thisMonth;
          const gone = year < thisYear || (year === thisYear && month < thisMonth);
          const inMonth = list.filter((e) => e !== monthly && e.months.includes(month));
          return (
            <li
              key={m}
              className={`flex min-h-16 flex-col gap-2 rounded-panel p-2.5 sm:min-h-32 sm:p-3.5 ${
                isNow ? 'theme-dark bg-ink-900 shadow-[var(--shadow-e2)]' : gone ? 'bg-ivory-200/60' : 'bg-ivory-50 ring-1 ring-inset ring-line'
              }`}
            >
              <span className={`font-heading text-lg font-medium leading-none sm:text-xl ${isNow ? 'text-champagne-300' : gone ? 'text-fg-muted' : 'text-fg-strong'}`}>
                {m}
              </span>
              {/* Phones: a dot for each gathering (the names are in the featured card and the list below) */}
              {inMonth.length > 0 && (
                <span className="flex flex-wrap gap-1 sm:hidden">
                  {inMonth.map((e) => {
                    const status = eventStatus(e, at);
                    return (
                      <span
                        key={e.id}
                        className={`h-2.5 w-2.5 rounded-full ${
                          status === 'happening'
                            ? 'bg-champagne-300'
                            : status === 'past'
                              ? 'border border-dashed border-dusk'
                              : e.every
                                ? isNow
                                  ? 'border border-champagne-300'
                                  : 'border border-plum-3'
                                : isNow
                                  ? 'bg-white/70'
                                  : 'bg-plum-1'
                        }`}
                      />
                    );
                  })}
                </span>
              )}
              <span className="hidden flex-col gap-1.5 sm:flex">
                {inMonth.map((e) => {
                  const status = eventStatus(e, at);
                  const past = status === 'past';
                  const live = status === 'happening';
                  return (
                    <span
                      key={e.id}
                      className={`block rounded-md px-2 py-1.5 text-[0.6875rem] font-bold leading-tight sm:text-xs ${
                        live
                          ? 'bg-champagne-300 text-ink-900'
                          : past
                            ? 'border border-dashed border-dusk/70 text-fg-muted'
                            : e.every
                              ? isNow
                                ? 'border border-champagne-300/50 text-fg-strong'
                                : 'border border-plum-3/45 text-plum-3'
                              : isNow
                                ? 'bg-white/10 text-fg-strong'
                                : 'bg-plum-1 text-ivory-50'
                      }`}
                    >
                      {/* Short names on phones, where a month is about 110 px wide; the full name from 640 px */}
                      {e.short ? (
                        <>
                          <span className="sm:hidden">{e.short}</span>
                          <span className="hidden sm:inline">{e.name}</span>
                        </>
                      ) : (
                        e.name
                      )}
                      {/* One word on phones, so the tag never wraps */}
                      <span className="mt-1 block text-[0.6875rem] font-bold uppercase tracking-[0.08em]">
                        {live && e.start ? (
                          <>
                            <span className="sm:hidden">Now</span>
                            <span className="hidden sm:inline">Happening now</span>
                          </>
                        ) : past ? (
                          statusLabel(e, status!)
                        ) : e.every ? (
                          'Yearly'
                        ) : (
                          statusLabel(e, status!)
                        )}
                      </span>
                    </span>
                  );
                })}
              </span>
            </li>
          );
        })}
      </ol>
      {/* Phones: what the dots mean */}
      <p className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[0.8125rem] text-fg-muted sm:hidden">
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-champagne-300" />Now</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-plum-1" />Coming up</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full border border-plum-3" />Yearly</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full border border-dashed border-dusk" />Past</span>
      </p>
      {monthly && (
        <div className="mt-1.5 flex min-h-10 items-center gap-3 rounded-panel bg-plum-1 px-3 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ivory-50 sm:mt-2 sm:px-4 sm:text-xs">
          <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-champagne-300" />
          {monthly.short ?? monthly.name} · {monthly.every}
        </div>
      )}
    </div>
  );
}

/** The featured gathering in full: its flyer, dates, times, venue and who is ministering, then what to do next */
function FeaturedEvent({ e, status }: { e: SpecialEvent; status: EventStatus }) {
  const flyer = e.flyer;
  const { share, status: shareStatus } = useShareFile({
    src: flyer ? encodeURI(flyer.portrait.src) : '',
    fileName: `${e.id}.jpg`,
    title: e.name,
    text: `${e.name}${e.theme ? `: ${e.theme}` : ''}. ${eventWhen(e)}${e.venue ? `, ${e.venue.name}, ${SITE.venue.locality}` : ''}.`,
    url: `${SITE.url}/#${e.id}`,
  });
  const past = status === 'past';
  const ics = past ? null : eventIcsUrl(e);
  const directions = !past && e.venue?.atChurch;
  const photos = hasPhotos(e);

  return (
    <article id={e.id} aria-labelledby={`${e.id}-title`} className="theme-plum mt-12 scroll-mt-24 overflow-hidden rounded-card ring-1 ring-inset ring-champagne-300/15">
      <div className="grid gap-8 p-3 sm:gap-10 sm:p-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-10 lg:p-6 xl:gap-x-16">
        {flyer && (
          <a
            href={encodeURI(flyer.portrait.src)}
            target="_blank"
            rel="noopener noreferrer"
            className="block overflow-hidden rounded-[0.625rem] shadow-[var(--shadow-e2)] ring-1 ring-champagne-300/20 lg:col-start-1 lg:row-start-1 lg:self-start"
            aria-label={`Open the flyer full size: ${flyer.alt}`}
          >
            <FlyerPicture flyer={flyer} sizes="100vw" wideSizes="(min-width: 1280px) 43rem, (min-width: 1024px) 56vw, 100vw" className="block h-auto w-full" />
          </a>
        )}
        <div className="flex flex-col px-3 sm:px-5 lg:col-start-2 lg:row-start-1 lg:px-0 lg:pr-6 lg:pt-6">
          <p className="flex flex-wrap items-center gap-3">
            <StatusTag e={e} status={status} onDark />
            <span className="text-sm font-bold text-fg">{past ? `Held ${eventWhen(e)}` : eventWhen(e)}</span>
          </p>
          <h4 id={`${e.id}-title`} className="mt-5 font-heading text-step-3 font-medium leading-[1.02] tracking-[-0.02em] text-fg-strong">
            {e.name}
          </h4>
          {/* The serif italic on the paragraph itself, not an inner <em>: checkers misread inline text in a section the browser has not drawn yet */}
          {e.theme && (
            <p className="mt-3 font-serif text-step-2 font-normal italic leading-tight tracking-[-0.01em] text-champagne-300">{e.theme}</p>
          )}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            {directions && (
              <a href={SITE.venue.directionsUrl} target="_blank" rel="noopener noreferrer" className={`btn px-4 ${status === 'happening' ? 'btn-primary' : 'btn-secondary'}`}>
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Directions
              </a>
            )}
            {ics && (
              <a href={ics} download={`${e.id}.ics`} className={`btn px-4 ${status === 'upcoming' ? 'btn-primary' : 'btn-secondary'}`} aria-label={`Add to calendar: the ${e.name}`}>
                <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                Add to calendar
              </a>
            )}
            {photos && (
              <a href="#gallery" onClick={onAnchorClick} className="btn btn-primary">
                See the photos
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {past && !photos && (
              <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" className="btn btn-primary col-span-2" aria-label="Watch on YouTube: our channel (opens in a new tab)">
                <Youtube className="h-4 w-4" aria-hidden="true" />
                Watch on YouTube
              </a>
            )}
          </div>

          {!(past && !photos) && (
            <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" className="link-quiet mt-3 inline-flex min-h-11 items-center gap-1.5 self-start text-sm" aria-label="Watch the sessions on YouTube: our channel (opens in a new tab)">
              <Youtube className="h-4 w-4 text-accent" aria-hidden="true" />
              Watch the sessions on YouTube
            </a>
          )}
          {flyer && (
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t rule pt-3 text-sm">
              <span className="hidden text-fg-muted sm:inline">Flyer:</span>
              <a href={encodeURI(flyer.portrait.src)} download={`${e.id}.jpg`} aria-label="Download the portrait flyer" className="link-quiet inline-flex min-h-11 items-center gap-1.5">
                <Download className="h-4 w-4 text-accent" aria-hidden="true" />
                Portrait
              </a>
              <a href={encodeURI(flyer.landscape.src)} download={`${e.id}-landscape.jpg`} aria-label="Download the landscape flyer" className="link-quiet inline-flex min-h-11 items-center gap-1.5">
                <Download className="h-4 w-4 text-accent" aria-hidden="true" />
                Landscape
              </a>
              <button type="button" onClick={share} aria-label="Share the flyer" className="link-quiet inline-flex min-h-11 items-center gap-1.5">
                <Share2 className="h-4 w-4 text-accent" aria-hidden="true" />
                Share
              </button>
              <span role="status" className="basis-full text-fg empty:hidden">
                {shareStatus === 'copied' ? 'Invitation and link copied.' : shareStatus === 'error' ? 'Sharing is not available here. Use Download instead.' : ''}
              </span>
            </div>
          )}
        </div>

          <dl className="grid content-start gap-5 border-t rule px-3 pt-6 text-fg sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:px-5 lg:pb-8 lg:col-start-1 lg:row-start-2 lg:px-2 lg:pt-8">
            {e.times && e.times.length > 0 && (
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.14em] text-fg-muted">Times ({SITE.timezoneLabel})</dt>
                <dd className="mt-2 grid gap-2.5">
                  {e.times.map((t) => (
                    <span key={t.label} className="block">
                      <strong className="block text-fg-strong">
                        {t.label} {formatTime(t.time)}
                      </strong>
                      {t.days}
                    </span>
                  ))}
                </dd>
              </div>
            )}
            {e.venue && (
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.14em] text-fg-muted">Where</dt>
                <dd className="mt-2">
                  <strong className="block text-fg-strong">{e.venue.name}</strong>
                  {e.venue.address}
                </dd>
              </div>
            )}
          </dl>
        {e.speakers && e.speakers.length > 0 && (
          <dl className="rule px-3 pb-6 pt-8 text-fg sm:px-5 sm:pb-8 lg:col-start-2 lg:border-t lg:row-start-2 lg:px-0 lg:pr-6 lg:pt-8">
          {e.speakers && e.speakers.length > 0 && (
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.14em] text-fg-muted">Ministering</dt>
              <dd className="mt-2 text-sm leading-relaxed sm:text-base">
                {e.speakers.join(', ')}
                {e.speakersMore ? `, ${e.speakersMore}` : ''}
              </dd>
            </div>
          )}
          </dl>
        )}
      </div>
    </article>
  );
}

/** A gathering of this year without a flyer: one row of a list, with its photo or its month, when, status, name */
function EventRow({ e, status }: { e: SpecialEvent; status: EventStatus | null }) {
  const pic = EVENT_PHOTOS[e.id];
  const ics = status !== 'past' ? eventIcsUrl(e) : null;
  return (
    <li id={e.id} className="scroll-mt-24 border-b rule">
      <article aria-labelledby={`${e.id}-title`} className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-5 py-5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-8">
        {pic && !pic.fromSummit ? (
          <div className="aspect-[4/3] overflow-hidden rounded-md">
            <Photo photo={pic.photo} blur={false} decorative sizes="9rem" className="h-full w-full object-cover" />
          </div>
        ) : (
          // No photo from this gathering: its month instead of a photo from another one
          <div aria-hidden="true" className="theme-plum grid aspect-[4/3] place-items-center overflow-hidden rounded-md ring-1 ring-inset ring-champagne-300/20">
            <span className="font-serif text-[1.875rem] font-normal italic leading-none tracking-[-0.01em] text-champagne-300 sm:text-[2.375rem]">{MONTHS[e.months[0] - 1]}</span>
          </div>
        )}
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-accent sm:text-sm">{eventMonth(e)}</span>
            {status && <StatusTag e={e} status={status} />}
          </p>
          <h4 id={`${e.id}-title`} className="mt-2 text-xl leading-tight sm:text-2xl">
            {e.name}
          </h4>
          {e.description && <p className="mt-1.5 text-fg">{e.description}</p>}
          {(ics || hasPhotos(e)) && (
          <div className="mt-1 flex flex-wrap gap-x-6 text-sm">
            {ics && (
              <a href={ics} download={`${e.id}.ics`} className="link-quiet inline-flex min-h-11 items-center gap-2" aria-label={`Add to calendar: the ${e.name}`}>
                <CalendarPlus className="h-4 w-4 text-accent" aria-hidden="true" />
                Add to calendar
              </a>
            )}
            {hasPhotos(e) && (
              <a href="#gallery" onClick={onAnchorClick} className="link-quiet inline-flex min-h-11 items-center gap-2" aria-label={`See the photos from the ${e.name}`}>
                See the photos
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
          )}
        </div>
      </article>
    </li>
  );
}

/** A gathering that comes round every year: its photo (captioned with where it is from), how often, name, words */
function YearlyCard({ e }: { e: SpecialEvent }) {
  const pic = EVENT_PHOTOS[e.id];
  return (
    <li id={e.id} className="row-span-4 grid scroll-mt-24 grid-rows-subgrid gap-0">
      {pic ? (
        <figure>
          <div className="frame aspect-[2/1] overflow-hidden rounded-panel">
            <Photo photo={pic.photo} blur={false} sizes="(min-width: 640px) 45vw, 100vw" className="h-full w-full object-cover" />
          </div>
          <figcaption className="mt-2 text-xs text-fg-muted">
            {pic.fromSummit ? `At the ${EVENTS.inwas.title}, ${EVENTS.inwas.when}` : EVENTS.inwas.when}
          </figcaption>
        </figure>
      ) : (
        <div />
      )}
      <p className="mt-5 text-sm font-bold uppercase tracking-[0.14em] text-accent">{e.every}</p>
      <h4 id={`${e.id}-title`} className="mt-2 text-2xl sm:text-3xl">
        {e.name}
      </h4>
      <p className="mt-2 text-fg">{e.description}</p>
    </li>
  );
}

/**
 * Special gatherings, from src/data/events.ts: the year as a calendar, the featured gathering in full, then a card for
 * every other one. Status (coming up, happening now, past) follows from the dates and today's date in Jos, so the
 * page moves on by itself as the year goes by. This part renders in the browser only (it is after the first screen).
 */
export function SpecialGatherings() {
  const at = useNow(60_000) ?? new Date();
  const year = calendarYear(at);
  const list = eventsOfYear(year);
  const featured = list.filter((e) => e.flyer && e.year !== undefined);
  const oneOffs = list.filter((e) => e.year !== undefined && !featured.includes(e));
  const yearly = list.filter((e) => e.year === undefined);
  const group = 'text-xs font-bold uppercase tracking-[0.16em] text-fg-muted';

  return (
    <div id="special-gatherings" className="mt-28 scroll-mt-24 md:mt-36">
      <Reveal>
        <p className="eyebrow">Through the year</p>
        <h3 className="mt-5 text-4xl sm:text-6xl">
          Special <em>gatherings</em>
        </h3>
        <p className="mt-2 text-fg">Held at {SITE.venue.name}.</p>
      </Reveal>
      <Reveal>
        <YearCalendar at={at} />
      </Reveal>

      {featured.map((e) => (
        <FeaturedEvent key={e.id} e={e} status={eventStatus(e, at)!} />
      ))}

      {oneOffs.length > 0 && (
        <>
          <p className={`${group} mt-16`}>Also in {year}</p>
          <ul className="mt-4 max-w-[55rem] border-t rule">
            {oneOffs.map((e) => (
              <EventRow key={e.id} e={e} status={eventStatus(e, at)} />
            ))}
          </ul>
        </>
      )}
      {yearly.length > 0 && (
        <>
          <p className={`${group} mt-16`}>Every year</p>
          <ul className="mt-6 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:gap-x-12">
            {yearly.map((e) => (
              <YearlyCard key={e.id} e={e} />
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
