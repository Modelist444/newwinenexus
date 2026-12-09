import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { SITE } from '../data/site';
import { SiteFooter } from '../components/layout/SiteFooter';
import { LogoMark } from '../components/ui/Logo';

/**
 * The frame for the site's plain pages (privacy, accessibility): a simple header back to the home page, the text set
 * for reading on ivory, and the site footer. Rendered to static HTML by the build (src/entry-prerender.tsx); these
 * pages need no JavaScript.
 */
export function InfoPage({ path, eyebrow, title, updated, children }: { path: string; eyebrow: string; title: string; updated: string; children: ReactNode }) {
  return (
    <div id="top">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] btn btn-primary">
        Skip to content
      </a>
      <header className="theme-dark border-b border-line bg-ink-900">
        <div className="container-x flex min-h-18 items-center justify-between gap-6 py-3">
          <a href="/" className="flex min-h-11 items-center gap-3 font-heading text-lg font-medium text-ivory-50">
            <LogoMark size={40} />
            <span className="hidden sm:inline">{SITE.name}</span>
            <span className="sm:hidden">{SITE.shortName}</span>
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
          <h1 className="h-display mt-5 max-w-4xl">{title}</h1>
          <p className="mt-6 text-sm text-fg-muted">Last updated {updated}</p>
          <div className="info-text mt-12 max-w-[68ch]">{children}</div>
        </article>
      </main>
      <SiteFooter home="/" current={path} />
    </div>
  );
}
