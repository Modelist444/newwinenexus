import { SITE } from '../data/site';

/** The moments worth counting. Names only: never anything a visitor typed, and no personal details. */
export type AnalyticsEvent =
  | 'give_copy' // copied an account number, account name or address ({ account, region })
  | 'story_open' // opened a gallery story ({ story, photo })
  | 'video_play' // started a video on the page ({ video })
  | 'message_send' // sent a prayer request or message ({ via: email | whatsapp, topic })
  | 'visit_directions' // opened directions to the venue
  | 'library_filter'; // chose a group in the photo library ({ group })

type Props = Record<string, string | number>;

/** Off while SITE.analyticsEndpoint is empty, and always off when the browser asks not to be tracked. */
function enabled(): boolean {
  if (!SITE.analyticsEndpoint || typeof navigator === 'undefined') return false;
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  return nav.doNotTrack !== '1' && nav.globalPrivacyControl !== true;
}

/**
 * Count one event. A no-op while analytics is off (the default): nothing is loaded, sent or stored. When on, one
 * small beacon per event goes to SITE.analyticsEndpoint, with no cookies and no identifiers.
 */
export function track(event: AnalyticsEvent, props: Props = {}): void {
  if (!enabled()) return;
  try {
    const body = JSON.stringify({ event, props, path: location.pathname + location.hash });
    const blob = new Blob([body], { type: 'application/json' });
    if (!navigator.sendBeacon?.(SITE.analyticsEndpoint, blob)) {
      void fetch(SITE.analyticsEndpoint, { method: 'POST', body, keepalive: true, credentials: 'omit', headers: { 'Content-Type': 'application/json' } }).catch(() => {});
    }
  } catch {
    // Counting must never get in a visitor's way
  }
}

/** Counts that need no component: taps on any "Directions" link. Adds nothing to the page while analytics is off. */
export function startAnalytics(): void {
  if (!enabled()) return;
  document.addEventListener(
    'click',
    (e) => {
      const link = (e.target as Element | null)?.closest?.('a[href]');
      if (link?.getAttribute('href') === SITE.venue.directionsUrl) track('visit_directions');
    },
    { capture: true, passive: true },
  );
}
