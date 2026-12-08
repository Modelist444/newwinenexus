import { SITE } from '../data/site';

/**
 * Offline support (see serviceWorker.ts). Built site only: in development there is no worker. Runs once the page
 * has loaded and the browser is idle, so it never competes with the first visit.
 *
 * With SITE.offline off, the built /sw.js is already the worker that removes itself; this also removes any
 * registration and saved files straight away, from the page, for browsers that have not checked /sw.js yet.
 */
export function setUpOffline() {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;

  const run = async () => {
    try {
      if (SITE.offline) {
        await navigator.serviceWorker.register('/sw.js', { scope: '/' });
        return;
      }
      for (const registration of await navigator.serviceWorker.getRegistrations()) await registration.unregister();
      if ('caches' in window) for (const key of await caches.keys()) if (key.startsWith('nw-')) await caches.delete(key);
    } catch {
      // Offline support is an extra: the page works the same without it
    }
  };

  const whenIdle = () => ('requestIdleCallback' in window ? requestIdleCallback(() => void run(), { timeout: 5000 }) : setTimeout(run, 2000));
  if (document.readyState === 'complete') whenIdle();
  else addEventListener('load', whenIdle, { once: true });
}
