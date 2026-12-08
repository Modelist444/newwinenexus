import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import type { Photo as PhotoData } from '../../data/photos';
import { Photo } from './Photo';

/** How many prints are in each pile */
const PILE = 6;
/** How far (px) a sideways drag must travel before letting go flicks the print away */
const FLICK = 70;

/** Where each print in the pile rests, from the top one down: turned a little, offset a little */
const REST = [
  { x: 0, y: 0, r: 0 },
  { x: -2.5, y: 2, r: -3.5 },
  { x: 3, y: 3.5, r: 3 },
];

const calm = () =>
  typeof window !== 'undefined' &&
  (window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('tier-lite'));

/**
 * The prints: a gathering's photos as a small pile of real prints. Flick the top one sideways (drag, swipe) and it
 * slides off and settles at the back, showing the next; the Next button does the same from the keyboard. Pressing
 * the top print opens the full-screen story at that photo. Vertical scrolling is never captured (touch-action: pan-y).
 * Reduced motion and the lite tier: no slide or turn, the next photo simply takes the top. Transform and opacity only.
 */
export function Prints({
  title,
  photos,
  sizes,
  label,
  onOpen,
  onIntent,
  children,
}: {
  title: string;
  photos: readonly PhotoData[];
  sizes: string;
  /** Accessible name of the top print, given the index of the photo on top */
  label: (index: number) => string;
  onOpen: (index: number) => void;
  /** Called on pointer enter, pointer down and focus (to fetch the viewer early) */
  onIntent?: () => void;
  /** The words on the top print */
  children: ReactNode;
}) {
  const pile = photos.slice(0, Math.min(PILE, photos.length));
  const n = pile.length;
  const [top, setTop] = useState(0);
  const [dx, setDx] = useState(0);
  const [leaving, setLeaving] = useState<0 | 1 | -1>(0);
  const [said, setSaid] = useState('');
  const drag = useRef<{ id: number; x: number; y: number; on: boolean | null } | null>(null);
  const dragged = useRef(false);

  const next = (dir: 1 | -1) => {
    if (n < 2 || leaving) return;
    if (calm()) {
      advance();
      return;
    }
    setLeaving(dir);
  };
  const advance = () => {
    setTop((t) => (t + 1) % n);
    setLeaving(0);
    setDx(0);
  };
  // The print that leaves settles at the back after its slide (a timer, so it can never stay stuck mid-air)
  useEffect(() => {
    if (!leaving) return;
    const t = window.setTimeout(advance, 400);
    return () => window.clearTimeout(t);
  }, [leaving]); // eslint-disable-line react-hooks/exhaustive-deps
  // Announce the new top photo politely (not on first render)
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setSaid(`Photo ${top + 1} of ${n}: ${pile[top].alt}`);
  }, [top]); // eslint-disable-line react-hooks/exhaustive-deps

  const onDown = (e: ReactPointerEvent) => {
    onIntent?.();
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, on: null };
    dragged.current = false;
  };
  const onMove = (e: ReactPointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId || leaving) return;
    const mx = e.clientX - d.x;
    const my = e.clientY - d.y;
    if (d.on === null) {
      if (Math.abs(mx) < 8 && Math.abs(my) < 8) return;
      d.on = Math.abs(mx) > Math.abs(my); // a sideways drag flicks; anything else is the page scrolling
      if (d.on) (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    if (d.on) {
      dragged.current = true;
      setDx(Math.max(-150, Math.min(150, mx)));
    }
  };
  const onUp = (e: ReactPointerEvent) => {
    const d = drag.current;
    drag.current = null;
    if (!d || d.id !== e.pointerId || !d.on) return;
    if (Math.abs(dx) > FLICK) next(dx > 0 ? 1 : -1);
    else setDx(0);
  };

  return (
    <div className="prints relative">
      <div className="relative aspect-[4/5] sm:aspect-[5/6] lg:aspect-[5/4]">
        {pile.map((p, i) => {
          const depth = (i - top + n) % n;
          const isTop = depth === 0;
          const rest = REST[Math.min(depth, REST.length - 1)];
          let transform = `translate3d(${rest.x}%, ${rest.y}%, 0) rotate(${rest.r}deg)`;
          let opacity = depth < REST.length ? 1 : 0;
          let transition = 'transform 0.55s var(--ease-out), opacity 0.45s var(--ease-out)';
          if (isTop && leaving) {
            transform = `translate3d(${leaving * 125}%, -4%, 0) rotate(${leaving * 14}deg)`;
            opacity = 0;
            transition = 'transform 0.38s var(--ease-in-out), opacity 0.38s ease-in';
          } else if (isTop && dx) {
            transform = `translate3d(${dx}px, 0, 0) rotate(${dx / 28}deg)`;
            transition = 'none';
          }
          return (
            <div
              key={p.id}
              aria-hidden="true"
              className="print absolute inset-0"
              style={{ transform, opacity, transition, zIndex: n - depth } as CSSProperties}
            >
              {/* Only the prints that can be seen load their photo */}
              {depth < REST.length && (
                <>
                  <Photo photo={p} sizes={sizes} decorative className="h-full w-full object-cover" />
                  <span className="scrim-b absolute inset-x-0 bottom-0 h-3/5" />
                </>
              )}
            </div>
          );
        })}
        <button
          type="button"
          onPointerEnter={onIntent}
          onFocus={onIntent}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={() => {
            drag.current = null;
            setDx(0);
          }}
          onClick={(e) => {
            if (dragged.current) {
              e.preventDefault();
              dragged.current = false;
              return;
            }
            onOpen(top);
          }}
          className="group absolute inset-0 z-20 block touch-pan-y select-none overflow-hidden text-left"
          style={{
            transform: dx && !leaving ? `translate3d(${dx}px, 0, 0) rotate(${dx / 28}deg)` : undefined,
            opacity: leaving ? 0 : 1,
            transition: 'opacity 0.25s',
          }}
          aria-label={label(top)}
        >
          {children}
        </button>
      </div>
      {n > 1 && (
        <div className="mt-6 flex items-center justify-between gap-4">
          <p className="text-sm text-fg">
            <span className="hidden [@media(hover:hover)]:inline">Drag a print aside</span>
            <span className="[@media(hover:hover)]:hidden">Swipe a print aside</span> to see the next, or open the story.
          </p>
          <button
            type="button"
            onClick={() => next(1)}
            onFocus={onIntent}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line-strong text-fg-strong transition-colors hover:border-fg-strong"
            aria-label={`Next photo of ${title}`}
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
      <p className="sr-only" aria-live="polite">
        {said}
      </p>
    </div>
  );
}
