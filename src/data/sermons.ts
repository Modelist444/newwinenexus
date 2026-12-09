/**
 * Teachings shown in the Watch section.
 *
 * Add entries by hand to MANUAL_SERMONS, or run one of the import scripts (see README):
 *   npm run import:youtube              -> latest uploads from the YouTube channel RSS
 *   npm run import:wordpress -- <url>   -> posts from a WordPress blog
 * Both write src/data/sermons.imported.json, which is merged in below. While the list is empty the
 * Watch section invites people to join live on YouTube and plays the channel's latest uploads. Once there is a
 * teaching with a YouTube video, the newest one is shown large at the top of the section (click to play), with
 * the full library below it.
 */
import imported from './sermons.imported.json';

export type SermonType = 'video' | 'audio' | 'text';

export interface Sermon {
  /** Unique and stable, e.g. "yt-<videoId>" or "wp-<postId>" */
  id: string;
  title: string;
  speaker?: string;
  /** ISO date, e.g. "2026-12-07" */
  date: string;
  series?: string;
  /** e.g. "John 4:23-24" */
  scripture?: string;
  type: SermonType;
  /** For type "video" */
  youtubeId?: string;
  /** For type "audio": a direct link to an mp3/m4a file */
  audioUrl?: string;
  /** Image URL; YouTube thumbnails are used automatically for videos */
  thumbnail?: string;
  description?: string;
  /** Where it came from: the original YouTube or blog link */
  source?: string;
}

/** Entries added by hand. */
const MANUAL_SERMONS: Sermon[] = [];

/** All teachings, newest first; manual entries win over imported ones with the same id. */
export const SERMONS: Sermon[] = (() => {
  const byId = new Map<string, Sermon>();
  for (const s of imported as Sermon[]) byId.set(s.id, s);
  for (const s of MANUAL_SERMONS) byId.set(s.id, s);
  return [...byId.values()].sort((a, b) => b.date.localeCompare(a.date));
})();

export function sermonThumbnail(s: Sermon): string | undefined {
  if (s.thumbnail) return s.thumbnail;
  if (s.youtubeId) return `https://i.ytimg.com/vi/${s.youtubeId}/hqdefault.jpg`;
  return undefined;
}
