import { SITE, type Meeting, type Weekday } from '../data/site';

const DAYS: Weekday[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const ICS_DAY = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
/** Jos is UTC+1 all year (WAT, no daylight saving). */
const WAT_OFFSET_HOURS = 1;

const pad = (n: number) => String(n).padStart(2, '0');
const utcStamp = (d: Date) =>
  `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`;

/** Start and end (as UTC Dates) of the next occurrence of a weekly meeting. */
export function nextOccurrence(meeting: Meeting, from = new Date()): { start: Date; end: Date } {
  const [h, m] = meeting.time.split(':').map(Number);
  const target = DAYS.indexOf(meeting.day);
  // Today's date in Jos
  const jos = new Date(from.getTime() + WAT_OFFSET_HOURS * 3600_000);
  const addDays = (target - jos.getUTCDay() + 7) % 7;
  const start = new Date(Date.UTC(jos.getUTCFullYear(), jos.getUTCMonth(), jos.getUTCDate() + addDays, h - WAT_OFFSET_HOURS, m));
  if (start.getTime() + meeting.durationMinutes * 60_000 < from.getTime()) {
    start.setUTCDate(start.getUTCDate() + 7);
  }
  return { start, end: new Date(start.getTime() + meeting.durationMinutes * 60_000) };
}

const escapeIcs = (text: string) =>
  text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

/** A weekly repeating calendar event (.ics) for a meeting. */
export function meetingIcs(meeting: Meeting): string {
  const { start, end } = nextOccurrence(meeting);
  const location = `${SITE.venue.name}, ${SITE.venue.address}`;
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//New Wine School of the Spirit//Website//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${meeting.id}@newwinenexus.com`,
    `DTSTAMP:${utcStamp(new Date())}`,
    `DTSTART:${utcStamp(start)}`,
    `DTEND:${utcStamp(end)}`,
    `RRULE:FREQ=WEEKLY;BYDAY=${ICS_DAY[DAYS.indexOf(meeting.day)]}`,
    `SUMMARY:${escapeIcs(`${meeting.name} · ${SITE.shortName}`)}`,
    `LOCATION:${escapeIcs(location)}`,
    `GEO:${SITE.venue.lat};${SITE.venue.lng}`,
    `DESCRIPTION:${escapeIcs(`${meeting.description}\nDirections: ${SITE.venue.directionsUrl}\nWatch online: ${SITE.social.youtube}`)}`,
    `URL:${SITE.url}/#gatherings`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}

/**
 * Where "Add to calendar" points: the .ics file the build writes to /cal/ (scripts/prerender.mjs), or, in
 * development where that file does not exist, the same calendar as a data: link.
 */
export function meetingIcsUrl(meeting: Meeting): string {
  return import.meta.env.DEV ? meetingIcsHref(meeting) : `/cal/${meeting.id}.ics`;
}

export function meetingIcsHref(meeting: Meeting): string {
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(meetingIcs(meeting))}`;
}
