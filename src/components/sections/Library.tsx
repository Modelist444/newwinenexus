import { Maximize2 } from 'lucide-react';
import { useState } from 'react';
import { EVENTS, LIBRARY, PHOTO_GROUPS, type LibraryPhoto, type PhotoGroup } from '../../data/photos';
import { SITE } from '../../data/site';
import { track } from '../../lib/analytics';
import { Photo } from '../ui/Photo';

/** A photo that may show someone under 18 appears only once the ministry has approved it (SITE.approvedPhotos). */
const cleared = (p: LibraryPhoto) => !p.mayShowMinor || SITE.approvedPhotos.includes(p.id);
/**
 * "All" deals the groups out in proportion to their size: each next photo comes from the group least far through its
 * own list. So the first screen shows both gatherings and every kind of moment, the close moments of worship and
 * prayer lead, and the few wide views of the hall and the building fall far apart. Each group keeps its own order.
 */
const ALL = (() => {
  const queues = PHOTO_GROUPS.map((g) => LIBRARY.filter((p) => cleared(p) && p.group === g.id)).filter((q) => q.length);
  const taken = queues.map(() => 0);
  const out: LibraryPhoto[] = [];
  const total = queues.reduce((n, q) => n + q.length, 0);
  while (out.length < total) {
    let best = -1;
    queues.forEach((q, i) => {
      if (taken[i] < q.length && (best < 0 || (taken[i] + 0.5) / q.length < (taken[best] + 0.5) / queues[best].length)) best = i;
    });
    out.push(queues[best][taken[best]++]);
  }
  return out;
})();
const PAGE = 24;

type Choice = PhotoGroup | 'all';
const CHOICES: { id: Choice; label: string; count: number }[] = [
  { id: 'all', label: 'All', count: ALL.length },
  ...PHOTO_GROUPS.map((g) => ({ ...g, count: ALL.filter((p) => p.group === g.id).length })).filter((g) => g.count > 0),
];

/**
 * Every photo, by group: a calm grid of even frames in true colour, 24 at a time (the rest load only when asked), each
 * opening the full-screen viewer on the photos of the group chosen. Only the frames on screen load (lazy images).
 */
export function Library({ onOpen }: { onOpen: (title: string, photos: readonly LibraryPhoto[], start: number) => void }) {
  const [choice, setChoice] = useState<Choice>('all');
  const [shown, setShown] = useState(PAGE);
  const list = choice === 'all' ? ALL : ALL.filter((p) => p.group === choice);
  const label = CHOICES.find((c) => c.id === choice)?.label ?? 'All';
  const title = choice === 'all' ? 'Every photo' : label;

  return (
    <section aria-labelledby="library-title" className="mt-24 md:mt-32">
      <div>
        <h3 id="library-title" className="font-heading text-[1.75rem] font-medium leading-none tracking-[-0.02em] text-fg-strong sm:text-[2.25rem]">
          Every <em>photo</em>
        </h3>
        <p className="mt-3 max-w-xl text-sm text-fg-muted sm:text-base">
          {ALL.length} photos from the {EVENTS.inwas.title}, {EVENTS.inwas.when}, and the {EVENTS.graduation.title}
        </p>
      </div>

      <div role="group" aria-label="Show photos of" className="chip-row -mx-1 mt-7 flex gap-2 overflow-x-auto px-1 pb-2 sm:flex-wrap sm:overflow-visible lg:grid lg:grid-cols-4">
        {CHOICES.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={choice === c.id}
            onClick={() => {
              setChoice(c.id);
              setShown(PAGE);
              track('library_filter', { group: c.id });
            }}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full lg:w-full border border-line-strong py-1 pl-1.5 pr-4 text-sm font-bold text-fg transition-colors aria-pressed:border-champagne-300 aria-pressed:bg-champagne-300 aria-pressed:text-ink-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-300"
          >
            {/* A small picture from the group (public/images/chips/<group>.webp, 96px squares from its first photo;
                "All" is four groups in one). Decorative: the label says it all. */}
            <img
              src={`/images/chips/${c.id}.webp`}
              alt=""
              width={32}
              height={32}
              loading="lazy"
              decoding="async"
              className="h-8 w-8 shrink-0 rounded-full object-cover ring-1 ring-black/10"
            />
            {c.label}
            <span className="font-normal tabular-nums opacity-80">{c.count}</span>
          </button>
        ))}
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
        {list.slice(0, shown).map((p, i) => (
          <li key={p.id}>
            <button
              type="button"
              onClick={() => onOpen(title, list, i)}
              aria-label={`Open full screen: ${p.alt}`}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[0.375rem] ring-1 ring-inset ring-transparent transition-shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-300 [@media(hover:hover)]:hover:ring-champagne-300/70"
            >
              <Photo
                photo={p}
                sizes="(min-width: 1280px) 19rem, (min-width: 1024px) 24vw, (min-width: 640px) 32vw, 49vw"
                decorative
                className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:scale-[1.03]"
              />
              {/* On hover and focus: the tile opens full screen */}
              <span aria-hidden="true" className="pointer-events-none absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-ink-950/75 text-ivory-50 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Maximize2 className="h-4 w-4" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <p aria-live="polite" className="mt-8 text-sm text-fg-muted">
        Showing {Math.min(shown, list.length)} of {list.length}
        {choice === 'all' ? '' : ` in ${label}`}
      </p>
      {shown < list.length && (
        <button type="button" onClick={() => setShown((n) => n + PAGE)} className="btn btn-secondary mt-4">
          Show {Math.min(PAGE, list.length - shown)} more
        </button>
      )}
    </section>
  );
}
