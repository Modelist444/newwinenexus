import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

/**
 * The reading gauge (docs/origin.md): the ring around the logo in the header (SiteHeader) fills from the bottom as the
 * page is read, empty at the top and full at the footer, on every screen. One transform per frame while scrolling.
 * Still on the lite tier.
 */
function useReadingGauge() {
  useEffect(() => {
    const level = document.getElementById('read-gauge-level');
    const gauge = level?.closest('svg');
    if (!level || !gauge || document.documentElement.classList.contains('tier-lite')) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      level.style.transform = `translateY(${((1 - p) * 108).toFixed(2)}px)`;
      gauge.classList.toggle('is-full', p > 0.985);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
}

/**
 * The Pour, on desktop: a small orb of light that trails the pointer and warms what it passes. The native cursor
 * stays. Only for a mouse or trackpad, on the full experience tier, and never for reduced motion.
 */
function CursorLight() {
  const orb = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = orb.current;
    if (!el) return;
    let x = -999;
    let y = -999;
    let tx = x;
    let ty = y;
    let frame = 0;
    let shown = false;
    let paper = false;
    let overPhoto = false;
    const step = () => {
      // Ease towards the pointer so the light trails it a little, like something poured
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      // Light adds on dark surfaces and tints on ivory: check what is under the pointer
      const under = document.elementFromPoint(tx, ty);
      const onPaper = !!under?.closest('.theme-paper') && !under?.closest('.theme-paper .theme-dark');
      if (onPaper !== paper) {
        paper = onPaper;
        el.classList.toggle('on-paper', paper);
      }
      // ...and steps aside over photos, so it never washes a face
      const onPhoto = !!under?.closest('picture, [data-photo]');
      if (onPhoto !== overPhoto) {
        overPhoto = onPhoto;
        el.classList.toggle('over-photo', overPhoto);
      }
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(step) : 0;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      tx = e.clientX;
      ty = e.clientY;
      if (!shown) {
        x = tx;
        y = ty;
        shown = true;
        el.style.opacity = '1';
      }
      if (!frame) frame = requestAnimationFrame(step);
    };
    const onLeave = () => {
      shown = false;
      el.style.opacity = '0';
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener('blur', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('blur', onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={orb} aria-hidden="true" className="cursor-light pointer-events-none fixed left-0 top-0 z-[44] opacity-0 print:hidden" />;
}

/** The reading gauge on every screen; the cursor light for a mouse or trackpad only, rendered into <body>. */
export function Pour() {
  useReadingGauge();
  const [ready, setReady] = useState<{ fine: boolean; cursor: boolean } | null>(null);
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(any-pointer: coarse)').matches;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const full = document.documentElement.classList.contains('tier-full');
    setReady({ fine, cursor: fine && !still && full });
  }, []);
  if (!ready?.cursor) return null;
  return createPortal(<CursorLight />, document.body);
}
