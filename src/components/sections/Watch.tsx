import { useMemo, useState } from 'react';
import { BookOpen, Facebook, Headphones, Play, Search, Youtube } from 'lucide-react';
import { SITE } from '../../data/site';
import { track } from '../../lib/analytics';
import { SERMONS, sermonThumbnail, type Sermon } from '../../data/sermons';
import { band } from '../../data/photos';
import { Modal } from '../ui/Modal';
import { Photo } from '../ui/Photo';
import { Reveal } from '../ui/Reveal';

const SUBSCRIBE_URL = `${SITE.social.youtube}?sub_confirmation=1`;
/** A channel's uploads playlist id is its channel id with "UC" swapped for "UU". */
const UPLOADS_PLAYLIST = SITE.social.youtubeChannelId ? `UU${SITE.social.youtubeChannelId.slice(2)}` : '';

const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

/** Click-to-load player for the channel's latest uploads: nothing loads from YouTube until it is pressed. */
function LatestUploads() {
  const [loaded, setLoaded] = useState(false);
  if (!UPLOADS_PLAYLIST) return null;
  return (
    <div className="relative h-full overflow-hidden">
      <div className="relative aspect-[4/3] h-full bg-ink-950 sm:aspect-video lg:aspect-auto lg:min-h-[26rem]">
        {loaded ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/videoseries?list=${UPLOADS_PLAYLIST}&autoplay=1`}
            title={`Latest videos from ${SITE.name}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              track('video_play', { video: 'latest' });
              setLoaded(true);
            }}
            className="theme-dark group absolute inset-0 block text-left"
          >
            <Photo
              photo={band}
              focal={[50, 0]}
              sizes="(min-width: 1024px) 56vw, 100vw"
              decorative
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 [@media(hover:hover)]:group-hover:scale-[1.03]"
            />
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-[rgb(9_7_10/0.55)] to-transparent" />
            <span className="absolute inset-x-0 top-0 flex flex-row-reverse items-center justify-end gap-4 p-5 sm:gap-6 sm:p-8">
              <span>
                <span className="block text-xs font-bold uppercase tracking-[0.16em] text-accent">YouTube</span>
                <span className="mt-2 block font-heading text-2xl font-medium leading-tight text-fg-strong sm:text-3xl">Play our latest videos</span>
                <span className="mt-1 block text-sm text-fg-muted">Plays on this page</span>
              </span>
              <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-champagne-300 text-ink-900 shadow-[0_0_0_5px_rgb(18_6_19/0.35),0_0_0_6.5px_var(--color-champagne-300),0_0_18px_6px_rgb(254_218_182/0.45)] transition-transform [@media(hover:hover)]:group-hover:scale-105 sm:h-20 sm:w-20">
                <Play className="ml-1 h-6 w-6 fill-current sm:h-8 sm:w-8" aria-hidden="true" />
              </span>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

/** The invitation to the channel: join live, subscribe, and what you will find there. */
function Invitation({ empty }: { empty: boolean }) {
  return (
    <div className="flex h-full flex-col p-7 sm:p-10 lg:p-12">
      <p className="eyebrow">Watch</p>
      <h2 id="watch-title" className="mt-5 font-heading text-step-4 font-medium leading-[0.95] text-fg-strong">
        Services and teachings online
      </h2>
      <p className="mb-10 mt-5 max-w-md text-fg">Can't be with us in person? Watch on our YouTube channel, wherever you are.</p>
      <div className="border-t border-line pt-6 lg:mt-auto">
        <h3 className="text-xl text-fg-strong sm:text-2xl">{empty ? 'Join us live on YouTube' : 'Our YouTube channel'}</h3>
        <p className="mt-2 max-w-md text-fg-muted">
          {empty
            ? 'Subscribe to the channel to be there when we go live, and to watch our services and teachings any time.'
            : 'Services, teachings and live streams.'}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={SUBSCRIBE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-accent">
            <Youtube className="h-4 w-4" aria-hidden="true" />
            Subscribe on YouTube
          </a>
          <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            <Facebook className="h-4 w-4" aria-hidden="true" />
            Facebook
          </a>
        </div>
      </div>
    </div>
  );
}

/** What is on the channel: the two weekly gatherings and the special ones */
function OnTheChannel() {
  return (
    <div className="mt-10">
      <p className="text-sm font-bold uppercase tracking-[0.16em] text-accent">On the channel</p>
      <ul className="mt-4 grid gap-px overflow-hidden rounded-card border border-line bg-[var(--line)] sm:grid-cols-3">
        {[...SITE.meetings.map((m) => ({ name: m.name, when: `${m.day}s` })), { name: 'Special gatherings', when: 'Through the year' }].map((x) => (
          <li key={x.name} className="bg-surface-1">
            <a
              href={SITE.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full items-center gap-4 p-5 transition-colors sm:p-6 [@media(hover:hover)]:hover:bg-ivory-100"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-plum-3 text-ivory-50 transition-transform [@media(hover:hover)]:group-hover:scale-105">
                <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-heading text-lg font-medium leading-tight text-fg-strong">{x.name}</span>
                <span className="mt-0.5 block text-sm text-fg-muted">
                  {x.when} · on YouTube<span className="sr-only"> (opens in a new tab)</span>
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SermonCard({ sermon, onOpen }: { sermon: Sermon; onOpen: (s: Sermon) => void }) {
  const thumb = sermonThumbnail(sermon);
  const Icon = sermon.type === 'audio' ? Headphones : sermon.type === 'text' ? BookOpen : Play;
  const action = sermon.type === 'audio' ? 'Listen' : sermon.type === 'text' ? 'Read' : 'Watch';
  const isLink = sermon.type === 'text' && sermon.source;
  const body = (
    <>
      <div className="relative aspect-video overflow-hidden bg-ink-800">
        {thumb && <img src={thumb} alt="" width={480} height={360} loading="lazy" decoding="async" className="h-full w-full object-cover" />}
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-ink-950/85 px-3 py-1 text-xs font-bold text-fg-strong">
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          {action}
        </span>
      </div>
      <div className="p-5">
        <p className="text-sm text-fg-muted">
          {formatDate(sermon.date)}
          {sermon.series && <> · {sermon.series}</>}
        </p>
        <h3 className="mt-1 text-lg text-fg-strong leading-snug">{sermon.title}</h3>
        {(sermon.speaker || sermon.scripture) && (
          <p className="mt-1 text-sm text-fg-muted">{[sermon.speaker, sermon.scripture].filter(Boolean).join(' · ')}</p>
        )}
      </div>
    </>
  );
  const cls = 'surface-1 block h-full w-full overflow-hidden text-left transition-colors [@media(hover:hover)]:hover:border-line-strong';
  return isLink ? (
    <a href={sermon.source} target="_blank" rel="noopener noreferrer" className={cls}>
      {body}
    </a>
  ) : (
    <button type="button" onClick={() => onOpen(sermon)} className={cls}>
      {body}
    </button>
  );
}

function SermonLibrary({ sermons }: { sermons: Sermon[] }) {
  const [query, setQuery] = useState('');
  const [series, setSeries] = useState('');
  const [open, setOpen] = useState<Sermon | null>(null);
  const allSeries = useMemo(() => [...new Set(sermons.map((s) => s.series).filter(Boolean) as string[])].sort(), [sermons]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sermons.filter(
      (s) =>
        (!series || s.series === series) &&
        (!q || [s.title, s.speaker, s.series, s.scripture, s.description].some((f) => f?.toLowerCase().includes(q))),
    );
  }, [sermons, query, series]);

  return (
    <div className="mt-12">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <label className="block flex-1">
          <span className="mb-1.5 block text-sm font-bold text-fg">Search teachings</span>
          <span className="relative block">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Title, speaker or scripture"
              className="h-12 w-full rounded-full border border-line-strong bg-surface-1 pl-11 pr-4 text-fg-strong placeholder:text-fg-muted"
            />
          </span>
        </label>
        {allSeries.length > 0 && (
          <label className="block sm:w-64">
            <span className="mb-1.5 block text-sm font-bold text-fg">Series</span>
            <select
              value={series}
              onChange={(e) => setSeries(e.target.value)}
              className="h-12 w-full rounded-full border border-line-strong bg-surface-1 px-4 text-fg-strong"
            >
              <option value="">All series</option>
              {allSeries.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      <p role="status" className="mt-4 text-sm text-fg-muted">
        {shown.length === sermons.length ? `${sermons.length} teachings` : `${shown.length} of ${sermons.length} teachings`}
      </p>

      {shown.length ? (
        <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((s) => (
            <li key={s.id}>
              <SermonCard sermon={s} onOpen={setOpen} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 text-fg-muted">No teachings match your search.</p>
      )}

      <Modal open={!!open} onClose={() => setOpen(null)} labelledBy="sermon-player-title">
        {open && (
          <div className="space-y-4">
            <h3 id="sermon-player-title" className="pr-14 text-xl text-fg-strong sm:text-2xl">
              {open.title}
            </h3>
            {open.type === 'video' && open.youtubeId && (
              <div className="relative aspect-video overflow-hidden rounded-panel bg-ink-950">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${open.youtubeId}?autoplay=1`}
                  title={open.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
            )}
            {open.type === 'audio' && open.audioUrl && <audio controls autoPlay src={open.audioUrl} className="w-full" />}
            <p className="text-sm text-fg-muted">
              {formatDate(open.date)}
              {open.speaker && <> · {open.speaker}</>}
              {open.scripture && <> · {open.scripture}</>}
            </p>
            {open.description && <p className="text-fg-muted leading-relaxed">{open.description}</p>}
            {open.source && (
              <a href={open.source} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                Open original
              </a>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}

export function Watch() {
  const empty = SERMONS.length === 0;
  return (
    <section id="watch" aria-labelledby="watch-title" className="theme-paper section-y scroll-mt-16">
      <div className="container-x">
        {/* A screen, not a template: the invitation on ink beside the video, the channel's gatherings below */}
        <Reveal>
          <div className="theme-dark grid overflow-hidden rounded-card ring-1 ring-inset ring-champagne-300/15 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="order-2 lg:order-1">
              <Invitation empty={empty} />
            </div>
            <div className="order-1 lg:order-2">
              <LatestUploads />
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <OnTheChannel />
        </Reveal>
        {!empty && <SermonLibrary sermons={SERMONS} />}
      </div>
    </section>
  );
}
