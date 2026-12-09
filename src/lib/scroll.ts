import type { MouseEvent } from 'react';

/** True when the visitor asked for reduced motion. */
export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Sections below the hero use content-visibility: auto (index.css), so the browser lays them out only as they
 * near the screen and their heights are estimates until then. Before jumping to a section, render them all
 * (a one-off layout) so the scroll lands exactly.
 */
export function renderAllSections(): void {
  document.documentElement.classList.add('cv-off');
}

let sectionsReady = false;
let pending = '';

/**
 * Called by BelowFold once the sections after the hero have rendered (they are not in the first HTML). Goes to the
 * section the visitor asked for before they were there: from the menu, or a link from elsewhere (/#give).
 */
export function markSectionsReady(): void {
  sectionsReady = true;
  const id = pending || decodeURIComponent(window.location.hash.slice(1));
  pending = '';
  const el = id ? document.getElementById(id) : null;
  if (!el || el.closest('#top')) return;
  renderAllSections();
  el.scrollIntoView({ behavior: 'auto', block: 'start' });
  if (window.location.hash !== `#${id}`) history.pushState(null, '', `#${id}`);
}

/**
 * Scroll to a section by id and put it in the address bar. Section offsets for the fixed header
 * come from CSS scroll-margin, so this just calls scrollIntoView.
 */
export function scrollToSection(id: string): void {
  const el = document.getElementById(id);
  if (!el) {
    // The sections after the hero are not on the page yet: go there as soon as they are
    if (!sectionsReady) pending = id;
    return;
  }
  renderAllSections();
  el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  if (window.location.hash !== `#${id}`) history.pushState(null, '', `#${id}`);
}

/** onClick for in-page <a href="#id"> links: smooth scroll, still a real link without JS. */
export function onAnchorClick(e: MouseEvent<HTMLAnchorElement>, after?: () => void): void {
  const href = e.currentTarget.getAttribute('href') ?? '';
  if (!href.startsWith('#') || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
  e.preventDefault();
  after?.();
  // Let React close menus and release the scroll lock before scrolling.
  requestAnimationFrame(() => scrollToSection(href.slice(1)));
}
