import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import type { Photo as PhotoData } from '../../data/photos';
import { useScrollLock } from '../../hooks/useScrollLock';
import { Photo } from './Photo';

const SLIDE_MS = 5000;

/**
 * A full-screen story: one event's photos, one at a time, with a progress line that runs while each photo is shown.
 * Tap the right of the screen (or press the right arrow) for the next photo, the left for the previous; drag or
 * swipe sideways to move with your finger, swipe down to close. Holding pauses it, and it never advances on its
 * own for visitors who prefer reduced motion. Focus starts on Pause, so Space pauses; Esc closes; focus stays inside
 * and returns to the opener.
 */
export function StoryViewer({
  title,
  when,
  photos,
  start,
  onClose,
  whole = false,
}: {
  /** Show each photo whole on portrait screens too (the library), not filling the screen as a story does */
  whole?: boolean;
  title: string;
  when: string;
  photos: readonly PhotoData[];
  start: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(start);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [held, setHeld] = useState(false);
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const playRef = useRef<HTMLButtonElement>(null);
  const pointer = useRef<{ id: number; x: number; y: number; t: number; moved: boolean } | null>(null);
  useScrollLock(true);

  const count = photos.length;
  const go = useCallback((to: number) => setIndex(Math.min(Math.max(to, 0), count - 1)), [count]);
  const next = useCallback(() => (index < count - 1 ? go(index + 1) : onClose()), [index, count, go, onClose]);
  const prev = useCallback(() => go(index - 1), [index, go]);

  // Advance after each photo's time, unless paused or held
  useEffect(() => {
    if (!playing || held || drag) return;
    const t = window.setTimeout(next, SLIDE_MS);
    return () => window.clearTimeout(t);
  }, [index, playing, held, drag, next]);

  // Keyboard, and focus kept inside the dialog
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    playRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === ' ' && (e.target as HTMLElement)?.tagName !== 'BUTTON') {
        e.preventDefault();
        setPlaying((p) => !p);
      } else if (e.key === 'Tab' && dialog.current) {
        const f = dialog.current.querySelectorAll<HTMLElement>('button');
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) {
          e.preventDefault();
          f[f.length - 1].focus();
        } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) {
          e.preventDefault();
          f[0].focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      opener?.focus?.();
    };
  }, [next, prev, onClose]);

  // Pointer: a hold pauses; a short tap steps by which side was tapped; a drag moves the photos with the finger
  const onDown = (e: ReactPointerEvent) => {
    if ((e.target as HTMLElement).closest('button')) return;
    pointer.current = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), moved: false };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setHeld(true);
  };
  const onMove = (e: ReactPointerEvent) => {
    const p = pointer.current;
    if (!p || p.id !== e.pointerId) return;
    const dx = e.clientX - p.x;
    const dy = e.clientY - p.y;
    if (!p.moved && Math.hypot(dx, dy) < 8) return;
    p.moved = true;
    // Lock to the main direction: sideways moves between photos, down closes
    setDrag(Math.abs(dx) > Math.abs(dy) ? { x: dx, y: 0 } : { x: 0, y: Math.max(dy, 0) });
  };
  const onUp = (e: ReactPointerEvent) => {
    const p = pointer.current;
    pointer.current = null;
    setHeld(false);
    if (!p || p.id !== e.pointerId) return;
    const dt = Math.max(performance.now() - p.t, 1);
    const dx = e.clientX - p.x;
    const dy = e.clientY - p.y;
    setDrag(null);
    if (!p.moved) {
      // A tap: left third goes back, the rest goes on (a long press was a pause, so it does nothing)
      if (dt < 350) (p.x < window.innerWidth / 3 ? prev : next)();
      return;
    }
    const fast = Math.abs(dx) / dt > 0.5;
    if (Math.abs(dx) > Math.abs(dy)) {
      if (dx < -60 || (fast && dx < 0)) next();
      else if (dx > 60 || (fast && dx > 0)) prev();
    } else if (dy > 110 || dy / dt > 0.6) onClose();
  };

  const photo = photos[index];
  const running = playing && !held && !drag;
  const width = typeof window === 'undefined' ? 1 : window.innerWidth;
  const height = typeof window === 'undefined' ? 1 : window.innerHeight;
  /** On a portrait screen the photo is cropped to the screen's shape: place the window so the focal point is centred. */
  const portraitPosition = (p: PhotoData) => {
    const shown = width / height / (p.width / p.height); // share of the photo's width that fits
    if (shown >= 1) return undefined;
    const x = Math.min(Math.max((p.focal[0] / 100 - shown / 2) / (1 - shown), 0), 1) * 100;
    return `${x.toFixed(1)}% ${p.focal[1]}%`;
  };

  return createPortal(
    <div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label={`${title}, photo ${index + 1} of ${count}`}
      className="theme-dark fixed inset-0 z-[80] select-none overflow-hidden bg-ink-950"
      style={{ opacity: drag && drag.y ? 1 - Math.min(drag.y / 500, 0.6) : 1 }}
    >
      {/* The photo's own colours, blurred, fill the space around it */}
      <div
        aria-hidden="true"
        className="absolute inset-0 scale-125 bg-cover bg-center opacity-70 blur-[40px] brightness-[0.55] saturate-[1.4]"
        style={photo.placeholder ? { backgroundImage: `url(${photo.placeholder})` } : { backgroundColor: photo.tone }}
      />

      {/* Track of the previous, current and next photo, moved by the finger and settling with a soft ease */}
      <div
        className="absolute inset-0 touch-none"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        {[-1, 0, 1].map((offset) => {
          const p = photos[index + offset];
          if (!p) return null;
          const x = offset * width + (drag?.x ?? 0);
          const y = offset === 0 ? (drag?.y ?? 0) : 0;
          return (
            <div
              key={p.id}
              aria-hidden={offset !== 0}
              className={`absolute inset-0 flex items-center justify-center overflow-hidden px-0 pb-28 pt-24 sm:px-20 portrait:!p-0 [&>picture]:contents ${drag ? '' : 'transition-[transform,opacity] duration-500 ease-[var(--ease-out)]'}`}
              style={{
                transform: `translate3d(${x}px, ${y}px, 0) scale(${offset === 0 && drag?.y ? 1 - Math.min(drag.y / 1500, 0.15) : 1})`,
                // Neighbours stay hidden unless the finger is moving them, so a step cross-fades as it slides
                opacity: offset === 0 || (drag && drag.x) ? 1 : 0,
              }}
            >
              <Photo
                photo={p}
                // Portrait screens show the photo at full height, so it is as wide as the height times its shape
                sizes={`(orientation: portrait) ${Math.ceil((p.width / p.height) * 108)}vh, 100vw`}
                priority
                className={`pointer-events-none max-h-[calc(100svh-13rem)] w-auto max-w-full rounded-none object-contain sm:rounded-panel ${whole ? 'portrait:h-auto portrait:max-h-full portrait:w-full portrait:rounded-none' : 'portrait:h-full portrait:max-h-none portrait:w-full portrait:rounded-none portrait:object-cover'} ${
                  offset === 0 ? (index % 2 ? 'story-drift story-drift-left' : 'story-drift') : ''
                }`}
                style={{
                  backgroundImage: 'none',
                  ...(height > width && !whole ? { objectPosition: portraitPosition(p) } : null),
                  ...(offset === 0 ? { animationPlayState: running ? 'running' : 'paused', animationDuration: `${SLIDE_MS + 800}ms` } : null),
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Top: progress, the event and the controls */}
      <div className="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-ink-950/85 via-ink-950/55 to-transparent px-4 pb-16 pt-[max(env(safe-area-inset-top),1rem)] sm:px-8">
        <div aria-hidden="true" className="relative h-[3px] overflow-hidden rounded-full bg-white/15">
          {/* Photos seen so far */}
          <div className="absolute inset-y-0 left-0 w-full origin-left bg-white/40" style={{ transform: `scaleX(${index / count})` }} />
          {/* This photo's time, running as a thread of light */}
          <div
            key={index}
            className="story-progress absolute inset-y-0 w-full origin-left bg-champagne-300"
            style={{
              left: `${(index / count) * 100}%`,
              width: `${100 / count}%`,
              animationPlayState: running ? 'running' : 'paused',
              animationDuration: `${SLIDE_MS}ms`,
            }}
          />
          {/* A faint gap every five photos, so the place in a story reads without counting (not in long runs, where the
              gaps would read as a count of their own) */}
          {Array.from({ length: count <= 20 ? Math.floor((count - 1) / 5) : 0 }, (_, k) => (
            <span key={k} className="absolute inset-y-0 w-[3px] bg-ink-950" style={{ left: `calc(${(((k + 1) * 5) / count) * 100}% - 1.5px)` }} />
          ))}
        </div>
        <div className="pointer-events-auto mt-4 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="font-heading text-base font-medium leading-tight text-fg-strong sm:text-xl">{title}</p>
            <p className="text-sm text-fg-muted">
              {when} · {index + 1} of {count}
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              ref={playRef}
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-fg-strong hover:bg-white/20"
              aria-label={playing ? 'Pause the story' : 'Play the story'}
            >
              {playing ? <Pause className="h-5 w-5" aria-hidden="true" /> : <Play className="h-5 w-5" aria-hidden="true" />}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ivory-100 text-ink-900 hover:bg-white"
              aria-label="Close"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom: what is happening in the photo (portrait screens: a compact frosted panel, .story-caption in index.css) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/90 via-ink-950/60 to-transparent px-5 pb-[max(env(safe-area-inset-bottom),1.5rem)] pt-24 text-center sm:px-8 story-caption">
        <p aria-live="polite" className="mx-auto max-w-xl text-base text-fg sm:text-lg">
          {photo.alt}
        </p>
      </div>

      {/* Large screens: visible previous and next */}
      <button
        type="button"
        onClick={prev}
        disabled={index === 0}
        className="absolute left-5 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-fg-strong hover:bg-white/20 disabled:opacity-0 sm:inline-flex"
        aria-label="Previous photo"
      >
        <ChevronLeft className="h-6 w-6" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={next}
        className="absolute right-5 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-fg-strong hover:bg-white/20 sm:inline-flex"
        aria-label={index === count - 1 ? 'Close the story' : 'Next photo'}
      >
        <ChevronRight className="h-6 w-6" aria-hidden="true" />
      </button>
    </div>,
    document.body,
  );
}
