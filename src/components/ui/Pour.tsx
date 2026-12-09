import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

/**
 * The Pour, as you read: a thread of champagne light down the left edge of the screen (clear of the scrollbar) that
 * fills as the page is scrolled, with a small glowing head. Transform only, updated once per frame while scrolling.
 */
function ScrollThread() {
  const fill = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      if (fill.current) fill.current.style.transform = `scaleY(${p})`;
      if (head.current) {
        head.current.style.transform = `translate3d(0, ${p * (window.innerHeight - 6)}px, 0)`;
        head.current.style.opacity = p > 0.002 ? '1' : '0';
      }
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

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-y-0 left-[18px] z-[45] hidden w-[1.5px] lg:block print:hidden">
      <div className="absolute inset-0 bg-champagne-300/20" />
      <div ref={fill} className="pour-thread absolute inset-0 origin-top" style={{ transform: 'scaleY(0)' }} />
      <div ref={head} className="pour-thread-head absolute -left-[2.25px] top-0 h-1.5 w-1.5 rounded-full opacity-0" />
    </div>
  );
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

/** Both, for a mouse or trackpad only (on touch screens the browser shows its own position), rendered into <body>. */
export function Pour() {
  const [ready, setReady] = useState<{ fine: boolean; cursor: boolean } | null>(null);
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(any-pointer: coarse)').matches;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const full = document.documentElement.classList.contains('tier-full');
    setReady({ fine, cursor: fine && !still && full });
  }, []);
  if (!ready?.fine) return null;
  return createPortal(
    <>
      <ScrollThread />
      {ready.cursor && <CursorLight />}
    </>,
    document.body,
  );
}
