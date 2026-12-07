import { createRoot, hydrateRoot } from 'react-dom/client';
import { Root } from './Root.tsx';
import { renderAllSections } from './lib/scroll';
import './index.css';

const container = document.getElementById('root')!;

// Arriving on a link to a section (#give): render every section so the browser keeps that section in place.
if (window.location.hash.length > 1) renderAllSections();

// The build prerenders the page into #root and loads this script after the first paint (scripts/prerender.mjs),
// so hydrate that HTML in place. In dev #root is empty, so render from scratch.
if (container.hasChildNodes()) {
  hydrateRoot(container, <Root />);
} else {
  createRoot(container).render(<Root />);
}
