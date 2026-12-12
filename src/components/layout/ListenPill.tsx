import { useEffect, useRef, useState } from 'react';
import { Headphones } from 'lucide-react';
import { onAnchorClick } from '../../lib/scroll';
import { useListen } from '../ui/ListenLive';

const INTERACTIVE = 'a, button, input, select, textarea, summary, label, [role="button"]';

/** Whether anything readable or pressable on the page lies under the pill: text, links, buttons (the giving copy buttons). */
function covers(pill: HTMLElement): boolean {
  const r = pill.getBoundingClientRect();
  // 6px of room all round, and 8px more above: hidden, the pill sits 8px lower than where it shows
  const box = { l: r.left - 6, t: r.top - 14, r: r.right + 6, b: r.bottom + 6 };
  const hit = (q: DOMRect) => q.width > 0 && q.height > 0 && q.left < box.r && q.right > box.l && q.top < box.b && q.bottom > box.t;
  const seen = new Set<Element>();
  // A grid of points about 10px apart, close enough that no line of text falls between them
  const cols = Math.ceil((box.r - box.l) / 24);
  const rows = Math.ceil((box.b - box.t) / 10);
  for (let i = 0; i <= cols; i++) {
    for (let j = 0; j <= rows; j++) {
      const x = box.l + ((box.r - box.l) * i) / cols;
      const y = box.t + ((box.b - box.t) * j) / rows;
      for (const el of document.elementsFromPoint(x, y)) {
        if (seen.has(el) || pill.contains(el) || el === document.body || el === document.documentElement) continue;
        seen.add(el);
        if (el.matches(INTERACTIVE) || el.closest(INTERACTIVE)) return true;
        for (const node of el.childNodes) {
          if (node.nodeType !== Node.TEXT_NODE || !node.textContent?.trim()) continue;
          const range = document.createRange();
          range.selectNodeContents(node);
          if ([...range.getClientRects()].some(hit)) return true;
        }
      }
    }
  }
  return false;
}

/**
 * A small floating "Listen live" that takes visitors back to the player (#listen, ListenPlayer.tsx) from anywhere on
 * the page. It appears once the hero's buttons have scrolled away, and steps aside:
 * - while any part of the Listen live section is on screen, or the Watch card or the next-gathering card (each has
 *   its own Listen live), or the menu is open;
 * - whenever it would cover text, a link or a button (the giving copy buttons among them): it hides at once and comes
 *   back only once the spot under it has stayed clear for a moment.
 * On phones it sits above the action bar, never over it. "Live now" only at live times (useListen).
 * Rendered only in the browser (App.tsx), so it is never in the first HTML.
 */
export function ListenPill() {
  const { on, live } = useListen();
  const [pastHero, setPastHero] = useState(false);
  const [inView, setInView] = useState<Record<string, boolean>>({});
  const [clear, setClear] = useState(false);
  const pill = useRef<HTMLAnchorElement>(null);
  const wanted = pastHero && !Object.values(inView).some(Boolean);

  useEffect(() => {
    const hero = document.getElementById('hero-actions');
    const ios: IntersectionObserver[] = [];
    const watch = (el: Element | null, key: string, threshold = 0) => {
      if (!el) return;
      const io = new IntersectionObserver(([e]) => setInView((v) => ({ ...v, [key]: e.isIntersecting })), { threshold });
      io.observe(el);
      ios.push(io);
    };
    if (hero) {
      const io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0));
      io.observe(hero);
      ios.push(io);
    }
    // Any part of the player's section on screen
    watch(document.getElementById('listen'), 'player');
    watch(document.getElementById('next-gathering'), 'next', 0.25);
    // The Watch card arrives with the sections after the first HTML: watch for it as it appears
    const find = () => {
      const c = document.querySelector('.listen-card');
      if (c) {
        watch(c, 'card', 0.1);
        mo.disconnect();
      }
    };
    const mo = new MutationObserver(find);
    mo.observe(document.getElementById('main') ?? document.body, { childList: true, subtree: true });
    find();
    return () => {
      ios.forEach((io) => io.disconnect());
      mo.disconnect();
    };
  }, []);

  // While it is wanted, look under it as the page moves: hide at once over text, return after 350ms clear
  useEffect(() => {
    if (!wanted) return;
    let frame = 0;
    let timer = 0;
    const check = () => {
      frame = 0;
      if (!pill.current) return;
      if (covers(pill.current)) {
        window.clearTimeout(timer);
        timer = 0;
        setClear(false);
      } else if (!timer) {
        timer = window.setTimeout(() => {
          timer = 0;
          if (pill.current && !covers(pill.current)) setClear(true);
        }, 350);
      }
    };
    const onMove = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    // Text can also arrive under it without a scroll (sections fading in, a list opening): look again twice a second
    const every = window.setInterval(onMove, 500);
    window.addEventListener('scroll', onMove, { passive: true });
    window.addEventListener('resize', onMove);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.clearInterval(every);
      window.removeEventListener('scroll', onMove);
      window.removeEventListener('resize', onMove);
      setClear(false);
    };
  }, [wanted]);

  if (!on) return null;
  const shown = wanted && clear;
  return (
    <a
      ref={pill}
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
