import { HandHeart, Navigation, Sparkles } from 'lucide-react';
import { SITE } from '../../data/site';
import { onAnchorClick } from '../../lib/scroll';

/**
 * Phones and small tablets: a fixed bar with the three things visitors come for.
 * Hidden on large screens, and hidden while the menu is open (the header sets data-menu-open on <html>).
 */
export function MobileActionBar() {
  const item =
    'flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-full text-[0.8125rem] font-bold leading-none transition-colors';
  return (
    <nav
      aria-label="Quick actions"
      className="mobile-bar fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      <div className="mx-auto flex max-w-md gap-1 rounded-full border border-white/10 bg-ink-900/92 p-1.5 shadow-[var(--shadow-e3)] backdrop-blur-md">
        <a href="#plan-visit" onClick={onAnchorClick} className={`${item} bg-ivory-100 text-ink-900`}>
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          Join us
        </a>
        <a href="#give" onClick={onAnchorClick} className={`${item} text-ivory-50 hover:bg-white/10`}>
          <HandHeart className="h-4 w-4 text-champagne-300" aria-hidden="true" />
          Give
        </a>
        <a href={SITE.venue.directionsUrl} target="_blank" rel="noopener noreferrer" className={`${item} text-ivory-50 hover:bg-white/10`}>
          <Navigation className="h-4 w-4 text-champagne-300" aria-hidden="true" />
          Directions
        </a>
      </div>
    </nav>
  );
}
