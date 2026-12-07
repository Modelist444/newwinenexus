import type { MouseEvent } from 'react';

/** True when the visitor asked for reduced motion. */
export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Scroll to a section by id and put it in the address bar. Section offsets for the fixed header
 * come from CSS scroll-margin, so this just calls scrollIntoView.
 */
export function scrollToSection(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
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
