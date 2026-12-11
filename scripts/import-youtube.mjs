#!/usr/bin/env node
/**
 * The video library for the Watch section: every video the old site featured, plus the channel's videos, shorts and
 * live streams, with the titles, dates, descriptions and lengths YouTube itself gives. Nothing is guessed (no
 * preachers, series or scripture). A video that is gone, private, unlisted or not yet streamed is dropped. Run it by
 * hand; it never runs during the build, and visitors' browsers never call YouTube until they press play.
 *
 *   npm run import:youtube                 the old site's videos, the public feed, and (with yt-dlp) the whole channel
 *   npm run import:youtube -- --dry-run    show what would change, write nothing
 *   npm run import:youtube -- --no-ytdlp   the public feed only (the newest 15 uploads)
 *   npm run import:youtube -- --details f  reuse details yt-dlp wrote to a file before (one JSON line per video)
 *
 * No API key is needed. The whole channel is listed with yt-dlp (https://github.com/yt-dlp/yt-dlp; install it with
 * `pip install yt-dlp`, or point the YTDLP environment variable at it). It only reads ids, titles, dates, lengths and
 * descriptions: nothing is downloaded. Without yt-dlp the script keeps what the public feed gives.
 *
 * Optional, off by default: a YouTube Data API v3 key in the YOUTUBE_API_KEY environment variable also reads the
 * upload history through the API. Never commit a key or put it in a file in this project.
 *
 * It rewrites only the block between the IMPORTED markers in src/data/sermons.ts. Videos found before stay in the
 * library as long as YouTube still has them, so the history grows with each run.
 */
import fs from 'node:fs';
import os from 'node:os';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_FILE, clip, decodeEntities, parseArgs } from './_sermons-file.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SERMONS_FILE = path.join(ROOT, 'src', 'data', 'sermons.ts');
const ARCHIVE_FILE = path.join(ROOT, 'src', 'data', 'archive.ts');
/** Each video's picture is kept on the site itself, so visitors' browsers never call YouTube until they press play */
const THUMBS_DIR = path.join(ROOT, 'public', 'images', 'videos');
const BEGIN = '// BEGIN IMPORTED VIDEOS';
const END = '// END IMPORTED VIDEOS';

const args = parseArgs(process.argv.slice(2));
const channel = args.channel || fs.readFileSync(SITE_FILE, 'utf8').match(/youtubeChannelId:\s*'(UC[\w-]{22})'/)?.[1];
if (!channel) {
  console.error('No channel id. Pass --channel UC... or set youtubeChannelId in src/data/site.ts.');
  process.exit(1);
}
const KEY = process.env.YOUTUBE_API_KEY || '';
const HEADERS = { 'accept-language': 'en', 'user-agent': 'Mozilla/5.0 (site video importer)' };

/** The site writes no em or en dashes: YouTube's own text keeps its words, with a plain hyphen for those. */
const plain = (s = '') => decodeEntities(s).replace(/\s*[–—]\s*/g, ' - ').replace(/\s+/g, ' ').trim();
const isoDuration = (d = '') => {
  const m = d.match(/P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  return m ? (+m[1] || 0) * 86400 + (+m[2] || 0) * 3600 + (+m[3] || 0) * 60 + (+m[4] || 0) : undefined;
};

// 1. What the library already holds (so earlier finds are kept, and re-checked)
const source = fs.readFileSync(SERMONS_FILE, 'utf8');
const block = source.slice(source.indexOf(BEGIN), source.indexOf(END));
const existing = new Map();
const json = block.match(/= (\[[\s\S]*\]);/)?.[1];
if (json) for (const v of JSON.parse(json)) existing.set(v.youtubeId, v);

// 2. Every video the old site featured (src/data/archive.ts)
const oldIds = [...fs.readFileSync(ARCHIVE_FILE, 'utf8').matchAll(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|live\/|embed\/|shorts\/))([\w-]{11})/g)].map((m) => m[1]);
const found = new Map();
for (const id of new Set(oldIds)) found.set(id, { youtubeId: id, origin: 'old-site' });

// 3. The channel's latest uploads (public feed)
const feed = await (await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${channel}`, { headers: HEADERS })).text();
const tag = (e, name) => e.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`))?.[1]?.trim() ?? '';
let fromFeed = 0;
for (const [, e] of feed.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
  const id = tag(e, 'yt:videoId');
  if (!id) continue;
  fromFeed++;
  found.set(id, { ...found.get(id), youtubeId: id, origin: found.get(id)?.origin || 'channel', title: tag(e, 'title'), date: existing.get(id)?.date || tag(e, 'published').slice(0, 10), description: tag(e, 'media:description') });
}

// 4. yt-dlp, no key: every public video, short and live stream on the channel (flat: ids and titles only)
const YTDLP = process.env.YTDLP || 'yt-dlp';
const ytdlp = (a) => spawnSync(YTDLP, ['--ignore-errors', '--no-warnings', ...a], { encoding: 'utf8', maxBuffer: 256 << 20 });
let fromYtdlp = 0;
let listed = null;
let partial = false;
if (!args['no-ytdlp']) {
  const probe = spawnSync(YTDLP, ['--version'], { encoding: 'utf8' });
  if (probe.status !== 0) console.log(`yt-dlp not found (${YTDLP}): keeping what the public feed gives. Install it with: pip install yt-dlp`);
  else {
    listed = new Set();
    for (const tab of ['videos', 'shorts', 'streams']) {
      const r = ytdlp(['--flat-playlist', '-O', '%(.{id,title})j', `https://www.youtube.com/channel/${channel}/${tab}`]);
      // A tab that failed outright: the listing is incomplete, so nothing is dropped for being missing from it
      if (r.status !== 0 && !r.stdout.trim()) partial = true;
      for (const line of r.stdout.split('\n').filter(Boolean)) {
        const { id, title } = JSON.parse(line);
        if (!id || listed.has(id)) continue;
        listed.add(id);
        found.set(id, { ...found.get(id), youtubeId: id, origin: found.get(id)?.origin || 'channel', title: found.get(id)?.title || title });
      }
    }
    fromYtdlp = listed.size;
    if (!fromYtdlp) {
      console.log('yt-dlp listed nothing: keeping what the public feed gives.');
      listed = null;
    }
  }
}

// 5. Optional, off by default: with an API key, the whole upload history, with lengths
let fromApi = 0;
if (KEY) {
  const api = async (p) => {
    const r = await fetch(`https://www.googleapis.com/youtube/v3/${p}&key=${encodeURIComponent(KEY)}`);
    if (!r.ok) throw new Error(`YouTube Data API ${r.status}: ${(await r.text()).slice(0, 200)}`);
    return r.json();
  };
  const uploads = (await api(`channels?part=contentDetails&id=${channel}`)).items?.[0]?.contentDetails?.relatedPlaylists?.uploads;
  let page = '';
  do {
    const r = await api(`playlistItems?part=snippet,status&maxResults=50&playlistId=${uploads}${page ? `&pageToken=${page}` : ''}`);
    for (const it of r.items || []) {
      if (it.status?.privacyStatus && it.status.privacyStatus !== 'public') continue;
      const id = it.snippet?.resourceId?.videoId;
      if (!id) continue;
      fromApi++;
      found.set(id, { ...found.get(id), youtubeId: id, origin: found.get(id)?.origin || 'channel', title: it.snippet.title, date: (it.snippet.publishedAt || '').slice(0, 10), description: it.snippet.description });
    }
    page = r.nextPageToken || '';
  } while (page);
  const ids = [...found.keys()];
  for (let i = 0; i < ids.length; i += 50) {
    const r = await api(`videos?part=contentDetails,snippet&id=${ids.slice(i, i + 50).join(',')}`);
    for (const v of r.items || []) Object.assign(found.get(v.id), { durationSeconds: isoDuration(v.contentDetails?.duration), date: found.get(v.id).date || v.snippet?.publishedAt?.slice(0, 10) });
  }
}
const gone = [];
for (const [id, v] of existing) {
  if (found.has(id)) Object.assign(found.get(id), { ...v, ...found.get(id) });
  else if (listed && !partial && v.origin !== 'old-site') gone.push(`${id} (no longer listed on the channel: removed, private or unlisted) ${v.title}`);
  else found.set(id, { ...v });
}

// 6. Details YouTube gives for each video not seen before (its date, length, description, whether it is public and
//    has been streamed), read with yt-dlp without downloading anything
const details = new Map();
if (args.details && fs.existsSync(args.details))
  for (const line of fs.readFileSync(args.details, 'utf8').split('\n').filter(Boolean)) {
    const d = JSON.parse(line);
    details.set(d.id, d);
  }
if (listed) {
  const need = [...found.values()].filter((v) => !existing.has(v.youtubeId) && !details.has(v.youtubeId)).map((v) => `https://www.youtube.com/watch?v=${v.youtubeId}`);
  if (need.length) {
    console.log(`Reading the details of ${need.length} videos with yt-dlp (no downloads)...`);
    const list = path.join(os.tmpdir(), `yt-ids-${process.pid}.txt`);
    fs.writeFileSync(list, need.join('\n'));
    const r = ytdlp(['--skip-download', '--sleep-requests', '0.5', '-O', '%(.{id,title,upload_date,release_timestamp,timestamp,duration,availability,live_status,channel_id,description})j', '-a', list]);
    fs.rmSync(list, { force: true });
    for (const line of r.stdout.split('\n').filter(Boolean)) {
      const d = JSON.parse(line);
      details.set(d.id, d);
    }
  }
}
/** A date in West Africa Time (UTC+1), from a stream's start or the upload time */
const watDate = (d) => {
  const ts = d.release_timestamp || d.timestamp;
  if (ts) return new Date((ts + 3600) * 1000).toISOString().slice(0, 10);
  return d.upload_date ? `${d.upload_date.slice(0, 4)}-${d.upload_date.slice(4, 6)}-${d.upload_date.slice(6, 8)}` : '';
};

// 7. Check every video is still there and public (oEmbed answers only for public, embeddable videos); fill in what
//    the feed does not give (an older video's date, its length) from the video's own page
// Videos the ministry chose to hide (HIDDEN_VIDEOS in sermons.ts) are left out here, so their words never reach the site
const hiddenList = fs.readFileSync(SERMONS_FILE, 'utf8').match(/const HIDDEN_VIDEOS: string\[\] = \[([^\]]*)\]/)?.[1] ?? '';
const hidden = new Set([...hiddenList.matchAll(/'([\w-]{11})'/g)].map((m) => m[1]));
const library = [];
const dropped = [...gone];
for (const v of found.values()) {
  if (hidden.has(v.youtubeId)) continue;
  const d = details.get(v.youtubeId);
  if (d || (listed && !existing.has(v.youtubeId))) {
    if (!d) {
      dropped.push(`${v.youtubeId} (YouTube gave no details: deleted, private or region-locked) ${v.title || ''}`.trim());
      continue;
    }
    if (d.availability && d.availability !== 'public') {
      dropped.push(`${v.youtubeId} (${d.availability}) ${d.title}`);
      continue;
    }
    if (d.live_status === 'is_upcoming' || d.live_status === 'is_live') {
      dropped.push(`${v.youtubeId} (${d.live_status === 'is_live' ? 'live now: it comes in on the next run' : 'not streamed yet'}) ${d.title}`);
      continue;
    }
    if (d.channel_id && d.channel_id !== channel) {
      dropped.push(`${v.youtubeId} (not on the ministry's channel) ${d.title}`);
      continue;
    }
    v.title = d.title || v.title;
    v.date = watDate(d) || v.date;
    if (d.duration) v.durationSeconds = Math.round(d.duration);
    v.description = d.description ?? v.description ?? '';
  }
  const oe = await fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${v.youtubeId}`)}`, { headers: HEADERS });
  if (!oe.ok) {
    dropped.push(`${v.youtubeId} (${oe.status}) ${v.title || ''}`.trim());
    continue;
  }
  const o = await oe.json();
  if (o.author_url && !/NewWineSchooloftheSpirit|UCv6NRsMslWfI-1jhFy5NF-g/i.test(o.author_url) && o.author_name !== 'New Wine School of the Spirit') {
    dropped.push(`${v.youtubeId} (not on the ministry's channel: ${o.author_name})`);
    continue;
  }
  v.title = v.title || o.title;
  if (!v.date || v.durationSeconds === undefined || v.description === undefined) {
    const page = await (await fetch(`https://www.youtube.com/watch?v=${v.youtubeId}`, { headers: HEADERS })).text();
    const pick = (re) => page.match(re)?.[1];
    v.date = v.date || (pick(/"publishDate":"(\d{4}-\d{2}-\d{2})/) ?? pick(/itemprop="datePublished" content="(\d{4}-\d{2}-\d{2})/) ?? pick(/"uploadDate":"(\d{4}-\d{2}-\d{2})/) ?? '');
    const len = pick(/"lengthSeconds":"(\d+)"/);
    if (v.durationSeconds === undefined && len) v.durationSeconds = Number(len);
    if (v.description === undefined) {
      const d = pick(/"shortDescription":"((?:[^"\\]|\\.)*)"/);
      v.description = d ? JSON.parse(`"${d}"`) : '';
    }
  }
  if (!v.date) {
    dropped.push(`${v.youtubeId} (no date from YouTube) ${v.title}`);
    continue;
  }
  library.push({
    id: `yt-${v.youtubeId}`,
    title: plain(v.title),
    date: v.date,
    type: 'video',
    youtubeId: v.youtubeId,
    ...(v.durationSeconds ? { durationSeconds: v.durationSeconds } : {}),
    ...(v.description ? { description: clip(plain(v.description), 280) } : {}),
    origin: v.origin,
    source: `https://www.youtube.com/watch?v=${v.youtubeId}`,
  });
}
library.sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));

// 8. The pictures: YouTube's own 320 px thumbnail for every video, and a large one for the newest full-length videos
//    (the one shown large at the top of Watch, and the next two, ready for the next run). Saved as YouTube gives
//    them (they carry no camera data); pictures of videos no longer in the library are removed.
// A dropped connection is tried again (three tries, a moment apart), so one bad moment on a slow line does not stop the run
const getImage = async (id, names) => {
  for (const name of names) {
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const r = await fetch(`https://i.ytimg.com/vi/${id}/${name}.jpg`, { headers: HEADERS });
        if (r.ok) return Buffer.from(await r.arrayBuffer());
        break;
      } catch (err) {
        if (attempt === 3) throw err;
        await new Promise((done) => setTimeout(done, 2000 * attempt));
      }
    }
  }
  return null;
};
const save = async (file, id, names) => {
  const out = path.join(THUMBS_DIR, file);
  if (fs.existsSync(out)) return true;
  if (args['dry-run']) return true;
  const img = await getImage(id, names);
  if (img) fs.writeFileSync(out, img);
  return !!img;
};
fs.mkdirSync(THUMBS_DIR, { recursive: true });
const featured = new Set(library.filter((v) => !(v.durationSeconds !== undefined && v.durationSeconds < 240)).slice(0, 3).map((v) => v.youtubeId));
for (const v of library) {
  if (await save(`${v.youtubeId}.jpg`, v.youtubeId, ['mqdefault'])) v.thumbnail = `/images/videos/${v.youtubeId}.jpg`;
  if (featured.has(v.youtubeId) && (await save(`${v.youtubeId}-large.jpg`, v.youtubeId, ['maxresdefault', 'hqdefault']))) v.poster = `/images/videos/${v.youtubeId}-large.jpg`;
}
const keep = new Set(library.flatMap((v) => [v.thumbnail, v.poster].filter(Boolean).map((p) => path.basename(p))));
if (!args['dry-run']) for (const f of fs.readdirSync(THUMBS_DIR)) if (!keep.has(f)) fs.rmSync(path.join(THUMBS_DIR, f));

const restored = library.filter((v) => v.origin === 'old-site').length;
const fresh = library.filter((v) => !existing.has(v.youtubeId)).length;
console.log(`Old site: ${new Set(oldIds).size} videos, ${restored} still public${dropped.length ? '' : ', none dropped'}.`);
console.log(`Channel: ${fromFeed} from the public feed${listed ? `, ${fromYtdlp} listed by yt-dlp (videos, shorts and streams)` : ''}${KEY ? `, ${fromApi} from the API` : ''}.`);
console.log(`Library: ${library.length} videos, ${fresh} new since the last run.`);
if (dropped.length) console.log(`Dropped (gone, private or not the ministry's): ${dropped.length}\n  ${dropped.join('\n  ')}`);
for (const v of library) console.log(`  ${v.date}  ${v.durationSeconds ? `${Math.round(v.durationSeconds / 60)} min`.padStart(7) : '   ?   '}  ${v.origin === 'old-site' ? 'old site' : 'channel '}  ${v.title}`);

if (args['dry-run']) {
  console.log('Dry run: nothing written.');
} else {
  const out = `${BEGIN}: written by \`npm run import:youtube\` (scripts/import-youtube.mjs). Do not edit by hand: to hide a
// video, add its id to HIDDEN_VIDEOS below; to add one, put it in MANUAL_SERMONS.
const IMPORTED_VIDEOS: Sermon[] = ${JSON.stringify(library, null, 2)};
`;
  const next = source.slice(0, source.indexOf(BEGIN)) + out + source.slice(source.indexOf(END));
  fs.writeFileSync(SERMONS_FILE, next);
  console.log(`Wrote ${path.relative(ROOT, SERMONS_FILE)}.`);
}
