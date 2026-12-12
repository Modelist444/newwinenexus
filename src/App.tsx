import { lazy, Suspense, useEffect, useState } from 'react';
import { SiteHeader } from './components/layout/SiteHeader';
import { Hero } from './components/sections/Hero';
import { MobileActionBar } from './components/layout/MobileActionBar';
import { NextGathering } from './components/sections/NextGathering';
import { EventStrip } from './components/sections/EventStrip';
import { ListenPlayer } from './components/sections/ListenPlayer';
import { ListenPill } from './components/layout/ListenPill';

// The sections after the hero and the footer are not in the first HTML (scripts/prerender.mjs): it holds only the
// hero and the next gathering, so a phone paints the hero sooner. They are a chunk of their own, requested as soon
// as the app script runs, with the video library (Watch, a chunk of its own too) alongside, and rendered once the
// page has hydrated.
let belowFold: Promise<typeof import('./BelowFold')> | undefined;
const loadBelowFold = () => {
  if (!belowFold) {
    void import('./components/sections/Watch');
    belowFold = import('./BelowFold');
  }
  return belowFold;
};
if (typeof window !== 'undefined') void loadBelowFold();
const BelowFold = lazy(loadBelowFold);
const SiteFooter = lazy(() => import('./components/layout/SiteFooter').then((m) => ({ default: m.SiteFooter })));

/**
 * What the first HTML has after the hero, until the sections arrive: the next gathering (its name, day, date and
 * time in WAT as of the build, then the live countdown). The sections then take its place; the full Gatherings
 * section has the same card in its own place. Visitors without JavaScript also get the essentials in a <noscript>.
 */
function FirstScreen() {
  return (
    <section aria-labelledby="first-gathering-title" className="first-screen theme-paper section-y">
      <div className="container-x">
        <h2 id="first-gathering-title" className="sr-only">
          The next gathering
        </h2>
        <NextGathering />
      </div>
    </section>
  );
}

/** False in the first HTML and while it hydrates, true from then on */
function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

export default function App() {
  const mounted = useMounted();
  return (
    <div className="relative min-h-screen bg-ink-900 font-body text-lilac-100">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] btn btn-primary">
        Skip to content
      </a>
      <SiteHeader />

      <main id="main">
        <Hero />
        {/* The featured special gathering (src/data/events.ts), while it is coming up or happening */}
        <EventStrip />
        {/* Live audio: Waystream's player, mounted once and never re-created, so audio carries on while visitors scroll */}
        <ListenPlayer />
        <Suspense fallback={<FirstScreen />}>{mounted ? <BelowFold /> : <FirstScreen />}</Suspense>
      </main>

      {mounted && (
        <Suspense fallback={null}>
          <SiteFooter />
        </Suspense>
      )}
      {mounted && <ListenPill />}
      <MobileActionBar />
    </div>
  );
}
