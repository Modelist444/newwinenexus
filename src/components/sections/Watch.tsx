import { useMemo, useState } from 'react';
import { BookOpen, Headphones, Play, Search, Youtube } from 'lucide-react';
import { SITE } from '../../data/site';
import { SERMONS, sermonThumbnail, type Sermon } from '../../data/sermons';
import { Modal } from '../ui/Modal';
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
    <div className="card overflow-hidden">
      <div className="relative aspect-video bg-night-900">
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
            onClick={() => setLoaded(true)}
            className="group absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[radial-gradient(ellipse_at_center,var(--color-plum-600),var(--color-night-900)_70%)] p-6 text-center"
          >
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-lilac-200 text-night-950 transition-transform [@media(hover:hover)]:group-hover:scale-105">
              <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
            </span>
            <span className="font-heading text-xl font-medium text-lilac-100 sm:text-2xl">Play our latest videos</span>
            <span className="text-sm text-mauve-300">Loads the YouTube player</span>
          </button>
        )}
      </div>
    </div>
  );
}

function ChannelCard({ empty }: { empty: boolean }) {
  return (
    <div className="card flex h-full flex-col p-6 sm:p-8">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-lilac-300/10 text-lilac-200">
        <Youtube className="h-6 w-6" aria-hidden="true" />
      </span>
      {empty ? (
        <>
          <h3 className="mt-5 font-heading text-2xl font-medium text-lilac-100">New teachings are coming</h3>
          <p className="mt-2 text-mauve-300 leading-relaxed">
            We are preparing a library of teachings for this page. Until then, our services and teachings are on YouTube.
          </p>
        </>
      ) : (
        <>
          <h3 className="mt-5 font-heading text-2xl font-medium text-lilac-100">Our YouTube channel</h3>
          <p className="mt-2 text-mauve-300 leading-relaxed">Services, teachings and live streams.</p>
        </>
      )}
      <div className="mt-auto flex flex-wrap gap-3 pt-6">
        <a href={SUBSCRIBE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Subscribe
        </a>
        <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
          <Youtube className="h-4 w-4" aria-hidden="true" />
          Visit channel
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
      <div className="relative aspect-video overflow-hidden bg-night-800">
        {thumb && <img src={thumb} alt="" width={480} height={360} loading="lazy" decoding="async" className="h-full w-full object-cover" />}
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-night-950/85 px-3 py-1 text-xs font-bold text-lilac-100">
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          {action}
        </span>
      </div>
      <div className="p-5">
        <p className="text-sm text-mauve-300">
          {formatDate(sermon.date)}
          {sermon.series && <> · {sermon.series}</>}
        </p>
        <h3 className="mt-1 font-heading text-lg font-medium text-lilac-100 leading-snug">{sermon.title}</h3>
        {(sermon.speaker || sermon.scripture) && (
          <p className="mt-1 text-sm text-mauve-300">{[sermon.speaker, sermon.scripture].filter(Boolean).join(' · ')}</p>
        )}
      </div>
    </>
  );
  const cls = 'card block h-full w-full overflow-hidden text-left transition-colors [@media(hover:hover)]:hover:border-lilac-300/30';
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
          <span className="mb-1.5 block text-sm font-bold text-lilac-200">Search teachings</span>
          <span className="relative block">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mauve-400" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Title, speaker or scripture"
              className="h-12 w-full rounded-full border border-lilac-300/20 bg-night-900/80 pl-11 pr-4 text-lilac-100 placeholder:text-mauve-400"
            />
          </span>
        </label>
        {allSeries.length > 0 && (
          <label className="block sm:w-64">
            <span className="mb-1.5 block text-sm font-bold text-lilac-200">Series</span>
            <select
              value={series}
              onChange={(e) => setSeries(e.target.value)}
              className="h-12 w-full rounded-full border border-lilac-300/20 bg-night-900/80 px-4 text-lilac-100"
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

      <p role="status" className="mt-4 text-sm text-mauve-300">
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
        <p className="mt-6 text-mauve-300">No teachings match your search.</p>
      )}

      <Modal open={!!open} onClose={() => setOpen(null)} labelledBy="sermon-player-title">
        {open && (
          <div className="space-y-4">
            <h3 id="sermon-player-title" className="pr-14 font-heading text-xl font-medium text-lilac-100 sm:text-2xl">
              {open.title}
            </h3>
            {open.type === 'video' && open.youtubeId && (
              <div className="relative aspect-video overflow-hidden rounded-panel bg-night-950">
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
            <p className="text-sm text-mauve-300">
              {formatDate(open.date)}
              {open.speaker && <> · {open.speaker}</>}
              {open.scripture && <> · {open.scripture}</>}
            </p>
            {open.description && <p className="text-mauve-300 leading-relaxed">{open.description}</p>}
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
    <section id="watch" aria-labelledby="watch-title" className="scroll-mt-20 bg-night-950/70 px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading id="watch-title" eyebrow="Watch" title="Services and teachings online">
            <p>Can't be with us in person? Watch on our YouTube channel.</p>
          </SectionHeading>
        </Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <LatestUploads />
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-2">
            <ChannelCard empty={empty} />
          </Reveal>
        </div>
        {!empty && <SermonLibrary sermons={SERMONS} />}
      </div>
    </section>
  );
}
