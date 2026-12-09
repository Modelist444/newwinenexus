import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { SITE } from '../data/site';
import { SiteFooter } from '../components/layout/SiteFooter';
import { LogoMark } from '../components/ui/Logo';

/** Text set for reading. Kept here, in these pages only, so the home page's inlined stylesheet does not carry it. */
const READING_CSS = `
.info-text { color: var(--fg); font-size: 1.125rem; line-height: 1.7; }
.info-text > * + * { margin-top: 1.1em; }
.info-text h2 { margin-top: 2.6em; font-family: var(--font-heading); font-size: clamp(1.6rem, 3vw, 2.1rem); font-weight: 500; line-height: 1.15; letter-spacing: -0.01em; color: var(--fg-strong); }
.info-text h2:first-child { margin-top: 0; }
.info-text ul { padding-left: 1.25em; list-style: disc; }
.info-text li + li { margin-top: 0.6em; }
.info-text li::marker { color: var(--accent); }
`;

/**
 * The frame for the site's plain pages (privacy, accessibility): a simple header back to the home page, the text set
 * for reading on ivory, and the site footer. Rendered to static HTML by the build (src/entry-prerender.tsx); these
 * pages need no JavaScript.
 */
export function InfoPage({ path, eyebrow, title, updated, children }: { path: string; eyebrow: string; title: string; updated: string; children: ReactNode }) {
  return (
    <div id="top">
      <style dangerouslySetInnerHTML={{ __html: READING_CSS }} />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] btn btn-primary">
        Skip to content
      </a>
      <header className="theme-dark border-b border-line bg-ink-900">
        <div className="container-x flex min-h-18 items-center justify-between gap-6 py-3">
          <a href="/" className="flex min-h-11 items-center gap-3 font-heading text-lg font-medium text-ivory-50">
            <LogoMark size={40} />
            <span className="hidden sm:inline">{SITE.name}</span>
            <span className="block text-[0.9375rem] leading-[1.08] sm:hidden">
              <span className="block">New Wine</span> <span className="block">School of the Spirit</span>
            </span>
          </a>
          <a href="/" className="inline-flex min-h-11 items-center gap-2 font-bold text-fg hover:text-fg-strong">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Home page
          </a>
        </div>
      </header>
      <main id="main" className="theme-paper">
        <article className="container-x py-16 sm:py-24">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="h-display is-medium mt-5 max-w-4xl">{title}</h1>
          <p className="mt-6 text-sm text-fg-muted">Last updated {updated}</p>
          <div className="info-text mt-12 max-w-[68ch]">{children}</div>
        </article>
      </main>
      <SiteFooter home="/" current={path} />
    </div>
  );
}
