import { useMemo, useState } from 'react';
import { BookOpen, Facebook, Headphones, Play, Search, Youtube } from 'lucide-react';
import { SITE } from '../../data/site';
import { track } from '../../lib/analytics';
import { SERMONS, VIDEO_KINDS, sermonThumbnail, videoKind, videoLength, type Sermon, type VideoKind } from '../../data/sermons';
import { band } from '../../data/photos';
import { Modal } from '../ui/Modal';
import { LogoMark } from '../ui/Logo';
import { Photo } from '../ui/Photo';
import { Reveal } from '../ui/Reveal';
import { ListenCard } from '../ui/ListenLive';

const SUBSCRIBE_URL = `${SITE.social.youtube}?sub_confirmation=1`;
/** A channel's uploads playlist id is its channel id with "UC" swapped for "UU". */
const UPLOADS_PLAYLIST = SITE.social.youtubeChannelId ? `UU${SITE.social.youtubeChannelId.slice(2)}` : '';

const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

/** Keeps " - 7th December 2026" in a title together, so a line never starts with the hyphen */
const keepDate = (title: string) => title.replace(/ - /g, '\u00a0- ');

const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
/** The day a gathering took place, as YouTube's own title gives it ("... - 7th December 2026"); none if it does not */
function titleDay(title: string): { day: number; month: string } | null {
  const m = title.match(/(\d{1,2})(?:st|nd|rd|th)?\s+(january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{4}/i);
  if (!m) return null;
  const month = MONTHS.indexOf(m[2].toLowerCase());
  return { day: +m[1], month: new Date(Date.UTC(2000, month, 1)).toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' }) };
}

/** Click-to-load player for the channel's latest uploads: nothing loads from YouTube until it is pressed. */
function LatestUploads() {
  const [loaded, setLoaded] = useState(false);
  if (!UPLOADS_PLAYLIST) return null;
  return (
    <div className="relative h-full overflow-hidden">
      <div className="relative aspect-square h-full bg-ink-950 sm:aspect-video lg:aspect-auto lg:min-h-[26rem]">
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
              blur={false}
              photo={band}
              focal={[30, 0]}
              sizes="(min-width: 1024px) 56vw, 100vw"
              decorative
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 [@media(hover:hover)]:group-hover:scale-[1.03]"
            />
            {/* The words and the play mark sit on the dark curtain above the band, on a soft shade; the players stay clear */}
            <span className="absolute inset-x-0 top-0 flex items-center gap-4 p-7 sm:gap-6 sm:p-8 lg:p-10">
              <span className="sr-only">Play our latest videos</span>
              <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-champagne-400 text-ink-900 shadow-[0_0_0_5px_rgb(18_6_19/0.35),0_0_0_6.5px_var(--color-champagne-300),0_0_18px_6px_rgb(254_218_182/0.45)] transition-transform [@media(hover:hover)]:group-hover:scale-105 sm:h-20 sm:w-20">
                <Play className="ml-1 h-6 w-6 fill-current sm:h-8 sm:w-8" aria-hidden="true" />
              </span>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

/**
 * The newest full-length video (not a short clip), large, at the top of the section: its own thumbnail, title and date, and
 * nothing loads from YouTube until it is pressed. Used once src/data/sermons.ts has a video; until then the channel's
 * latest uploads take this place (LatestUploads).
 */
function LatestTeaching({ sermon }: { sermon: Sermon }) {
  const [loaded, setLoaded] = useState(false);
  const thumb = sermon.poster ?? sermonThumbnail(sermon);
  const length = videoLength(sermon);
  return (
    <div className="theme-dark flex h-full flex-col bg-ink-950">
      <div className="relative aspect-video">
        {loaded ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${sermon.youtubeId}?autoplay=1`}
            title={sermon.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              track('video_play', { video: sermon.id });
              setLoaded(true);
            }}
            aria-describedby="watch-latest-caption"
            className="group absolute inset-0 block overflow-hidden"
          >
            {thumb && (
              <img src={thumb} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 [@media(hover:hover)]:group-hover:scale-[1.03]" />
            )}
            <span className="absolute bottom-4 left-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-champagne-400 text-ink-900 shadow-[0_8px_24px_-8px_rgb(0_0_0/0.6)] transition-transform [@media(hover:hover)]:group-hover:scale-105 sm:bottom-6 sm:left-6 sm:h-16 sm:w-16">
              <Play className="ml-1 h-6 w-6 fill-current" aria-hidden="true" />
              <span className="sr-only">Play: {sermon.title}</span>
            </span>
          </button>
        )}
      </div>
      {/* The caption under the picture, never over the flyer's own lettering */}
      <div id="watch-latest-caption" className="flex flex-1 flex-col justify-center gap-1.5 border-t border-champagne-300/20 px-5 py-5 sm:px-8 sm:py-6">
        <p className="text-sm text-fg-muted">
          <span className="block font-bold uppercase tracking-[0.16em] text-accent sm:inline">Latest</span>
          <span aria-hidden="true" className="hidden sm:inline"> · </span>
          <span className="whitespace-nowrap">Uploaded {formatDate(sermon.date)}</span>
          {length && (
            <>
              <span className="whitespace-nowrap">
                <span aria-hidden="true"> · </span>
                {length}
              </span>
            </>
          )}
        </p>
        <p className="font-heading text-xl font-medium leading-tight text-fg-strong [text-wrap:pretty] sm:text-2xl">{keepDate(sermon.title)}</p>
      </div>
    </div>
  );
}

/** The invitation to the channel: join live, subscribe, and what you will find there. */
function Invitation({ empty }: { empty: boolean }) {
  return (
    <div className="flex h-full flex-col p-7 sm:p-10 lg:justify-center lg:p-12">
      <p className="eyebrow">Watch online</p>
      <h2 id="watch-title" className="mt-5 font-heading text-step-4 font-medium leading-[0.95] text-fg-strong">
        {empty ? (
          <>
            Join us <em>live</em> on YouTube
          </>
        ) : (
          <>
            Our <em>YouTube</em> channel
          </>
        )}
      </h2>
      <p className="mt-5 max-w-md text-fg">
        {empty
          ? "Can't be with us in person? Watch wherever you are, and subscribe to be there when we go live."
          : "Can't be with us in person? Services, teachings and live streams, wherever you are."}
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-10">
        <a href={SUBSCRIBE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          <Youtube className="h-4 w-4" aria-hidden="true" />
          Subscribe on YouTube
        </a>
        <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" className="link-quiet inline-flex min-h-11 items-center gap-2 text-sm">
          <Facebook className="h-4 w-4" aria-hidden="true" />
          Also on Facebook
        </a>
      </div>
    </div>
  );
}

/** What is on the channel: the two weekly gatherings and the special ones */
function OnTheChannel() {
  return (
    <div className="mt-10">
      <p className="eyebrow">On the channel</p>
      <ol className="mt-4 grid border-t border-line-strong lg:grid-cols-3">
        {[...SITE.meetings.map((m) => ({ name: m.name, when: `${m.day}s` })), { name: 'Special gatherings', when: 'Through the year' }].map((x, i) => (
          <li key={x.name} className="border-b border-line-strong lg:border-b-0 lg:[&+li]:border-l">
            <a
              href={SITE.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full items-center gap-5 py-5 transition-colors lg:px-6 lg:py-6 [@media(hover:hover)]:hover:bg-ivory-50"
            >
              <span aria-hidden="true" className="numeral w-10 shrink-0 text-4xl text-plum-3">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span>
                <span className="block font-heading text-lg font-medium leading-tight text-fg-strong">{x.name}</span>
                <span className="mt-0.5 block text-sm text-fg-muted">
                  {x.when}<span className="sr-only"> on YouTube (opens in a new tab)</span>
                </span>
              </span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}

function SermonCard({ sermon, onOpen }: { sermon: Sermon; onOpen: (s: Sermon) => void }) {
  const thumb = sermonThumbnail(sermon);
  const Icon = sermon.type === 'audio' ? Headphones : sermon.type === 'text' ? BookOpen : Play;
  const action = sermon.type === 'audio' ? 'Listen' : sermon.type === 'text' ? 'Read' : 'Watch';
  const isLink = sermon.type === 'text' && sermon.source;
  const isVideo = sermon.type === 'video' && !!sermon.youtubeId;
  const kind = isVideo ? videoKind(sermon) : null;
  const length = videoLength(sermon);
  // The weekly gatherings all share one flyer on YouTube: instead of the same picture again and again, the meeting and
  // the day, both as YouTube's own title gives them
  const meeting = isVideo ? SITE.meetings.find((m) => sermon.title.toLowerCase().includes(m.name.toLowerCase().split(' (')[0])) : undefined;
  const day = meeting ? titleDay(sermon.title) : null;
  const body = (
    <>
      <div className="relative aspect-video overflow-hidden bg-ink-800">
        {day ? (
          <span aria-hidden="true" className="theme-dark absolute inset-0 flex flex-col justify-between bg-ink-900 p-5 [background-image:radial-gradient(80%_90%_at_100%_0%,rgb(96_26_92/0.45),transparent_70%)]">
            <span className="flex items-start justify-between gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-accent">{meeting?.name}</span>
              <span className="shrink-0 opacity-30">
                <LogoMark size={36} />
              </span>
            </span>
            <span className="display flex items-baseline gap-2 border-t border-champagne-300/40 pt-3">
              <span className="numeral text-6xl leading-none text-fg-strong">{day.day}</span>
              <em className="text-3xl text-champagne-300">{day.month}</em>
            </span>
          </span>
        ) : (
          thumb && <img src={thumb} alt="" width={320} height={180} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        )}
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-ink-950/85 px-3 py-1 text-xs font-bold text-ivory-50">
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          {action}
          {length && (
            <span className="whitespace-nowrap font-normal tabular-nums">
              <span aria-hidden="true"> · </span>
              <span className="sr-only">, </span>
              {length}
            </span>
          )}
        </span>
      </div>
      <div className="p-5">
        <p className="text-sm text-fg-muted">
          {kind && <>{VIDEO_KINDS.find((k) => k.id === kind)?.label} · </>}
          {isVideo ? 'Uploaded ' : ''}
          {formatDate(sermon.date)}
          {sermon.series && <> · {sermon.series}</>}
        </p>
        <h3 className="video-title mt-1 line-clamp-3 text-lg leading-snug text-fg-strong">{keepDate(sermon.title)}</h3>
        {(sermon.speaker || sermon.scripture) && (
          <p className="mt-1 text-sm text-fg-muted">{[sermon.speaker, sermon.scripture].filter(Boolean).join(' · ')}</p>
        )}
      </div>
    </>
  );
  const cls = 'surface-1 flex h-full w-full flex-col overflow-hidden text-left transition-colors [@media(hover:hover)]:hover:border-line-strong';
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

const PAGE = 12;

function SermonLibrary({ sermons }: { sermons: Sermon[] }) {
  const [query, setQuery] = useState('');
  const [series, setSeries] = useState('');
  const [kind, setKind] = useState<VideoKind | ''>('');
  const [year, setYear] = useState('');
  const [limit, setLimit] = useState(PAGE);
  const [open, setOpen] = useState<Sermon | null>(null);
  const allSeries = useMemo(() => [...new Set(sermons.map((s) => s.series).filter(Boolean) as string[])].sort(), [sermons]);
  /** The years there are videos from, newest first */
  const years = useMemo(() => [...new Set(sermons.map((s) => s.date.slice(0, 4)))].sort().reverse(), [sermons]);
  /** The kinds of video there are, from YouTube's own titles and lengths (videoKind), with their counts */
  const kinds = useMemo(
    () =>
      VIDEO_KINDS.map((k) => ({ ...k, count: sermons.filter((s) => s.type === 'video' && s.youtubeId && videoKind(s) === k.id).length })).filter(
        (k) => k.count > 0,
      ),
    [sermons],
  );

  const matching = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sermons.filter(
      (s) =>
        (!series || s.series === series) &&
        (!year || s.date.startsWith(year)) &&
        (!kind || (s.type === 'video' && !!s.youtubeId && videoKind(s) === kind)) &&
        (!q || [s.title, s.speaker, s.series, s.scripture, s.description].some((f) => f?.toLowerCase().includes(q))),
    );
  }, [sermons, query, series, kind, year]);
  const shown = matching.slice(0, limit);

  return (
    <div className="mt-12">
      <div className="flex flex-wrap items-end gap-3 sm:flex-nowrap">
        <label className="block min-w-0 flex-1 basis-40">
          <span className="mb-1.5 block text-sm font-bold text-fg">Search videos</span>
          <span className="relative block">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setLimit(PAGE);
              }}
              placeholder="Search"
              className="h-12 w-full rounded-full border border-line-strong bg-surface-1 pl-11 pr-4 text-fg-strong placeholder:text-fg-muted"
            />
          </span>
        </label>
        {years.length > 1 && (
          <label className="block w-36 shrink-0 sm:w-44">
            <span className="mb-1.5 block text-sm font-bold text-fg">Year</span>
            <select
              value={year}
              onChange={(e) => {
                setYear(e.target.value);
                setLimit(PAGE);
              }}
              className="h-12 w-full rounded-full border border-line-strong bg-surface-1 px-4 text-fg-strong"
            >
              <option value="">All years</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </label>
        )}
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

      {kinds.length > 1 && (
        <div role="group" aria-label="Show videos of" className="chip-row -mx-1 mt-5 flex gap-2 overflow-x-auto px-1 pb-2 sm:flex-wrap sm:overflow-visible">
          {[{ id: '' as const, label: 'All', count: sermons.length }, ...kinds].map((k) => (
            <button
              key={k.id || 'all'}
              type="button"
              aria-pressed={kind === k.id}
              onClick={() => {
                setKind(k.id);
                setLimit(PAGE);
              }}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-line-strong px-4 text-sm font-bold text-fg transition-colors aria-pressed:border-ink-900 aria-pressed:bg-ink-900 aria-pressed:text-ivory-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum-3"
            >
              {k.label}
              <span className="font-normal tabular-nums opacity-80">{k.count}</span>
            </button>
          ))}
        </div>
      )}

      <p role="status" className="mt-4 text-sm text-fg-muted">
        {matching.length === sermons.length ? `${sermons.length} ${sermons.length === 1 ? 'video' : 'videos'}` : `${matching.length} of ${sermons.length} videos`}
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
        <p className="mt-6 text-fg-muted">No videos match your search.</p>
      )}
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        {matching.length > shown.length && (
          <button type="button" onClick={() => setLimit((n) => n + PAGE)} className="btn btn-secondary">
            Show {Math.min(PAGE, matching.length - shown.length)} more
          </button>
        )}
        <a href={`${SITE.social.youtube}/videos`} target="_blank" rel="noopener noreferrer" className="link-quiet inline-flex min-h-11 items-center gap-2 text-sm font-bold">
          <Youtube className="h-4 w-4" aria-hidden="true" />
          More on YouTube<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>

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
  const latest = SERMONS.find((s) => s.type === 'video' && s.youtubeId && videoKind(s) !== 'clips') ?? SERMONS.find((s) => s.type === 'video' && s.youtubeId);
  return (
    <section id="watch" aria-labelledby="watch-title" className="theme-paper section-y scroll-mt-16 !pt-[calc(var(--space-section)*0.4)]">
      <div className="container-x">
        {/* A screen, not a template: the invitation on ink beside the video, the channel's gatherings below */}
        <Reveal>
          <div className="theme-dark grid overflow-hidden rounded-card ring-1 ring-inset ring-champagne-300/15 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div>
              <Invitation empty={empty} />
            </div>
            <div>
              {latest ? <LatestTeaching sermon={latest} /> : <LatestUploads />}
            </div>
          </div>
        </Reveal>
        <Reveal className="mt-6">
          <ListenCard id="listen-watch-title" />
        </Reveal>
        <Reveal delay={0.08}>
          <OnTheChannel />
        </Reveal>
        {!empty && <SermonLibrary sermons={SERMONS} />}
      </div>
    </section>
  );
}
