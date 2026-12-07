#!/usr/bin/env node
/**
 * Import posts from a WordPress blog into src/data/sermons.imported.json using the WordPress REST API.
 * Run it by hand; it never runs during the build.
 *
 *   npm run import:wordpress -- https://newineapp.wordpress.com
 *   npm run import:wordpress -- <blog url> --limit 50 --category teachings --speaker "Apostle Babs Adewunmi"
 *   npm run import:wordpress -- <blog url> --series "Healing Streams" --dry-run
 *
 * Posts with an embedded YouTube video become "video" entries, posts linking an .mp3/.m4a become
 * "audio", everything else "text" (opens the original post).
 * Self-hosted blogs use <url>/wp-json/wp/v2; *.wordpress.com blogs fall back to public-api.wordpress.com.
 */
import { clip, mergeAndWrite, parseArgs, stripHtml, decodeEntities } from './_sermons-file.mjs';

const args = parseArgs(process.argv.slice(2));
const blog = args._[0]?.replace(/\/+$/, '');
if (!blog || !/^https?:\/\//.test(blog)) {
  console.error('Usage: npm run import:wordpress -- <blog url> [--limit N] [--category slug] [--series name] [--speaker name] [--dry-run]');
  process.exit(1);
}
const limit = Number(args.limit || 100);
const host = new URL(blog).host;

async function findApiBase() {
  const candidates = [`${blog}/wp-json/wp/v2`, `https://public-api.wordpress.com/wp/v2/sites/${host}`];
  for (const base of candidates) {
    const r = await fetch(`${base}/posts?per_page=1&_fields=id`);
    if (r.ok) return base;
  }
  throw new Error(`No WordPress REST API found for ${blog}`);
}

const base = await findApiBase();
console.log(`Using ${base}`);

let categoryParam = '';
if (args.category) {
  const cats = await (await fetch(`${base}/categories?slug=${encodeURIComponent(args.category)}&_fields=id`)).json();
  if (!cats.length) throw new Error(`Category "${args.category}" not found`);
  categoryParam = `&categories=${cats[0].id}`;
}

const posts = [];
for (let page = 1; posts.length < limit; page++) {
  const perPage = Math.min(100, limit - posts.length);
  const r = await fetch(`${base}/posts?per_page=${perPage}&page=${page}${categoryParam}&_fields=id,date,title,link,excerpt,content,jetpack_featured_media_url`);
  if (r.status === 400) break; // past the last page
  if (!r.ok) throw new Error(`WordPress API returned ${r.status}`);
  const batch = await r.json();
  posts.push(...batch);
  if (batch.length < perPage) break;
}

const items = posts.map((p) => {
  const html = p.content?.rendered ?? '';
  const youtubeId = html.match(/(?:youtube(?:-nocookie)?\.com\/(?:embed\/|watch\?v=)|youtu\.be\/)([\w-]{11})/)?.[1];
  const audioUrl = html.match(/https?:\/\/[^"'\s<>]+\.(?:mp3|m4a)(?:\?[^"'\s<>]*)?/i)?.[0];
  return {
    id: `wp-${p.id}`,
    title: decodeEntities(stripHtml(p.title?.rendered ?? '')),
    ...(args.speaker ? { speaker: String(args.speaker) } : {}),
    date: p.date.slice(0, 10),
    ...(args.series ? { series: String(args.series) } : {}),
    type: youtubeId ? 'video' : audioUrl ? 'audio' : 'text',
    ...(youtubeId ? { youtubeId } : {}),
    ...(audioUrl && !youtubeId ? { audioUrl } : {}),
    ...(p.jetpack_featured_media_url ? { thumbnail: p.jetpack_featured_media_url } : {}),
    description: clip(stripHtml(p.excerpt?.rendered ?? '')),
    source: p.link,
  };
});

mergeAndWrite(items, { dryRun: !!args['dry-run'] });
