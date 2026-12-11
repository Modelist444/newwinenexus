import { SITE, type Meeting } from '../data/site';
import { SPECIAL_EVENTS, type SpecialEvent } from '../data/events';
import { FAQ } from '../data/faq';
import { SERMONS, sermonThumbnail } from '../data/sermons';
import { nextOccurrence } from './calendar';

/**
 * Structured data for search engines (schema.org JSON-LD), written into the page head at build time
 * (scripts/prerender.mjs), so it always agrees with the site's own data:
 * - the Church, from SITE;
 * - one Event per weekly meeting: its weekly schedule, and as its date the next meeting after the build (a real
 *   date that follows from the timetable; each deploy moves it on);
 * - special gatherings (src/data/events.ts): one with published dates is an Event with those dates (its first session
 *   as the start when the times are published), its venue, theme and the speakers printed on its flyer, and the flyer
 *   as its image; one that comes round every year keeps its schedule only (monthly, or its months), with no date;
 *   a gathering of one year with only a month published is left out here (a valid Event needs a date) and is
 *   described in the page text only. Never a price;
 * - an FAQPage with the answered questions only (src/data/faq.ts); none when no question is answered;
 * - one VideoObject per video in the Watch library (src/data/sermons.ts), with YouTube's own title, description, date
 *   and length, published by the Church.
 */

const ORIGIN = SITE.url.replace(/\/$/, '');
const CHURCH_ID = `${ORIGIN}/#church`;

const address = {
  '@type': 'PostalAddress',
  streetAddress: `${SITE.venue.name}, ${SITE.venue.street}`,
  addressLocality: SITE.venue.locality,
  addressRegion: SITE.venue.region,
  addressCountry: SITE.venue.country,
};

const place = { '@type': 'Place', name: SITE.venue.name, address };

const DAY_URL: Record<Meeting['day'], string> = {
  Sunday: 'https://schema.org/Sunday',
  Monday: 'https://schema.org/Monday',
  Tuesday: 'https://schema.org/Tuesday',
  Wednesday: 'https://schema.org/Wednesday',
  Thursday: 'https://schema.org/Thursday',
  Friday: 'https://schema.org/Friday',
  Saturday: 'https://schema.org/Saturday',
};

/** A moment as local Jos time with its offset (Jos is UTC+1 all year), e.g. 2026-12-13T09:30:00+01:00 */
function josIso(at: Date): string {
  const local = new Date(at.getTime() + 60 * 60_000);
  return `${local.toISOString().slice(0, 19)}+01:00`;
}

/** Seconds as an ISO 8601 duration, e.g. 9080 -> PT2H31M20S */
const isoDuration = (s: number) =>
  `PT${Math.floor(s / 3600) ? `${Math.floor(s / 3600)}H` : ''}${Math.floor((s % 3600) / 60) ? `${Math.floor((s % 3600) / 60)}M` : ''}${s % 60 ? `${s % 60}S` : ''}`;

const minutes = (n: number) => `PT${Math.floor(n / 60) ? `${Math.floor(n / 60)}H` : ''}${n % 60 ? `${n % 60}M` : ''}`;

function meetingEvent(m: Meeting, builtAt: Date) {
  const { start, end } = nextOccurrence(m, builtAt);
  return {
    '@type': 'Event',
    '@id': `${ORIGIN}/#${m.id}`,
    name: m.name,
    description: m.description,
    startDate: josIso(start),
    endDate: josIso(end),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventSchedule: {
      '@type': 'Schedule',
      repeatFrequency: 'P1W',
      byDay: DAY_URL[m.day],
      startTime: `${m.time}:00`,
      duration: minutes(m.durationMinutes),
      scheduleTimezone: SITE.timezone,
    },
    location: place,
    image: `${ORIGIN}/og-image.jpg`,
    organizer: { '@id': CHURCH_ID },
    url: `${ORIGIN}/#gatherings`,
  };
}

/** A gathering that comes round every year: its schedule only, never a date */
function yearlyEvent(e: SpecialEvent) {
  const everyMonth = e.months.length === 12;
  return {
    '@type': 'Event',
    '@id': `${ORIGIN}/#${e.id}`,
    name: e.name,
    description: [e.description, e.every].filter(Boolean).join(' ') + '.',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventSchedule: everyMonth
      ? { '@type': 'Schedule', repeatFrequency: 'P1M', scheduleTimezone: SITE.timezone }
      : { '@type': 'Schedule', repeatFrequency: 'P1Y', byMonth: e.months.length === 1 ? e.months[0] : e.months, scheduleTimezone: SITE.timezone },
    location: place,
    image: `${ORIGIN}/og-image.jpg`,
    organizer: { '@id': CHURCH_ID },
    url: `${ORIGIN}/#special-gatherings`,
  };
}

/** A gathering with published dates: those dates, and only what its flyer says */
function datedEvent(e: SpecialEvent) {
  // The first session to start (the earliest day's time), when the times are published; otherwise the day itself
  const first = e.times?.length ? [...e.times].sort((x, y) => x.time.localeCompare(y.time)) : [];
  const firstDayTime = first.find((t) => new RegExp(`\\b${Number(e.start!.slice(8, 10))}\\b`).test(t.days.split(' to ')[0]));
  const startDate = firstDayTime ? `${e.start}T${firstDayTime.time}:00+01:00` : e.start!;
  const venue = e.venue
    ? e.venue.atChurch
      ? { '@type': 'Place', name: e.venue.name, address: { ...address, streetAddress: e.venue.address } }
      : { '@type': 'Place', name: e.venue.name, address: e.venue.address }
    : null;
  return {
    '@type': 'Event',
    '@id': `${ORIGIN}/#${e.id}`,
    name: e.name,
    ...(e.theme || e.description ? { description: [e.theme ? `Theme: ${e.theme}.` : '', e.description ?? ''].filter(Boolean).join(' ') } : null),
    startDate,
    endDate: e.end ?? e.start,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    ...(venue ? { location: venue } : null),
    ...(e.speakers?.length ? { performer: e.speakers.map((name) => ({ '@type': 'Person', name })) } : null),
    image: e.flyer ? [e.flyer.landscape.src, e.flyer.portrait.src].map((src) => `${ORIGIN}${encodeURI(src)}`) : `${ORIGIN}/og-image.jpg`,
    organizer: { '@id': CHURCH_ID },
    url: `${ORIGIN}/#${e.id}`,
  };
}

/** The special gatherings in the structured data: dated ones and yearly ones; month-only one-offs stay in the page text */
const specialEvents = () =>
  SPECIAL_EVENTS.flatMap((e): object[] => (e.start ? [datedEvent(e)] : e.year === undefined ? [yearlyEvent(e)] : []));

export function structuredData(builtAt: Date): object[] {
  const church = {
    '@context': 'https://schema.org',
    '@type': 'Church',
    '@id': CHURCH_ID,
    name: SITE.name,
    alternateName: SITE.shortName,
    url: `${ORIGIN}/`,
    logo: `${ORIGIN}/android-chrome-512x512.png`,
    image: `${ORIGIN}/og-image.jpg`,
    description: `A ministry in ${SITE.venue.locality}, ${SITE.venue.region}, Nigeria, led by ${SITE.leader}.`,
    email: SITE.emails.primary,
    telephone: SITE.phones[0].number,
    address,
    geo: { '@type': 'GeoCoordinates', latitude: SITE.venue.lat, longitude: SITE.venue.lng },
    hasMap: SITE.venue.mapsLink,
    sameAs: [SITE.social.youtube, SITE.social.facebook].filter(Boolean),
    event: [...SITE.meetings.map((m) => meetingEvent(m, builtAt)), ...specialEvents()],
  };

  const answered = FAQ.filter((f) => f.answer.trim());
  const faq = answered.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        '@id': `${ORIGIN}/#faq`,
        mainEntity: answered.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      }
    : null;

  // The 50 newest videos: the rest are on the channel, and the page's head stays a sensible size
  const videos = SERMONS.filter((s) => s.type === 'video' && s.youtubeId && s.thumbnail).slice(0, 50).map((s) => ({
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    '@id': `${ORIGIN}/#video-${s.youtubeId}`,
    name: s.title,
    description: (s.description || s.title).slice(0, 500),
    thumbnailUrl: [s.poster, sermonThumbnail(s)].filter(Boolean).map((u) => `${ORIGIN}${u}`),
    uploadDate: `${s.date}T12:00:00+01:00`,
    ...(s.durationSeconds ? { duration: isoDuration(s.durationSeconds) } : null),
    embedUrl: `https://www.youtube.com/embed/${s.youtubeId}`,
    contentUrl: `https://www.youtube.com/watch?v=${s.youtubeId}`,
    publisher: { '@id': CHURCH_ID },
  }));

  return [church, ...(faq ? [faq] : []), ...videos];
}
