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
