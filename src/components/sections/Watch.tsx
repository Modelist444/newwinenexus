import { useMemo, useState } from 'react';
import { BookOpen, Facebook, Headphones, Play, Search, Youtube } from 'lucide-react';
import { SITE } from '../../data/site';
import { track } from '../../lib/analytics';
import { SERMONS, sermonThumbnail, type Sermon } from '../../data/sermons';
import { band } from '../../data/photos';
import { Modal } from '../ui/Modal';
import { Photo } from '../ui/Photo';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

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
    <div className="surface-3 overflow-hidden">
      <div className="relative aspect-video bg-ink-950">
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
              sizes="(min-width: 1024px) 60vw, 100vw"
              decorative
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 [@media(hover:hover)]:group-hover:scale-[1.03]"
            />
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-[rgb(9_7_10/0.55)] to-transparent" />
            <span className="absolute inset-0 flex flex-col justify-between p-5 sm:p-8">
              <span>
                <span className="block text-xs font-bold uppercase tracking-[0.16em] text-accent">YouTube</span>
                <span className="mt-2 block font-heading text-2xl font-medium leading-tight text-fg-strong sm:text-3xl">Play our latest videos</span>
                <span className="mt-1 block text-sm text-fg-muted">Plays here, from YouTube</span>
              </span>
              <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center self-end rounded-full bg-champagne-300 text-ink-900 shadow-[0_0_0_5px_rgb(18_6_19/0.35),0_0_0_6.5px_var(--color-champagne-300),0_0_18px_6px_rgb(254_218_182/0.45)] transition-transform [@media(hover:hover)]:group-hover:scale-105 sm:h-20 sm:w-20">
                <Play className="ml-1 h-6 w-6 fill-current sm:h-8 sm:w-8" aria-hidden="true" />
              </span>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

/** Channel links, and while the library is empty, what will appear here. */
function ChannelPanel({ empty }: { empty: boolean }) {
  return (
    <div className="flex h-full flex-col">
      {empty ? (
        <>
          <h3 className="text-3xl sm:text-4xl">
            Teachings are coming
          </h3>
          <p className="mt-3 text-fg-muted">
            We are preparing a library of teachings for this page. Until then, our services and teachings are on YouTube.
          </p>
          <p className="mt-7 inline-flex items-center gap-2 self-start rounded-full border border-line-strong px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-accent">
            Coming soon
          </p>
          <ul className="mt-4 border-t border-line">
            {[...SITE.meetings.map((m) => m.name), 'Special gatherings'].map((name) => (
              <li key={name} className="flex items-center gap-3 border-b border-line py-4 text-fg">
                <Play className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                {name}
              </li>
            ))}
          </ul>
        </>
      ) : (
        <>
          <h3 className="text-3xl sm:text-4xl">
            Our YouTube channel
          </h3>
          <p className="mt-3 text-fg-muted">Services, teachings and live streams.</p>
        </>
      )}
      <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-8">
        <a href={SUBSCRIBE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          <Youtube className="h-4 w-4" aria-hidden="true" />
          Subscribe
        </a>
        <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
          <Facebook className="h-4 w-4" aria-hidden="true" />
          Facebook
        </a>
      </div>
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
        <Reveal>
          <SectionHeading
            split
            id="watch-title"
            eyebrow="Watch"
            title={
              <>
                Services and teachings online
              </>
            }
          >
            <p>Can't be with us in person? Watch on our YouTube channel, wherever you are.</p>
          </SectionHeading>
        </Reveal>
        <div className="mt-14 grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <Reveal>
            <LatestUploads />
          </Reveal>
          <Reveal delay={0.08}>
            <ChannelPanel empty={empty} />
          </Reveal>
        </div>
        {!empty && <SermonLibrary sermons={SERMONS} />}
      </div>
    </section>
  );
}
