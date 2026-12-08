import { prerender } from 'react-dom/static';
import { Root } from './Root.tsx';
import { SITE } from './data/site';
import { meetingIcs } from './lib/calendar';

/** Build-time only (see scripts/prerender.mjs): render the full page to HTML, waiting for any lazy sections. */
export async function render(): Promise<string> {
  const { prelude } = await prerender(<Root />);
  return new Response(prelude).text();
}

/** Build-time only: one weekly calendar file per meeting, written to dist/cal/<id>.ics (see meetingIcsUrl). */
export function calendars(): [string, string][] {
  return SITE.meetings.map((m) => [m.id, meetingIcs(m)]);
}
