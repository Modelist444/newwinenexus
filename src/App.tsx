import { lazy, Suspense } from 'react';
import { SiteHeader } from './components/layout/SiteHeader';
import { Hero } from './components/sections/Hero';
import { MobileActionBar } from './components/layout/MobileActionBar';

// Sections below the hero: a separate chunk. The build prerenders them into the HTML,
// so they are visible straight away and hydrate once this chunk arrives.
const BelowFold = lazy(() => {
  // The video library (its own chunk, used by BelowFold) loads at the same time, not after it
  void import('./components/sections/Watch');
  return import('./BelowFold');
});
// The footer too (with the content files its site map reads): it is prerendered like the rest, and the first
// script stays as small as the hero needs
const SiteFooter = lazy(() => import('./components/layout/SiteFooter').then((m) => ({ default: m.SiteFooter })));

export default function App() {
  return (
    <div className="relative min-h-screen bg-ink-900 font-body text-lilac-100">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] btn btn-primary">
        Skip to content
      </a>
      <SiteHeader />

      <main id="main">
        <Hero />
        <Suspense fallback={null}>
          <BelowFold />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <SiteFooter />
      </Suspense>
      <MobileActionBar />
    </div>
  );
}
