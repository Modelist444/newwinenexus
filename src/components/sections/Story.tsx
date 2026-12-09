import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { ArrowDown } from 'lucide-react';
import { SITE } from '../../data/site';
import { graduatesLookingUp, joyfulWorshippers, kneelingPrayer, type Photo as PhotoData } from '../../data/photos';
import { onAnchorClick } from '../../lib/scroll';
import { Photo } from '../ui/Photo';
import { Split } from '../ui/Split';
import { ActMark } from '../ui/Vessel';

type Chapter = {
  n: string;
  label: string;
  title: ReactNode;
  photo: PhotoData;
  /** Crop for the tall pinned frame on large screens, in percent */
  pinFocal?: readonly [number, number];
  body: ReactNode;
};

const PILLARS = [
  { title: 'Faith', text: 'Learning to trust God and His Word in every part of life.' },
  { title: 'Prophecy', text: 'Hearing what the Spirit is saying and growing in the prophetic.' },
  { title: 'Miracles', text: 'Believing God for healing and deliverance, and making room for His power.' },
];

const CHAPTERS: Chapter[] = [
  {
    n: '01',
    label: 'Who we are',
    title: (
      <>
        A home in Jos for the things of the <em>Spirit</em>
      </>
    ),
    photo: joyfulWorshippers,
    pinFocal: [48, 72],
    body: (
      <p className="lede">
        {SITE.name} is a ministry in Jos, Plateau State, Nigeria, led by {SITE.leader}. Whoever you are and wherever you
        are on your walk with God, you are welcome here.
      </p>
    ),
  },
  {
    n: '02',
    label: 'What we do',
    title: (
      <>
        A church <em>family</em>, and a school of the Spirit
      </>
    ),
    photo: graduatesLookingUp,
    pinFocal: [62, 45],
    body: (
      <>
        <p className="lede">
          On Sundays we gather for Supernatural Quantum Leap, to worship and to hear the Word. On Mondays the School of the
          Spirit teaches and equips believers.
        </p>
        {/* The ministry's own description of itself, word for word from its first website */}
        <figure className="pullquote mt-12">
          <blockquote>
            <p>Kingdom prophetic &amp; apostolic equipping platform.</p>
          </blockquote>
          <figcaption>In our own words</figcaption>
        </figure>
        {/* The same, plainly, for anyone new to these words */}
        <p className="mt-6 text-fg">
          In plain words: a place where believers are trained and equipped for prophetic and apostolic ministry, for God's
          Kingdom.
        </p>
      </>
    ),
  },
  {
    n: '03',
    label: 'Why it matters',
    title: (
      <>
        Here, we expect God to <em>move</em>
      </>
    ),
    photo: kneelingPrayer,
    pinFocal: [52, 40],
    body: (
      <>
        <ul className="border-t border-line">
          {PILLARS.map((p) => (
            <li key={p.title} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-line py-5 sm:grid-cols-[11rem_1fr]">
              <span className="font-heading text-step-2 font-medium tracking-[-0.02em] text-accent">{p.title}</span>
              <span className="text-fg">{p.text}</span>
            </li>
          ))}
        </ul>
        <div aria-hidden="true" className="light-rule mt-10" />
        <a href="#gatherings" onClick={onAnchorClick} className="link-quiet mt-5 inline-flex min-h-11 items-center gap-2 text-step-0 font-semibold">
          See when we meet
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </a>
      </>
    ),
  },
];

/** Which chapter is in the middle of the screen. */
function useActiveChapter(count: number) {
  const refs = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    refs.current.slice(0, count).forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [count]);
  return { refs, active };
}

/**
 * A slow drift of the pinned photos as the section scrolls (about 4% either way). Transform only, one write per
 * frame, only while the section is on screen; off for reduced motion and the lite tier.
 */
function useDrift(section: RefObject<HTMLElement | null>, layer: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const s = section.current;
    const el = layer.current;
    const root = document.documentElement;
    if (!s || !el || root.classList.contains('tier-lite') || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    let visible = false;
    const update = () => {
      frame = 0;
      const r = s.getBoundingClientRect();
      const p = Math.min(Math.max(-r.top / Math.max(r.height - window.innerHeight, 1), 0), 1);
      el.style.transform = `translate3d(0, ${((0.5 - p) * 8).toFixed(2)}%, 0)`;
    };
    const onScroll = () => {
      if (visible && !frame) frame = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) onScroll();
    });
    io.observe(s);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [section, layer]);
}

/**
 * The story in three chapters: who we are, what we do, why it matters.
 * Large screens: the photo is pinned beside the words and changes as each chapter reaches the middle of the screen,
 * with a rail of light filling chapter by chapter. Small screens: each chapter carries its own photo, joined by a
 * thread of light down the left edge. Photos are shown in their true colour.
 */
export function Story() {
  const { refs, active } = useActiveChapter(CHAPTERS.length);
  const section = useRef<HTMLElement>(null);
  const drift = useRef<HTMLDivElement>(null);
  useDrift(section, drift);

  return (
    <section
      ref={section}
      id="about"
      aria-labelledby="about-title"
      className="theme-paper relative scroll-mt-16"
    >
      <h2 id="about-title" className="sr-only">
        About us
      </h2>
      {/* Movement I of the page (docs/origin.md): the vessel almost empty */}
      <div className="container-x act-band act-top">
        <ActMark n="I" words="Come thirsty." level={0.18} />
      </div>
      <div className="lg:grid lg:grid-cols-2">
        {/* Pinned photos (large screens) */}
        <div className="relative hidden lg:block">
          <div className="sticky top-0 h-[100svh] overflow-hidden">
            <div ref={drift} className="absolute inset-0 scale-110 will-change-transform">
              {CHAPTERS.map((c, i) => (
                <div key={c.n} aria-hidden="true" className={`story-photo absolute inset-0 ${i === active ? 'is-active' : ''}`}>
                  <Photo photo={c.photo} sizes="165vh" decorative focal={c.pinFocal} blur={i === 0} className="h-full w-full object-cover" />
                </div>
              ))}
            </div>
            {/* A hard edge against the words' column; only a low scrim under the chapter rail */}
            <div aria-hidden="true" className="scrim-b absolute inset-x-0 bottom-0 h-2/5" />


            {/* Chapter rail: lines of light fill as the chapters pass (transform and opacity only) */}
            <ol aria-hidden="true" className="absolute bottom-10 left-10 right-10 flex gap-8">
              {CHAPTERS.map((c, i) => (
                <li key={c.n} className="min-w-28">
                  <span className="block h-px overflow-hidden bg-white/20">
                    <span
                      className="block h-full origin-left bg-champagne-300 transition-transform duration-700 ease-[var(--ease-out)]"
                      style={{ transform: `scaleX(${i <= active ? 1 : 0})` }}
                    />
                  </span>
                  <span className="relative mt-3 block whitespace-nowrap text-xs font-bold uppercase tracking-[0.16em]">
                    <span className="text-white/50">
                      {c.n} {c.label}
                    </span>
                    <span
                      className={`absolute inset-0 text-champagne-300 transition-opacity duration-500 ${i === active ? 'opacity-100' : 'opacity-0'}`}
                    >
                      {c.n} {c.label}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Chapters */}
        <div className="relative">
          {CHAPTERS.map((c, i) => (
            <article
              key={c.n}
              ref={(el) => {
                refs.current[i] = el;
              }}
              data-i={i}
              aria-labelledby={`story-${c.n}`}
              className="relative flex flex-col lg:min-h-[52svh] lg:justify-center lg:py-[5svh]"
            >
              {/* Small screens: a thread of light down the left edge, filling as each chapter is read */}
              <span aria-hidden="true" className="absolute bottom-0 left-3 top-[75vw] w-px overflow-hidden sm:left-4 sm:top-[56.25vw] lg:hidden">
                <span
                  className="block h-full origin-top bg-gradient-to-b from-champagne-300/0 via-champagne-300/60 to-champagne-300/0 transition-transform duration-1000 ease-[var(--ease-out)]"
                  style={{ transform: `scaleY(${i <= active ? 1 : 0})` }}
                />
              </span>
              {/* Small screens: the chapter's own photo */}
              <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:hidden">
                <Photo photo={c.photo} sizes="100vw" blur={i === 0} className="h-full w-full object-cover" />
              </div>

              <div className="relative px-7 pb-14 pt-2 sm:px-10 lg:px-16 lg:pb-0 xl:px-24">
                {/* Each chapter opens on its number, large, beside its name */}
                <p className="flex items-end gap-4">
                  <span aria-hidden="true" className="numeral text-6xl leading-none text-plum-3 sm:text-7xl">
                    {c.n}
                  </span>
                  <span className="pb-1.5 text-sm font-bold uppercase tracking-[0.16em] text-fg-strong">{c.label}</span>
                </p>
                <Split as="h3" id={`story-${c.n}`} className="h-display story-title mt-5 max-w-[16ch] text-balance lg:max-w-none lg:text-[clamp(3.25rem,4.6vw,4.75rem)]">
                  {c.title}
                </Split>
                <div className="mt-8 max-w-xl">{c.body}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
      {/* The edge into the ivory of Gatherings, marked by a hairline of light */}
      <div aria-hidden="true" className="light-rule" />
    </section>
  );
}
