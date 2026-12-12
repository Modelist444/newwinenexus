import { useEffect, useState } from 'react';
import { Headphones } from 'lucide-react';
import { onAnchorClick } from '../../lib/scroll';
import { useListen } from '../ui/ListenLive';

/**
 * A small floating "Listen live" that takes visitors back to the player (#listen, ListenPlayer.tsx) from anywhere on
 * the page. It appears once the hero's buttons have scrolled away, steps aside while the player itself is on screen
 * or the menu is open, and sits above the phone's action bar. "Live now" only at live times (useListen).
 * Rendered only in the browser (App.tsx), so it is never in the first HTML.
 */
export function ListenPill() {
  const { on, live } = useListen();
  const [pastHero, setPastHero] = useState(false);
  const [playerInView, setPlayerInView] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('hero-actions');
    const player = document.getElementById('listen');
    const ios: IntersectionObserver[] = [];
    if (hero) {
      const io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0));
      io.observe(hero);
      ios.push(io);
    }
    if (player) {
      const io = new IntersectionObserver(([e]) => setPlayerInView(e.isIntersecting), { threshold: 0.15 });
      io.observe(player);
      ios.push(io);
    }
    return () => ios.forEach((io) => io.disconnect());
  }, []);

  if (!on) return null;
  const shown = pastHero && !playerInView;
  return (
    <a
      href="#listen"
      onClick={onAnchorClick}
      data-shown={shown ? '' : undefined}
      aria-hidden={shown ? undefined : true}
      tabIndex={shown ? undefined : -1}
      aria-label={`Listen live${live ? ', live now' : ''}: go to the audio player`}
      className="listen-pill theme-dark fixed z-40 inline-flex min-h-11 items-center gap-2 rounded-full border border-champagne-300/30 bg-ink-900/92 py-2 pl-3.5 pr-4 text-sm font-bold text-fg-strong shadow-[var(--shadow-e3)] backdrop-blur-md transition-colors hover:border-champagne-300/60"
    >
      <Headphones className="h-4 w-4 text-champagne-300" aria-hidden="true" />
      Listen live
      {live && (
        <span className="inline-flex items-center gap-1.5 border-l border-white/15 pl-2 text-xs uppercase tracking-[0.14em] text-champagne-300">
          <span aria-hidden="true" className="live-dot h-2 w-2 rounded-full bg-champagne-300" />
          Live now
        </span>
      )}
    </a>
  );
}
