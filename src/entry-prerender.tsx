import { prerender } from 'react-dom/static';
import { renderToStaticMarkup } from 'react-dom/server';
import { Privacy, PRIVACY_META } from './pages/Privacy';
import { Accessibility, ACCESSIBILITY_META } from './pages/Accessibility';
import { Root } from './Root.tsx';
import { NoscriptEssentials } from './components/layout/NoscriptEssentials';
import { SITE } from './data/site';
import * as photos from './data/photos';
import type { Photo } from './data/photos';
import { meetingIcs } from './lib/calendar';
import { serviceWorkerSource } from './lib/serviceWorker';
import { structuredData } from './lib/structuredData';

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

/** Build-time only: the essentials for visitors without JavaScript, in a <noscript> after the page */
export function noscript(): string {
  return `<noscript>${renderToStaticMarkup(<NoscriptEssentials />)}</noscript>`;
}

/** Build-time only: the JSON-LD script tags for the page head (see src/lib/structuredData.ts). */
export function structuredDataTags(): string {
  return structuredData(new Date())
    .map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`)
    .join('');
}

/** Build-time only: the site's plain pages (no JavaScript), written to dist/<path>/index.html by the build. */
export function pages(): { path: string; title: string; description: string; body: string }[] {
  return [
    { ...PRIVACY_META, body: renderToStaticMarkup(<Privacy />) },
    { ...ACCESSIBILITY_META, body: renderToStaticMarkup(<Accessibility />) },
  ];
}

/** Build-time only: dist/sw.js, on or off by SITE.offline (the kill switch). */
export function serviceWorker(version: string): string {
  return serviceWorkerSource(SITE.offline, version);
}

/**
 * Build-time only: photos that may show someone under 18 and that the ministry has not approved yet
 * (SITE.approvedPhotos). The page never shows them; the build also leaves their files out of dist, so they are not
 * published at all until approved.
 */
export function heldPhotoIds(): string[] {
  return Object.values(photos)
    .filter((p): p is Photo => typeof p === 'object' && p !== null && 'id' in p && 'mayShowMinor' in p)
    .filter((p) => p.mayShowMinor && !SITE.approvedPhotos.includes(p.id))
    .map((p) => p.id);
}

/** Build-time only: one weekly calendar file per meeting, written to dist/cal/<id>.ics (see meetingIcsUrl). */
export function calendars(): [string, string][] {
  return SITE.meetings.map((m) => [m.id, meetingIcs(m)]);
}
