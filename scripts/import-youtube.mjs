#!/usr/bin/env node
/**
 * Import the latest uploads from the ministry's YouTube channel (public RSS feed, last ~15 videos)
 * into src/data/sermons.imported.json. Run it by hand; it never runs during the build.
 *
 *   npm run import:youtube
 *   npm run import:youtube -- --channel UCxxxxxxxxxxxxxxxxxxxxxx --limit 10 --speaker "Apostle Babs Adewunmi"
 *   npm run import:youtube -- --match "Sunday|SOTS"     only titles matching this pattern
 *   npm run import:youtube -- --dry-run                 show what would be written
 *
 * Without --channel it uses youtubeChannelId from src/data/site.ts.
 */
import fs from 'node:fs';
import { SITE_FILE, clip, decodeEntities, mergeAndWrite, parseArgs } from './_sermons-file.mjs';

const args = parseArgs(process.argv.slice(2));
const channel = args.channel || fs.readFileSync(SITE_FILE, 'utf8').match(/youtubeChannelId:\s*'(UC[\w-]{22})'/)?.[1];
if (!channel) {
  console.error('No channel id. Pass --channel UC... or set youtubeChannelId in src/data/site.ts.');
  process.exit(1);
}

const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${channel}`);
if (!res.ok) {
  console.error(`YouTube RSS returned ${res.status}.`);
  process.exit(1);
}
const xml = await res.text();
const tag = (block, name) => block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`))?.[1]?.trim() ?? '';

const match = args.match ? new RegExp(args.match, 'i') : null;
let items = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)]
  .map(([, e]) => {
    const youtubeId = tag(e, 'yt:videoId');
    return {
      id: `yt-${youtubeId}`,
      title: decodeEntities(tag(e, 'title')),
      ...(args.speaker ? { speaker: String(args.speaker) } : {}),
      date: tag(e, 'published').slice(0, 10),
      type: 'video',
      youtubeId,
      description: clip(decodeEntities(tag(e, 'media:description')).replace(/\s+/g, ' ')),
      source: `https://www.youtube.com/watch?v=${youtubeId}`,
    };
  })
  .filter((s) => s.youtubeId && (!match || match.test(s.title)));
if (args.limit) items = items.slice(0, Number(args.limit));

mergeAndWrite(items, { dryRun: !!args['dry-run'] });
