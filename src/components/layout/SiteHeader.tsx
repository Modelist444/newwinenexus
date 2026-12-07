import { useEffect, useRef, useState } from 'react';
import { Menu, X, Youtube } from 'lucide-react';
import { NAV_ITEMS } from '../../data/nav';
import { SITE } from '../../data/site';
import { onAnchorClick } from '../../lib/scroll';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useScrollLock } from '../../hooks/useScrollLock';
import { LogoMark } from '../ui/Logo';

const NAV_IDS = NAV_ITEMS.map((item) => item.id);

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(NAV_IDS);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useScrollLock(menuOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mobile menu: Esc closes it; focus moves into it and back to the toggle when it closes.
  useEffect(() => {
    if (!menuOpen) return;
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    const toggle = toggleRef.current;
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
      toggle?.focus();
    };
  }, [menuOpen]);

  const solid = scrolled || menuOpen;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-colors duration-300 border-b ${
          solid ? 'bg-night-950/90 backdrop-blur-md border-lilac-300/10' : 'bg-transparent border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            onClick={(e) => onAnchorClick(e, () => setMenuOpen(false))}
            className="flex min-h-11 items-center gap-3 rounded-full pr-2"
            aria-label={`${SITE.name}, back to top`}
          >
            <LogoMark size={40} />
            <span className="font-heading font-semibold text-lilac-100 leading-tight text-base sm:text-lg">
              <span className="sm:hidden">{SITE.shortName}</span>
              <span className="hidden sm:inline">{SITE.name}</span>
            </span>
          </a>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={onAnchorClick}
                      aria-current={isActive ? 'location' : undefined}
                      className={`inline-flex min-h-11 items-center rounded-full px-4 text-[0.9375rem] font-medium transition-colors ${
                        isActive ? 'bg-lilac-300/12 text-lilac-100' : 'text-mauve-300 hover:text-lilac-100'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" className="btn btn-secondary hidden lg:inline-flex !min-h-11 !py-2">
              <Youtube className="h-4 w-4" aria-hidden="true" />
              Watch online
            </a>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-lilac-300/20 bg-lilac-300/5 text-lilac-100"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden fixed inset-x-0 top-16 sm:top-20 bottom-0 overflow-y-auto overscroll-contain bg-night-950 border-t border-lilac-300/10"
        >
          <nav aria-label="Main" className="px-4 sm:px-6 py-6">
            <ul className="space-y-1">
              {NAV_ITEMS.map((item, i) => (
                <li key={item.id}>
                  <a
                    ref={i === 0 ? firstLinkRef : undefined}
                    href={`#${item.id}`}
                    onClick={(e) => onAnchorClick(e, () => setMenuOpen(false))}
                    aria-current={active === item.id ? 'location' : undefined}
                    className={`flex min-h-14 items-center rounded-panel px-4 font-heading text-2xl font-medium ${
                      active === item.id ? 'bg-lilac-300/10 text-lilac-100' : 'text-lilac-200'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-lilac-300/10 pt-6 space-y-4">
              <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full">
                <Youtube className="h-4 w-4" aria-hidden="true" />
                Watch online
              </a>
              <p className="text-sm text-mauve-300">{SITE.venue.short}</p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
