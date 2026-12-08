import { prerender } from 'react-dom/static';
import { Root } from './Root.tsx';
import { SITE } from './data/site';
import { meetingIcs } from './lib/calendar';
import { serviceWorkerSource } from './lib/serviceWorker';

/**
 * Build-time only (see scripts/prerender.mjs): render the full page to HTML, waiting for any lazy sections.
 * No chunk limit: by default React moves a large finished section (here, everything below the hero) into a hidden
 * holder at the end of the page and swaps it into place with an inline script, which costs phones several extra
 * layouts before the first paint. The page is static, so it is written in order instead.
 */
export async function render(): Promise<string> {
  const { prelude } = await prerender(<Root />, { progressiveChunkSize: Number.POSITIVE_INFINITY });
  const html = await new Response(prelude).text();
  if (/\$R[A-Z]=|hidden id="S:|<template id="B:/.test(html)) throw new Error('prerender: a section was still written out of order');
  return html;
}

/** Build-time only: dist/sw.js, on or off by SITE.offline (the kill switch). */
export function serviceWorker(version: string): string {
  return serviceWorkerSource(SITE.offline, version);
}

/** Build-time only: one weekly calendar file per meeting, written to dist/cal/<id>.ics (see meetingIcsUrl). */
export function calendars(): [string, string][] {
  return SITE.meetings.map((m) => [m.id, meetingIcs(m)]);
}
