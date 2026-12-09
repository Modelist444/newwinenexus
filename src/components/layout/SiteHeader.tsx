import { useEffect, useRef, useState } from 'react';
import { MapPin, Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../../data/nav';
import { SITE } from '../../data/site';
import { onAnchorClick } from '../../lib/scroll';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useScrollLock } from '../../hooks/useScrollLock';
import { LogoMark } from '../ui/Logo';
import { upcoming, useNow } from '../../lib/live';

// Sections without a nav item are watched too, so passing through them (Plan your visit, Gallery) lights nothing up
const NAV_IDS = [...NAV_ITEMS.map((item) => item.id), 'plan-visit', 'gallery'];

/** While a meeting is on: a small "Live now" pill that opens the live stream (hidden the rest of the week). */
function LiveNow() {
  const now = useNow(60_000);
  if (!now || !SITE.liveUrl || !upcoming(now).live) return null;
  return (
    <a
      href={SITE.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-champagne-400 px-4 text-xs font-bold uppercase tracking-[0.14em] text-ink-900 hover:bg-champagne-300"
    >
      <span aria-hidden="true" className="live-dot h-2 w-2 rounded-full bg-wine-500" />
      Live now
    </a>
  );
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  // Past the hero: the header's button takes the champagne fill. Over the hero it is an outline, so the hero's own
  // "Plan your visit" is the one filled button on the first screen.
  const [pastHero, setPastHero] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(NAV_IDS);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useScrollLock(menuOpen);

  // Lets other fixed UI (the mobile action bar) step aside while the menu is open
  useEffect(() => {
    document.documentElement.toggleAttribute('data-menu-open', menuOpen);
    return () => document.documentElement.removeAttribute('data-menu-open');
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      setPastHero(window.scrollY > window.innerHeight * 0.7);
    };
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
          solid ? 'bg-ink-900/97 backdrop-blur-md border-white/8 shadow-[0_8px_24px_-16px_rgb(0_0_0/0.6)]' : 'bg-transparent border-transparent'
        }`}
      >
        <div className="container-x flex h-16 items-center justify-between gap-4 sm:h-20">
          <a
            href="#top"
            onClick={(e) => onAnchorClick(e, () => setMenuOpen(false))}
            className="flex min-h-11 items-center gap-3 rounded-full pr-2"
          >
            {/* The reading gauge (docs/origin.md): the logo's ring fills from the bottom as the page is read. Drawn
                empty here; ui/Pour.tsx moves the level. */}
            <span className="relative grid shrink-0 place-items-center">
              <LogoMark size={40} />
              <svg aria-hidden="true" viewBox="0 0 100 100" className="read-gauge pointer-events-none absolute -inset-[5px] h-[50px] w-[50px] overflow-visible">
                <defs>
                  <clipPath id="read-gauge-clip">
                    <rect id="read-gauge-level" x="-4" y="-4" width="108" height="108" style={{ transform: 'translateY(108px)' }} />
                  </clipPath>
                </defs>
                <circle cx="50" cy="50" r="48" className="read-gauge-wall" />
                <circle cx="50" cy="50" r="44.5" className="read-gauge-liquid" clipPath="url(#read-gauge-clip)" />
                <circle cx="50" cy="50" r="48" className="read-gauge-lit" clipPath="url(#read-gauge-clip)" />
              </svg>
            </span>
            <span className="font-heading font-medium text-ivory-50 leading-tight tracking-normal [word-spacing:0.08em] text-base sm:text-lg">
              {/* Phones: the full name, on two short lines */}
              <span className="block text-[0.9375rem] leading-[1.08] sm:hidden">
                <span className="block">New Wine</span> <span className="block">School of the Spirit</span>
              </span>
              <span className="hidden sm:inline">{SITE.name}</span>
              <span className="sr-only">, back to top</span>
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
                      className={`inline-flex min-h-11 items-center rounded-full px-4 text-[0.9375rem] transition-colors ${
                        isActive ? 'bg-white/10 text-ivory-50' : 'text-ivory-50/85 hover:text-ivory-50'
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
            <LiveNow />
            {/* "Watch" is already in the nav (and "Live now" appears during meetings): the one button is for newcomers */}
            <a href="#plan-visit" onClick={onAnchorClick} className={`btn ${pastHero ? 'btn-primary' : 'btn-secondary !border-ivory-50/40 text-ivory-50'} hidden !min-h-11 !py-2 lg:inline-flex`}>
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Plan your visit
            </a>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-ivory-50"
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
          className="lg:hidden fixed inset-x-0 top-16 sm:top-20 bottom-0 overflow-y-auto overscroll-contain bg-ink-900 border-t border-white/8"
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
                      active === item.id ? 'bg-white/10 text-ivory-50' : 'text-lilac-200'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 space-y-4 border-t border-white/8 pt-6">
              <a href="#plan-visit" onClick={(e) => onAnchorClick(e, () => setMenuOpen(false))} className="btn btn-primary w-full">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Plan your visit
              </a>
              <p className="text-sm text-mist">{SITE.venue.short}</p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
