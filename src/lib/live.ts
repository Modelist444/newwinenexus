import { useEffect, useState } from 'react';
import { SITE, type Meeting } from '../data/site';
import { nextOccurrence } from './calendar';

export type Upcoming = { meeting: Meeting; start: Date; end: Date; live: boolean };

/** The meeting happening now, or else the next one to start. */
export function upcoming(now = new Date()): Upcoming {
  const all = SITE.meetings.map((meeting) => ({ meeting, ...nextOccurrence(meeting, now) }));
  all.sort((a, b) => a.start.getTime() - b.start.getTime());
  const first = all[0];
  return { ...first, live: first.start.getTime() <= now.getTime() && now.getTime() < first.end.getTime() };
}

/**
 * The current time, ticking every `everyMs`, or null until the page has hydrated. The prerendered HTML is built
 * at a different moment from when it is read, so anything that depends on "now" appears only in the browser.
 */
export function useNow(everyMs = 30_000): Date | null {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), everyMs);
    const wake = () => document.visibilityState === 'visible' && setNow(new Date());
    document.addEventListener('visibilitychange', wake);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', wake);
    };
  }, [everyMs]);
  return now;
}

/** Whole days, hours and minutes until a moment (never negative). */
export function countdown(to: Date, now: Date) {
  const mins = Math.max(0, Math.ceil((to.getTime() - now.getTime()) / 60_000));
  return { days: Math.floor(mins / 1440), hours: Math.floor((mins % 1440) / 60), minutes: mins % 60 };
}

/** The visitor's own time zone, and whether it currently matches Jos (WAT, UTC+1). */
export function visitorZone(at: Date) {
  let zone = 'UTC';
  try {
    zone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    /* keep UTC */
  }
  const sameAsJos = -at.getTimezoneOffset() === 60;
  // "Europe/London" -> "London"; "America/Argentina/Buenos_Aires" -> "Buenos Aires"
  const city = zone.split('/').pop()!.replace(/_/g, ' ');
  return { zone, city, sameAsJos };
}

/** A moment in the visitor's own time, e.g. "Sunday 8:30 AM". */
export function localTime(at: Date, withDay = true) {
  return new Intl.DateTimeFormat(undefined, {
    weekday: withDay ? 'long' : undefined,
    hour: 'numeric',
    minute: '2-digit',
  }).format(at);
}

/**
 * How full the vessel is (docs/origin.md): 0 just after the last gathering ended, 1 as the next one starts, full
 * while one is on. Linear in time, so it rises steadily through the week.
 */
export function fillLevel(now: Date, next: Upcoming): number {
  if (next.live) return 1;
  const WEEK = 7 * 864e5;
  let lastEnd = next.start.getTime() - WEEK;
  for (const meeting of SITE.meetings) {
    let { end } = nextOccurrence(meeting, new Date(now.getTime() - WEEK));
    let e = end.getTime();
    while (e <= now.getTime()) {
      lastEnd = Math.max(lastEnd, e);
      e += WEEK;
    }
  }
  const span = next.start.getTime() - lastEnd;
  return span > 0 ? Math.min(Math.max((now.getTime() - lastEnd) / span, 0), 1) : 1;
}

/** The next gathering to start after a moment (never one already under way). */
export function nextStart(from: Date): Upcoming {
  const u = upcoming(from);
  return u.live ? { ...upcoming(new Date(u.end.getTime() + 60_000)), live: false } : u;
}

/** A date as it falls in Jos, e.g. "Sunday 14 December" (WAT, whatever the visitor's own zone). */
export function josDate(at: Date, withDay = true) {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: SITE.timezone,
    weekday: withDay ? 'long' : undefined,
    day: 'numeric',
    month: 'long',
  }).format(at);
}

/**
 * The moment the page was written, for what it shows before the browser knows the time. The prerendered HTML
 * computes it at build time and stores it on the element (data-from); in the browser the first render reads it back
 * from there, so the first client render matches the HTML exactly (no hydration mismatch). Without JavaScript,
 * that build-time view is what visitors see: a real date for the next gathering as of the last build.
 */
export function useWrittenAt(elementId: string): Date {
  const [at] = useState(() => {
    const saved = typeof document !== 'undefined' ? document.getElementById(elementId)?.getAttribute('data-from') : null;
    return saved ? new Date(saved) : new Date();
  });
  return at;
}
