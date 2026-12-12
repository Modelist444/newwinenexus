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
  // The player section, or the Listen live card in Watch: either on screen and the pill steps aside
  const [inView, setInView] = useState<Record<string, boolean>>({});
  const playerInView = Object.values(inView).some(Boolean);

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
      const io = new IntersectionObserver(([e]) => setInView((v) => ({ ...v, player: e.isIntersecting })), { threshold: 0.15 });
      io.observe(player);
      ios.push(io);
    }
    // The Watch card arrives with the sections after the first HTML: watch for it as it appears
    let card: Element | null = null;
    const cardIo = new IntersectionObserver(([e]) => setInView((v) => ({ ...v, card: e.isIntersecting })), { threshold: 0.1 });
    // The next-gathering card (first HTML) has its own Listen live link: the pill steps aside for it too
    const next = document.getElementById('next-gathering');
    const nextIo = new IntersectionObserver(([e]) => setInView((v) => ({ ...v, next: e.isIntersecting })), { threshold: 0.25 });
    if (next) nextIo.observe(next);
    ios.push(nextIo);
    const find = () => {
      const c = document.querySelector('.listen-card');
      if (c && c !== card) {
        card = c;
        cardIo.observe(c);
        mo.disconnect();
      }
    };
    const mo = new MutationObserver(find);
    mo.observe(document.getElementById('main') ?? document.body, { childList: true, subtree: true });
    find();
    return () => {
      ios.forEach((io) => io.disconnect());
      cardIo.disconnect();
      mo.disconnect();
    };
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
          <span aria-hidden="true" className="live-dot-halo h-2 w-2 rounded-full bg-champagne-300" />
          Live now
        </span>
      )}
    </a>
  );
}
