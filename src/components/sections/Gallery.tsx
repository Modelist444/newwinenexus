import { lazy, Suspense, useState } from 'react';
import { Play } from 'lucide-react';
import { EVENTS, GALLERY_STORIES, type Photo as PhotoData } from '../../data/photos';
import { SITE } from '../../data/site';
import { track } from '../../lib/analytics';
import { Prints } from '../ui/Prints';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { Library } from './Library';

// The full-screen viewer is its own chunk: fetched when a visitor points at, focuses or taps a story, not with the page
const loadViewer = () => import('../ui/StoryViewer');
const StoryViewer = lazy(() => loadViewer().then((m) => ({ default: m.StoryViewer })));

type Story = { id: string; title: string; when: string; cover: PhotoData; photos: readonly PhotoData[] };

/** A photo that may show someone under 18 appears only once the ministry has approved it (SITE.approvedPhotos). */
const cleared = (p: PhotoData) => !p.mayShowMinor || SITE.approvedPhotos.includes(p.id);

/** Each story opens on its cover (its first photo when none is set), then runs in the order of the photo list. */
function story(id: string, event: { title: string; when: string }, cover: PhotoData | undefined, list: readonly PhotoData[]): Story {
  const first = cover ?? list[0];
  return { id, ...event, cover: first, photos: [first, ...list.filter((p) => p !== first)].filter(cleared) };
}

/** One story per gathering with photos (GALLERY_STORIES in src/data/photos.ts); a story without photos stays hidden */
const STORIES: Story[] = GALLERY_STORIES.filter((s) => s.photos.length > 0)
  .map((s) => story(s.id, EVENTS[s.event], s.cover, s.photos))
  .filter((s) => s.photos.length > 0);
const COUNT = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'][STORIES.length] ?? String(STORIES.length);

/**
 * The gallery as two stories, one per gathering, each a pile of prints in true colour: flick the top print aside for
 * the next, or open the story full screen (StoryViewer). Below them, a film when SITE.film is set.
 */
export function Gallery() {
  const [open, setOpenState] = useState<{ story: Story; start: number } | null>(null);
  const setOpen = (next: { story: Story; start: number } | null) => {
    if (next) track('story_open', { story: next.story.id, photo: next.start + 1 });
    setOpenState(next);
  };

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="theme-dark section-y scroll-mt-16">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            id="gallery-title"
            eyebrow="Gallery"
            title={
              <>
                Moments from our <em>gatherings</em>
              </>
            }
          >
            <p>{COUNT} {STORIES.length === 1 ? 'gathering' : 'gatherings'}, told in pictures. Open a story to see it full screen, or browse every photo below.</p>
          </SectionHeading>
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-8 lg:gap-12">
          {STORIES.map((s, n) => (
            <Reveal key={s.id} delay={n * 0.1}>
              <article aria-labelledby={`story-${s.id}-title`}>
                <Prints
                  title={s.title}
                  photos={s.photos}
                  sizes="(min-width: 1024px) 56vw, (min-width: 768px) 84vw, 190vw"
                  label={(i) => `Open the story: ${s.title}, ${s.photos.length} photos${i ? `, at photo ${i + 1}` : ''}`}
                  onOpen={(i) => setOpen({ story: s, start: i })}
                  onIntent={loadViewer}
                >
                  <span className="absolute inset-x-0 bottom-0 p-7 sm:p-10">
                    <span className="block text-xs font-bold uppercase tracking-[0.16em] text-accent">
                      {s.when} · {s.photos.length} photos
                    </span>
                    <span
                      id={`story-${s.id}-title`}
                      className="mt-3 block font-heading text-[1.625rem] font-medium leading-[1.05] tracking-[-0.02em] text-fg-strong sm:text-[2rem]"
                    >
                      {s.title}
                    </span>
                  </span>
                </Prints>
              </article>
            </Reveal>
          ))}
        </div>

        <Library
          onOpen={(title, photos, start) =>
            setOpen({ story: { id: 'library', title, when: `${photos.length} photos`, cover: photos[0], photos }, start })
          }
        />

        <Film />
      </div>

      {open && (
        <Suspense fallback={null}>
          <StoryViewer
            title={open.story.title}
            when={open.story.when}
            photos={open.story.photos}
            start={open.start}
            whole={open.story.id === 'library'}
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
                className="h-full w-full object-cover transition-transform duration-700 [@media(hover:hover)]:group-hover:scale-[1.02]"
              />
              <span aria-hidden="true" className="absolute inset-0 grid place-items-center">
                <span className="grid h-24 w-24 place-items-center rounded-full border border-champagne-300/80 shadow-[0_0_40px_rgb(254_218_182/0.35)] transition-transform duration-500 group-hover:scale-110 sm:h-32 sm:w-32">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-champagne-400 text-ink-900 sm:h-20 sm:w-20">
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
