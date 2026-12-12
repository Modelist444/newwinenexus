import { useEffect, useId, useRef, type CSSProperties, type ReactNode } from 'react';

/*
 * The vessel (docs/origin.md): the ring of the ministry's logo, holding a level of liquid light. One drawing at every
 * size: the movement marks, the countdown, the reading gauge's big sibling. Inline SVG, transform only.
 *
 * Geometry (viewBox 0 0 100 100): the wall is a hairline circle; inside it, a slightly smaller circle holds the
 * liquid, so a thin band of air reads as glass. The liquid's surface is a faint meniscus (higher at the walls), drawn
 * as a line of champagne light. `level` 0 is empty, 1 is full.
 */

const clamp = (n: number) => Math.min(Math.max(n, 0), 1);

/** Where the liquid's surface sits, as a transform (SVG user units are px for CSS transforms). */
/** Full stops at the brim, so the surface still shows: a vessel running over, not a filled disc */
export const BRIM = 0.88;

export const liquidAt = (level: number) => `translateY(${((1 - clamp(level)) * 100).toFixed(2)}px)`;

export function Vessel({
  level,
  spill = false,
  className = '',
  style,
  children,
}: {
  level: number;
  /** Full and running over: the surface stands at the brim and the light leaves along the line */
  spill?: boolean;
  className?: string;
  style?: CSSProperties;
  /** Drawn above the liquid, inside the ring (the countdown's figures) */
  children?: ReactNode;
}) {
  const id = `v${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <span aria-hidden="true" className={`vessel relative inline-grid place-items-center ${spill ? 'is-spilling' : ''} ${className}`} style={style}>
      <svg viewBox="0 0 100 100" className="vessel-svg absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <clipPath id={`${id}c`}>
            <circle cx="50" cy="50" r="45.5" />
          </clipPath>
          <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="vessel-top" />
            <stop offset="1" className="vessel-bottom" />
          </linearGradient>
        </defs>
        <g clipPath={`url(#${id}c)`}>
          <g className="vessel-liquid" style={{ transform: liquidAt(Math.min(level, BRIM)) }}>
            {/* The surface dips a little in the middle and climbs the wall at both ends, as liquid does in a round vessel */}
            <path d="M-4 -1.5Q50 2.5 104 -1.5V112H-4Z" fill={`url(#${id}g)`} />
            {/* A soft band of light just under the surface: light, not a hard level */}
            <rect x="-4" y="0" width="108" height="7" className="vessel-glow" />
            <path d="M-4 -1.5Q50 2.5 104 -1.5" className="vessel-surface" />
          </g>
        </g>
        <circle cx="50" cy="50" r="49" className="vessel-wall" />
      </svg>
      {/* The ministry's monogram, faint inside the ring: the vessel is visibly their logo */}
      <span className="vessel-mark absolute inset-[24%]" />
      {children}
    </span>
  );
}

/**
 * Below the screen when the page starts: drained, then filled as it scrolls into view (CSS transitions on the
 * liquid and the fill line). Above the screen, on the lite tier and for reduced motion: drawn at its level, still.
 */
export function useFillOnView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    const root = document.documentElement;
    if (!el || root.classList.contains('tier-lite') || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    el.dataset.wait = '';
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        delete el.dataset.wait;
        io.disconnect();
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

const PART = { I: 'one', II: 'two', III: 'three' } as const;

/** Where the liquid's surface meets the right-hand wall, as a fraction of the ring's width (the fill line starts there). */
function surfaceJoin(level: number) {
  const y = (1 - clamp(level)) * 100 - 50;
  const r = 45.5;
  return (50 + Math.sqrt(Math.max(r * r - y * y, 0))) / 100;
}

/**
 * A movement of the page (docs/origin.md): the ring at its level, the movement's numeral and words, and a fill line
 * that runs from the ring across the page at the same height. The words float on that line, so they rise from one
 * movement to the next as the liquid does.
 */
export function ActMark({ n, words, level, spill = false, className = '' }: { n: keyof typeof PART; words: string; level: number; spill?: boolean; className?: string }) {
  const ref = useFillOnView<HTMLParagraphElement>();
  return (
    <p
      ref={ref}
      className={`act ${spill ? 'is-spilling' : ''} ${className}`}
      style={{ '--level': Math.min(level, BRIM), '--join': surfaceJoin(Math.min(level, BRIM)) } as CSSProperties}
    >
      <Vessel level={level} spill={spill} className="act-vessel" />
      <span className="act-text">
        {/* Full: the light spills over the rim and runs out along the line, to the edge of the screen */}
        <span aria-hidden="true" className="act-line" />
        <span className="sr-only">Part {PART[n]}: </span>
        <span className="act-words">{words}</span>
      </span>
    </p>
  );
}
