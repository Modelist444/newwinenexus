import { startTransition } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { Root } from './Root.tsx';
import { renderAllSections } from './lib/scroll';
import { startAnalytics } from './lib/analytics';
import { setUpOffline } from './lib/pwa';
import './index.css';

const container = document.getElementById('root')!;

// Arriving on a link to a section (#give): render every section so the browser keeps that section in place.
if (window.location.hash.length > 1) renderAllSections();

// The build prerenders the page into #root and loads this script after the first paint (scripts/prerender.mjs),
// so hydrate that HTML in place. In dev #root is empty, so render from scratch.
if (container.hasChildNodes()) {
  // As a transition, hydration runs in small slices and gives the browser room to paint and respond between them,
  // instead of one long task while the page is already visible and tappable (the prerendered links work meanwhile).
  startTransition(() => {
    hydrateRoot(container, <Root />);
  });
} else {
  createRoot(container).render(<Root />);
}

// Extras that wait for an idle moment, and analytics, which stays off until SITE.analyticsEndpoint is set
setUpOffline();
startAnalytics();
