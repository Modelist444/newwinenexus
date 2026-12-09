#!/usr/bin/env node
/**
 * The video library for the Watch section: every video the old site featured, plus the channel's uploads, with
 * the titles, dates, descriptions and lengths YouTube itself gives. Nothing is guessed (no preachers, series or
 * scripture). A video that is gone or private is dropped. Run it by hand; it never runs during the build, and
 * visitors' browsers never call YouTube until they press play.
 *
 *   npm run import:youtube                 the old site's videos and the channel's latest uploads (public feed)
 *   npm run import:youtube -- --dry-run    show what would change, write nothing
 *
 * The public feed lists only the newest 15 uploads. For the full history, use a YouTube Data API v3 key from an
 * environment variable (never commit it, never put it in a file in this project):
 *
 *   YOUTUBE_API_KEY=your-key npm run import:youtube              (bash)
 *   $env:YOUTUBE_API_KEY="your-key"; npm run import:youtube      (PowerShell)
 *
 * It rewrites only the block between the IMPORTED markers in src/data/sermons.ts. Videos found before stay in the
 * library as long as YouTube still has them, so the history grows with each run.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_FILE, clip, decodeEntities, parseArgs } from './_sermons-file.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SERMONS_FILE = path.join(ROOT, 'src', 'data', 'sermons.ts');
const ARCHIVE_FILE = path.join(ROOT, 'src', 'data', 'archive.ts');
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
  found.set(id, { ...found.get(id), youtubeId: id, origin: found.get(id)?.origin || 'channel', title: tag(e, 'title'), date: tag(e, 'published').slice(0, 10), description: tag(e, 'media:description') });
}

// 4. With an API key: the whole upload history, with lengths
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
for (const [id, v] of existing) if (!found.has(id)) found.set(id, { ...v });

// 5. Check every video is still there and public (oEmbed answers only for public, embeddable videos); fill in what
//    the feed does not give (an older video's date, its length) from the video's own page
const library = [];
const dropped = [];
for (const v of found.values()) {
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

const restored = library.filter((v) => v.origin === 'old-site').length;
const fresh = library.filter((v) => !existing.has(v.youtubeId)).length;
console.log(`Old site: ${new Set(oldIds).size} videos, ${restored} still public${dropped.length ? '' : ', none dropped'}.`);
console.log(`Channel: ${fromFeed} from the public feed${KEY ? `, ${fromApi} from the full history (API key)` : ' (set YOUTUBE_API_KEY for the full history)'}.`);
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
