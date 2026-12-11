/**
 * Special gatherings: every one in this file, and only here (docs/EDITING.md, "Special gatherings").
 * The weekly meetings live in src/data/site.ts (SITE.meetings).
 *
 * Two kinds:
 * - A gathering of one year (`year` set): its month, and its exact dates only when the ministry has published them
 *   (on a flyer). Its status (coming up, happening now, past) follows from those dates and today's date in Jos, so it
 *   changes by itself: nobody edits a status. Without exact dates, the month decides.
 * - A gathering that comes round every year (`every` set, no `year`): its months and how often, in words. It is never
 *   marked past.
 *
 * Only facts the ministry has given: never add a date, time, venue, speaker or description that is not on a flyer
 * or from the ministry. Anything left out is simply not shown.
 */

export type EventStatus = 'upcoming' | 'happening' | 'past';

export interface EventTime {
  /** "Morning" */
  label: string;
  /** 24-hour time in Jos (WAT), e.g. "09:30" */
  time: string;
  /** The days it applies to, in words, e.g. "Friday 11 to Sunday 13" */
  days: string;
}

export interface EventFlyer {
  /** The original files in public/, offered for download and sharing as they are */
  portrait: { src: string; width: number; height: number };
  landscape: { src: string; width: number; height: number };
  /**
   * Stem of the display copies in public/images/events/ (AVIF and WebP, no EXIF), made from the originals:
   * <stem>-portrait-<w>.avif|webp and <stem>-landscape-<w>.avif|webp at the widths in FLYER_WIDTHS
   */
  stem: string;
  /** What the flyer says, for screen readers */
  alt: string;
}

export interface SpecialEvent {
  /** Unique and stable; also the page anchor (/#<id>) */
  id: string;
  name: string;
  /** A shorter name for the year calendar, where space is tight */
  short?: string;
  /** The year of a one-off gathering. Leave out for one that comes round every year (then set `every`). */
  year?: number;
  /** Months it falls in, 1 = January */
  months: number[];
  /** A yearly or monthly gathering: how often, in words, e.g. "Monthly" */
  every?: string;
  /** Exact first and last day in Jos, "YYYY-MM-DD", only when published */
  start?: string;
  end?: string;
  /** Session times, only when published, in the order they begin */
  times?: EventTime[];
  /** The theme, as printed */
  theme?: string;
  /** Only when published. `atChurch`: the church's own building, so Directions uses the church's map pin. */
  venue?: { name: string; address: string; atChurch: boolean };
  /** Ministering, as printed (titles included) */
  speakers?: string[];
  /** As printed after the names, e.g. "and other cutting-edge kingdom voices" */
  speakersMore?: string;
  flyer?: EventFlyer;
  /** A short plain description, only where the ministry has given the facts */
  description?: string;
  /**
   * Announced at the top of the page from the deploy that adds it until its last day is over, and the phone bar's
   * "Join us" points to it while it is happening. Needs exact dates. One at a time.
   */
  featured?: boolean;
  /** Its photo story in the Gallery (GALLERY_STORIES in src/data/photos.ts), shown once it has photos */
  gallery?: string;
}

/** Widths of the flyer display copies in public/images/events/ */
export const FLYER_WIDTHS = { portrait: [320, 640, 1024], landscape: [480, 960, 1280] } as const;

export const SPECIAL_EVENTS: SpecialEvent[] = [
  // Every year (from the old site; kept as they were)
  {
    id: 'prayer-surges',
    name: 'Prayer Surges',
    every: 'Monthly',
    months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    description: 'A focused time of prayer, prophetic song and worship together.',
  },
  {
    id: 'healing-streams',
    name: 'Healing Streams',
    every: 'Twice a year, February and September',
    months: [2, 9],
    description: 'A season of faith and divine healing, with teaching on the healing ministry.',
  },

  // 2026 (names and months from the ministry; the December details from its flyer)
  {
    id: 'prophetic-school-2026',
    name: 'Prophetic School for Kingdom Agents',
    short: 'Prophetic School',
    year: 2026,
    months: [2],
  },
  {
    id: 'april-nwas-2026',
    name: 'April New Wine Apostolic Summit',
    short: 'April Summit',
    year: 2026,
    months: [4],
  },
  {
    id: 'i-nwas-2026',
    name: 'International New Wine Apostolic Summit',
    short: 'International Summit',
    year: 2026,
    months: [8],
    gallery: 'inwas',
  },
  {
    id: 'december-nwas-2026',
    name: 'December New Wine Apostolic Summit',
    short: 'December Summit',
    year: 2026,
    months: [12],
    start: '2026-12-10',
    end: '2026-12-13',
    times: [
      { label: 'Evening', time: '16:30', days: 'Thursday 10 to Saturday 12' },
      { label: 'Morning', time: '09:30', days: 'Friday 11 to Sunday 13' },
    ],
    theme: 'Unleashing Gate Speakings',
    venue: {
      name: 'New Wine Nexus Centre',
      address: "Little Rayfield, adjacent the roundabout, opposite the New Governor's Office Complex, Jos, Plateau State",
      atChurch: true,
    },
    speakers: [
      'Babs Adewunmi',
      'Apst. Kolawole Obaseye',
      'Apst. Fred Williams (UK)',
      'Proph. Emmanuel Njoku',
      "Rev'd Musa Alaba",
      'Apst. Philip Cephas',
      'Apst. Ayo Miracle',
      'Pst. Polite Tongshinen',
      'Pst. Sunny Awugo',
      "Ruth Le'an",
    ],
    speakersMore: 'and other cutting-edge kingdom voices',
    flyer: {
      portrait: { src: '/December New Wine Apostolic Summit 2026.jpg', width: 1024, height: 1280 },
      landscape: { src: '/December New Wine Apostolic Summit landscape.jpg', width: 1280, height: 682 },
      stem: 'december-nwas-2026',
      alt: "Flyer: New Wine Apostolic Summit, Unleashing Gate Speakings. Ministering: Babs Adewunmi, Apostle Kolawole Obaseye, Apostle Fred Williams (UK), Prophet Emmanuel Njoku, Reverend Musa Alaba, Apostle Philip Cephas, Apostle Ayo Miracle, Pastor Polite Tongshinen, Pastor Sunny Awugo and Ruth Le'an. Thursday 10 to Sunday 13 December 2026, mornings 9:30 AM, evenings 4:30 PM, at the New Wine Nexus Centre, Little Rayfield, Jos.",
    },
    featured: true,
    gallery: 'december-nwas-2026',
  },
];

// ---------- Dates, always as they fall in Jos (WAT, UTC+1 all year) ----------

const WAT_MS = 3600_000;
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** Today's date in Jos as "YYYY-MM-DD" */
export function josDay(at: Date): string {
  return new Date(at.getTime() + WAT_MS).toISOString().slice(0, 10);
}

/** A "YYYY-MM-DD" day: its weekday, day of month, month and year */
function parts(day: string) {
  const [y, m, d] = day.split('-').map(Number);
  return { y, m, d, weekday: DAY_NAMES[new Date(Date.UTC(y, m - 1, d)).getUTCDay()] };
}

/** The moment a Jos day begins (00:00 WAT) */
export function josMidnight(day: string): Date {
  const { y, m, d } = parts(day);
  return new Date(Date.UTC(y, m - 1, d) - WAT_MS);
}

/** Coming up, happening now or past, as of a moment; null for a gathering that comes round every year */
export function eventStatus(e: SpecialEvent, at: Date): EventStatus | null {
  if (e.year === undefined) return null;
  if (e.start) {
    const today = josDay(at);
    if (today < e.start) return 'upcoming';
    return today <= (e.end ?? e.start) ? 'happening' : 'past';
  }
  // Month only: the month decides
  const today = josDay(at);
  const now = Number(today.slice(0, 4)) * 12 + Number(today.slice(5, 7));
  const first = e.year * 12 + Math.min(...e.months);
  const last = e.year * 12 + Math.max(...e.months);
  return now < first ? 'upcoming' : now <= last ? 'happening' : 'past';
}

/** "Happening now" for exact dates, "This month" for a month only */
export function statusLabel(e: SpecialEvent, status: EventStatus): string {
  if (status === 'happening') return e.start ? 'Happening now' : 'This month';
  return status === 'upcoming' ? 'Coming up' : 'Past';
}

/** "Thursday 10 to Sunday 13 December 2026", "August 2026", or "Monthly" */
export function eventWhen(e: SpecialEvent, withWeekday = true): string {
  if (e.start) {
    const a = parts(e.start);
    const b = parts(e.end ?? e.start);
    const day = (p: ReturnType<typeof parts>) => (withWeekday ? `${p.weekday} ${p.d}` : `${p.d}`);
    if (a.y === b.y && a.m === b.m) {
      return a.d === b.d ? `${day(a)} ${MONTH_NAMES[a.m - 1]} ${a.y}` : `${day(a)} to ${day(b)} ${MONTH_NAMES[a.m - 1]} ${a.y}`;
    }
    return `${day(a)} ${MONTH_NAMES[a.m - 1]} to ${day(b)} ${MONTH_NAMES[b.m - 1]} ${b.y}`;
  }
  if (e.year !== undefined) return `${e.months.map((m) => MONTH_NAMES[m - 1]).join(' and ')} ${e.year}`;
  return e.every ?? '';
}

/** "August 2026": the month and year of a gathering of one year */
export function eventMonth(e: SpecialEvent): string {
  return e.year === undefined ? (e.every ?? '') : `${e.months.map((m) => MONTH_NAMES[m - 1]).join(' and ')} ${e.year}`;
}

export const eventById = (id: string) => SPECIAL_EVENTS.find((e) => e.id === id);

/** The gathering announced at the top of the page as of a moment: featured, dated, and coming up or happening */
export function featuredEvent(at: Date): (SpecialEvent & { status: EventStatus }) | null {
  for (const e of SPECIAL_EVENTS) {
    if (!e.featured || !e.start) continue;
    const status = eventStatus(e, at)!;
    if (status !== 'past') return { ...e, status };
  }
  return null;
}

/** The moment a dated gathering is over (midnight in Jos after its last day): the announcement goes then */
export function eventOverAt(e: SpecialEvent): Date | null {
  if (!e.start) return null;
  return new Date(josMidnight(e.end ?? e.start).getTime() + 864e5);
}

/**
 * The year shown on the calendar: this year in Jos when any gathering of this year is listed, otherwise the latest
 * year listed (so in January, before next year's gatherings are added, the calendar still shows the year just past).
 */
export function calendarYear(at: Date): number {
  const years = SPECIAL_EVENTS.map((e) => e.year).filter((y): y is number => y !== undefined);
  const thisYear = Number(josDay(at).slice(0, 4));
  if (!years.length || years.includes(thisYear)) return thisYear;
  return Math.max(...years.filter((y) => y < thisYear), Math.min(...years));
}

/** The gatherings on the calendar for a year: every yearly one, and the one-offs of that year */
export function eventsOfYear(year: number): SpecialEvent[] {
  return SPECIAL_EVENTS.filter((e) => e.year === undefined || e.year === year);
}

