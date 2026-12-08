import { lazy, Suspense, useState, type CSSProperties } from 'react';
import { Play } from 'lucide-react';
import { EVENTS, GALLERY_GRADUATION, GALLERY_INWAS, purpleBanner, rowsOfGraduates, type Photo as PhotoData } from '../../data/photos';
import { SITE } from '../../data/site';
import { track } from '../../lib/analytics';
import { Photo } from '../ui/Photo';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

// The full-screen viewer is its own chunk: fetched when a visitor points at, focuses or taps a story, not with the page
const loadViewer = () => import('../ui/StoryViewer');
const StoryViewer = lazy(() => loadViewer().then((m) => ({ default: m.StoryViewer })));
const preload = { onPointerEnter: loadViewer, onPointerDown: loadViewer, onFocus: loadViewer };

type Story = { id: string; title: string; when: string; cover: PhotoData; photos: readonly PhotoData[] };

/** A photo that may show someone under 18 appears only once the ministry has approved it (SITE.approvedPhotos). */
const cleared = (p: PhotoData) => !p.mayShowMinor || SITE.approvedPhotos.includes(p.id);

/** Each story opens on its cover, then runs in the order of the photo list. */
function story(id: string, event: { title: string; when: string }, cover: PhotoData, list: readonly PhotoData[]): Story {
  return { id, ...event, cover, photos: [cover, ...list.filter((p) => p !== cover)].filter(cleared) };
}

const STORIES: Story[] = [
  story('inwas', EVENTS.inwas, purpleBanner, GALLERY_INWAS),
  story('graduation', EVENTS.graduation, rowsOfGraduates, GALLERY_GRADUATION),
];

/** How many photos the strip under each cover shows (after the cover); each opens the story at that photo. */
const STRIP = 5;

/** The story mark: the logo's ring, broken into one segment per photo, round the number of photos. */
function StoryRing({ count }: { count: number }) {
  const gap = Math.min((1.5 * count) / 360, 0.3); // about 1.5 degrees between segments: a ring of light, not dashes
  return (
    <span
      aria-hidden="true"
      className="absolute right-5 top-5 grid h-16 w-16 place-items-center sm:h-20 sm:w-20"
    >
      {/* On hover or focus the ring turns by one photo, like the story moving on */}
      <svg
        viewBox="0 0 64 64"
        className="absolute inset-0 h-full w-full drop-shadow-[0_0_6px_rgb(254_218_182/0.7)] transition-transform duration-700 ease-[var(--ease-out)] group-hover:[transform:rotate(var(--turn))] group-focus-visible:[transform:rotate(var(--turn))]"
        style={{ '--turn': `${360 / count}deg` } as CSSProperties}
      >
        <circle cx="32" cy="32" r="29" fill="rgb(18 6 19 / 0.45)" />
        <circle
          cx="32"
          cy="32"
          r="29"
          fill="none"
          stroke="var(--color-champagne-300)"
          strokeWidth="1.5"
          pathLength={count}
          strokeDasharray={`${1 - gap} ${gap}`}
          transform="rotate(-90 32 32)"
        />
      </svg>
      <span className="relative font-heading text-xl font-medium tabular-nums text-fg-strong sm:text-2xl">{count}</span>
    </span>
  );
}

/**
 * The gallery as two stories, one per gathering. Covers and strips carry a light brand grade (true colour comes back
 * on hover); a story opens full screen in true colour (StoryViewer). Below them, a film when SITE.film is set.
 */
export function Gallery() {
  const [open, setOpenState] = useState<{ story: Story; start: number } | null>(null);
  const setOpen = (next: { story: Story; start: number } | null) => {
    if (next) track('story_open', { story: next.story.id, photo: next.start + 1 });
    setOpenState(next);
  };

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="theme-dark section-y scroll-mt-16 bg-ink-950">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            split
            id="gallery-title"
            eyebrow="Gallery"
            title={
              <>
                Moments from our <em>gatherings</em>
              </>
            }
          >
            <p>Two gatherings, told in pictures. Open a story to see it full screen.</p>
          </SectionHeading>
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-8 lg:gap-12">
          {STORIES.map((s, n) => (
            <Reveal key={s.id} delay={n * 0.1}>
              <article aria-labelledby={`story-${s.id}-title`}>
                <button
                  type="button"
                  {...preload}
                  onClick={() => setOpen({ story: s, start: 0 })}
                  className="group relative block aspect-[4/5] w-full overflow-hidden rounded-card text-left shadow-[var(--shadow-e3)] sm:aspect-[5/6] lg:aspect-[5/4]"
                  aria-label={`Open the story: ${s.title}, ${s.photos.length} photos`}
                >
                  <Photo
                    photo={s.cover}
                    sizes="(min-width: 768px) 46vw, 100vw"
                    decorative
                    className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:scale-[1.04]"
                  />
                  <span aria-hidden="true" className="grade absolute inset-0 opacity-50" />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-950/95 via-ink-950/25 to-ink-950/10" />
                  <StoryRing count={s.photos.length} />
                  <span className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                    <span className="block text-xs font-bold uppercase tracking-[0.16em] text-accent">
                      {s.when} · {s.photos.length} photos
                    </span>
                    <span
                      id={`story-${s.id}-title`}
                      className="mt-3 block font-heading text-step-3 font-medium leading-[1.02] tracking-[-0.02em] text-fg-strong"
                    >
                      {s.title}
                    </span>
                  </span>
                </button>

                {/* Strip: step straight to a moment */}
                <ul className="mt-3 grid grid-cols-5 gap-2 sm:gap-3">
                  {s.photos.slice(1, STRIP + 1).map((p, i) => (
                    <li key={p.id}>
                      <button
                        type="button"
                        {...preload}
                        onClick={() => setOpen({ story: s, start: i + 1 })}
                        className="group relative block aspect-square w-full overflow-hidden rounded-panel"
                        aria-label={`Open ${s.title} at photo ${i + 2}: ${p.alt}`}
                      >
                        <Photo photo={p} sizes="(min-width: 768px) 9vw, 20vw" decorative className="h-full w-full object-cover" />
                        <span
                          aria-hidden="true"
                          className="grade absolute inset-0 opacity-50 transition-opacity duration-300 group-hover:opacity-0 group-focus-visible:opacity-0 group-active:opacity-0"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Film />
      </div>

      {open && (
        <Suspense fallback={null}>
          <StoryViewer
            title={open.story.title}
            when={open.story.when}
            photos={open.story.photos}
            start={open.start}
            onClose={() => setOpen(null)}
          />
        </Suspense>
      )}
    </section>
  );
}

/** A film of the ministry: a poster and a play mark; YouTube loads only when pressed. Hidden while SITE.film is empty. */
function Film() {
  const [playing, setPlaying] = useState(false);
  const { youtubeId, title } = SITE.film;
  if (!youtubeId) return null;
  const label = title || 'A film of the ministry';
  return (
    <Reveal className="mt-20 md:mt-28">
      <figure>
        <div className="relative aspect-video overflow-hidden rounded-card bg-ink-900 shadow-[var(--shadow-e4)]">
          {playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}?autoplay=1&rel=0`}
              title={label}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          ) : (
            <button
              type="button"
              onClick={() => {
                track('video_play', { video: 'film' });
                setPlaying(true);
              }}
              className="group absolute inset-0" aria-label={`Play the film: ${label}`}>
              <img
                src={`https://i.ytimg.com/vi/${encodeURIComponent(youtubeId)}/hqdefault.jpg`}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover opacity-80 transition-opacity duration-500 group-hover:opacity-100"
              />
              <span aria-hidden="true" className="absolute inset-0 grid place-items-center">
                <span className="grid h-24 w-24 place-items-center rounded-full border border-champagne-300/80 shadow-[0_0_40px_rgb(254_218_182/0.35)] transition-transform duration-500 group-hover:scale-110 sm:h-32 sm:w-32">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-champagne-300 text-ink-900 sm:h-20 sm:w-20">
                    <Play className="ml-1 h-7 w-7 fill-current" />
                  </span>
                </span>
              </span>
            </button>
          )}
        </div>
        <figcaption className="mt-4 font-heading text-step-2 font-medium text-fg-strong">{label}</figcaption>
      </figure>
    </Reveal>
  );
}
