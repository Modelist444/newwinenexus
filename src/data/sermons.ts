/**
 * The video library shown in the Watch section (docs/EDITING.md, "Videos").
 *
 *   npm run import:youtube              -> the old site's videos and the channel's uploads, from YouTube itself,
 *                                          written into the IMPORTED block below (YOUTUBE_API_KEY for the full history)
 *   npm run import:wordpress -- <url>   -> posts from a WordPress blog, into sermons.imported.json
 * Add one by hand in MANUAL_SERMONS; hide one by adding its YouTube id to HIDDEN_VIDEOS. Titles, dates and
 * descriptions are YouTube's own: never add a preacher, series or scripture that the ministry has not given.
 * The newest video is shown large at the top of Watch (click to play), with the rest of the library below it.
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
  /** The picture on its card: for imported videos, YouTube's own thumbnail, kept on the site (public/images/videos) */
  thumbnail?: string;
  /** A larger picture, for the newest video shown large at the top of Watch */
  poster?: string;
  description?: string;
  /** Where it came from: the original YouTube or blog link */
  source?: string;
  /** Length in seconds, as YouTube gives it */
  durationSeconds?: number;
  /** Featured on the ministry's old website, or found on the channel */
  origin?: 'old-site' | 'channel';
}

// BEGIN IMPORTED VIDEOS: written by `npm run import:youtube` (scripts/import-youtube.mjs). Do not edit by hand: to hide a
// video, add its id to HIDDEN_VIDEOS below; to add one, put it in MANUAL_SERMONS.
const IMPORTED_VIDEOS: Sermon[] = [
  {
    "id": "yt-1h7mmGSjEvc",
    "title": "The day is dawning..the clouds are gathering. One day to December New Wine Apostolic Summit 2026",
    "date": "2026-12-09",
    "type": "video",
    "youtubeId": "1h7mmGSjEvc",
    "durationSeconds": 42,
    "description": "The day is dawning The clouds are gathering Come prepared for the December New Wine Apostolic Summit 2026 One day to go.. #NewWine #NexusConvergence #UnleashingGateSpeakings #Kingdomagent #Gates",
    "origin": "channel",
    "source": "https://www.youtube.com/watch?v=1h7mmGSjEvc",
    "thumbnail": "/images/videos/1h7mmGSjEvc.jpg"
  },
  {
    "id": "yt-4vvoKr5LWBU",
    "title": "Supernatural Quantum Leap - 7th December 2026",
    "date": "2026-12-08",
    "type": "video",
    "youtubeId": "4vvoKr5LWBU",
    "durationSeconds": 6761,
    "description": "Welcome to Supernatural Quantum Leap - 7th December 2026",
    "origin": "channel",
    "source": "https://www.youtube.com/watch?v=4vvoKr5LWBU",
    "thumbnail": "/images/videos/4vvoKr5LWBU.jpg",
    "poster": "/images/videos/4vvoKr5LWBU-large.jpg"
  },
  {
    "id": "yt-_bwtpW6ys0s",
    "title": "Supernatural Quantum Leap - 6th December 2026",
    "date": "2026-12-07",
    "type": "video",
    "youtubeId": "_bwtpW6ys0s",
    "durationSeconds": 9080,
    "description": "Welcome to Supernatural Quantum Leap - 6th December 2026",
    "origin": "channel",
    "source": "https://www.youtube.com/watch?v=_bwtpW6ys0s",
    "thumbnail": "/images/videos/_bwtpW6ys0s.jpg",
    "poster": "/images/videos/_bwtpW6ys0s-large.jpg"
  },
  {
    "id": "yt-FQecYTs_aI4",
    "title": "Unleashing Gate Speakings - Join us in 4 days for the December New Wine Apostolic Summit!!!!",
    "date": "2026-12-06",
    "type": "video",
    "youtubeId": "FQecYTs_aI4",
    "durationSeconds": 90,
    "description": "The momentum is building. The days are drawing close. Voices are being heard at the gates. Join us in 4 days for the December New Wine Apostolic Summit. Unleashing Gate Speakings.",
    "origin": "channel",
    "source": "https://www.youtube.com/watch?v=FQecYTs_aI4",
    "thumbnail": "/images/videos/FQecYTs_aI4.jpg"
  },
  {
    "id": "yt-p4xz28SJXGk",
    "title": "Supernatural Quantum Leap - 30th November 2026",
    "date": "2026-12-01",
    "type": "video",
    "youtubeId": "p4xz28SJXGk",
    "durationSeconds": 9682,
    "description": "Welcome to Supernatural Quantum Leap - 30th November 2026",
    "origin": "channel",
    "source": "https://www.youtube.com/watch?v=p4xz28SJXGk",
    "thumbnail": "/images/videos/p4xz28SJXGk.jpg",
    "poster": "/images/videos/p4xz28SJXGk-large.jpg"
  },
  {
    "id": "yt-I0S4cdzR2Dg",
    "title": "Supernatural Quantum Leap - 29th November 2026",
    "date": "2026-11-29",
    "type": "video",
    "youtubeId": "I0S4cdzR2Dg",
    "durationSeconds": 8641,
    "description": "Welcome to Supernatural Quantum Leap - 29th November 2026",
    "origin": "channel",
    "source": "https://www.youtube.com/watch?v=I0S4cdzR2Dg",
    "thumbnail": "/images/videos/I0S4cdzR2Dg.jpg"
  },
  {
    "id": "yt-35Nw9KOPl5A",
    "title": "Supernatural Quantum Leap - 23rd November 2026",
    "date": "2026-11-24",
    "type": "video",
    "youtubeId": "35Nw9KOPl5A",
    "durationSeconds": 9331,
    "description": "Welcome to Supernatural Quantum Leap - 23rd November 2026",
    "origin": "channel",
    "source": "https://www.youtube.com/watch?v=35Nw9KOPl5A",
    "thumbnail": "/images/videos/35Nw9KOPl5A.jpg"
  },
  {
    "id": "yt-hlvvnxYqe_A",
    "title": "Supernatural Quantum Leap - 23rd November 2026",
    "date": "2026-11-23",
    "type": "video",
    "youtubeId": "hlvvnxYqe_A",
    "durationSeconds": 143,
    "description": "Welcome to Supernatural Quantum Leap - 23rd November 2026",
    "origin": "channel",
    "source": "https://www.youtube.com/watch?v=hlvvnxYqe_A",
    "thumbnail": "/images/videos/hlvvnxYqe_A.jpg"
  },
  {
    "id": "yt-RZ1uEn0X89Q",
    "title": "Supernatural Quantum Leap - 23rd November 2026",
    "date": "2026-11-23",
    "type": "video",
    "youtubeId": "RZ1uEn0X89Q",
    "durationSeconds": 52,
    "description": "Welcome to Supernatural Quantum Leap - 23rd November 2026",
    "origin": "channel",
    "source": "https://www.youtube.com/watch?v=RZ1uEn0X89Q",
    "thumbnail": "/images/videos/RZ1uEn0X89Q.jpg"
  },
  {
    "id": "yt-XUjGKVU2m0I",
    "title": "Supernatural Quantum Leap - 15th November 2026",
    "date": "2026-11-15",
    "type": "video",
    "youtubeId": "XUjGKVU2m0I",
    "durationSeconds": 8358,
    "description": "Welcome to Supernatural Quantum Leap - 15th November 2026",
    "origin": "channel",
    "source": "https://www.youtube.com/watch?v=XUjGKVU2m0I",
    "thumbnail": "/images/videos/XUjGKVU2m0I.jpg"
  },
  {
    "id": "yt-M85usUQZqC4",
    "title": "Testimonies of Healings and Miracles #jesus #youtubeshorts #apostlebabsadewunmi",
    "date": "2026-11-15",
    "type": "video",
    "youtubeId": "M85usUQZqC4",
    "durationSeconds": 180,
    "description": "The love touch of Jesus brings testimonies of Healings and Miracles to lives...! ..believe and you'll receive his touch in your life too, bringing joy to your life!",
    "origin": "channel",
    "source": "https://www.youtube.com/watch?v=M85usUQZqC4",
    "thumbnail": "/images/videos/M85usUQZqC4.jpg"
  },
  {
    "id": "yt-fdoltFWlymY",
    "title": "Testimonies of Healings and Miracles || Apostle Babs Adewunmi",
    "date": "2026-11-15",
    "type": "video",
    "youtubeId": "fdoltFWlymY",
    "durationSeconds": 193,
    "description": "The love touch of Jesus brings testimonies of Healings and Miracles to lives...! ..believe and you'll receive his touch in your life too, bringing joy to your life!",
    "origin": "channel",
    "source": "https://www.youtube.com/watch?v=fdoltFWlymY",
    "thumbnail": "/images/videos/fdoltFWlymY.jpg"
  },
  {
    "id": "yt-pdpSYBY4A6A",
    "title": "Supernatural Quantum Leap - 9th November 2026",
    "date": "2026-11-10",
    "type": "video",
    "youtubeId": "pdpSYBY4A6A",
    "durationSeconds": 9034,
    "description": "Welcome to Supernatural Quantum Leap - 9th November 2026",
    "origin": "channel",
    "source": "https://www.youtube.com/watch?v=pdpSYBY4A6A",
    "thumbnail": "/images/videos/pdpSYBY4A6A.jpg"
  },
  {
    "id": "yt-9ntmZxL860A",
    "title": "Supernatural Quantum Leap - 8th November 2026",
    "date": "2026-11-08",
    "type": "video",
    "youtubeId": "9ntmZxL860A",
    "durationSeconds": 8293,
    "description": "Welcome to Supernatural Quantum Leap - 8th November 2026",
    "origin": "channel",
    "source": "https://www.youtube.com/watch?v=9ntmZxL860A",
    "thumbnail": "/images/videos/9ntmZxL860A.jpg"
  },
  {
    "id": "yt-qxEuCh38bsw",
    "title": "Supernatural Quantum Leap - 8th November 2026",
    "date": "2026-11-08",
    "type": "video",
    "youtubeId": "qxEuCh38bsw",
    "durationSeconds": 125,
    "description": "Welcome to Supernatural Quantum Leap - 8th November 2026",
    "origin": "channel",
    "source": "https://www.youtube.com/watch?v=qxEuCh38bsw",
    "thumbnail": "/images/videos/qxEuCh38bsw.jpg"
  },
  {
    "id": "yt-BfkjnxHoaCI",
    "title": "Decree of Alpha and Omega at the Gates | Apostle Babs Adewunmi",
    "date": "2026-01-02",
    "type": "video",
    "youtubeId": "BfkjnxHoaCI",
    "durationSeconds": 6204,
    "description": "December New Wine Apostolic Summit 2025 - Day 1 You can follow us on all our Social Media Handles listed below: Telegram handle: @newwinesots Instagram page: Newwinesots Facebook page: New Wine School of the Spirit YouTube page: New Wine School of the Spirit Blogsite: https://ne…",
    "origin": "old-site",
    "source": "https://www.youtube.com/watch?v=BfkjnxHoaCI",
    "thumbnail": "/images/videos/BfkjnxHoaCI.jpg"
  },
  {
    "id": "yt-GZspjZ7i-p0",
    "title": "KAIROS SEASON OVER NIGERIA! - BABS ADEWUNMI",
    "date": "2025-12-25",
    "type": "video",
    "youtubeId": "GZspjZ7i-p0",
    "durationSeconds": 5776,
    "description": "*Kairos Seasons: Divine Timings That Demand Prophetic Insight* : ... In these unusual times in Nigeria, watch how kairos times over Nigeria is defined in prophecy given on Nigeria independence anniversary October 1st 2025, is connected with Prophecies given on October 1st 2020,…",
    "origin": "old-site",
    "source": "https://www.youtube.com/watch?v=GZspjZ7i-p0",
    "thumbnail": "/images/videos/GZspjZ7i-p0.jpg"
  },
  {
    "id": "yt-HeK4pi9UJds",
    "title": "Gates & The Church of The Firstborn - Babs Adewunmi",
    "date": "2025-12-19",
    "type": "video",
    "youtubeId": "HeK4pi9UJds",
    "durationSeconds": 2153,
    "description": "You can follow us on all our Social Media Handles listed below: Telegram handle: @newwinesots Instagram page: Newwinesots Facebook page: New Wine School of the Spirit YouTube page: New Wine School of the Spirit Blogsite: https://newineapp.wordpress.com Email: newwinesots@gmail.c…",
    "origin": "old-site",
    "source": "https://www.youtube.com/watch?v=HeK4pi9UJds",
    "thumbnail": "/images/videos/HeK4pi9UJds.jpg"
  },
  {
    "id": "yt-DftCov46sJM",
    "title": "December New Wine Apostolic Summit - Day 3 Evening Session",
    "date": "2025-12-06",
    "type": "video",
    "youtubeId": "DftCov46sJM",
    "durationSeconds": 8874,
    "description": "Welcome to December New Wine Apostolic Summit - Day 3 Evening Session",
    "origin": "old-site",
    "source": "https://www.youtube.com/watch?v=DftCov46sJM",
    "thumbnail": "/images/videos/DftCov46sJM.jpg"
  },
  {
    "id": "yt-arUzp_nTT1c",
    "title": "LIVING WATERS - Babs Adewunmi, Apostle Isi Igenegba, Greatman Takit, Victor Obichiri, TY Bello",
    "date": "2025-02-12",
    "type": "video",
    "youtubeId": "arUzp_nTT1c",
    "durationSeconds": 2658,
    "description": "SPONTANEOUS WORSHIP AT TY BELLO'S featuring Babs Adewunmi, Apostle Isi Igenegba, Greatman Takit, Victor Obichiri, TY Bello CREDITS: Recorded by Ayodeji Akinwande for Ideal Concept Solutions Keys by George Alao Bass Guitar by Oyegoke Daniel Drums by Moses Okifo Filmed by Apatira,…",
    "origin": "old-site",
    "source": "https://www.youtube.com/watch?v=arUzp_nTT1c",
    "thumbnail": "/images/videos/arUzp_nTT1c.jpg"
  },
  {
    "id": "yt-gZeXk9n5PFA",
    "title": "THE GOD OF THE PROPHETS",
    "date": "2024-11-09",
    "type": "video",
    "youtubeId": "gZeXk9n5PFA",
    "durationSeconds": 104,
    "description": "Clip extract from Kafanchan Throne Room Conference. 27th - 30th June 2024 ...and the words of the prophets that were mocked in 2020 , and said to be unable to affect nations and rulers, are now reversed dramatically and have come to pass spectacular with the US elections The hea…",
    "origin": "old-site",
    "source": "https://www.youtube.com/watch?v=gZeXk9n5PFA",
    "thumbnail": "/images/videos/gZeXk9n5PFA.jpg"
  }
];
// END IMPORTED VIDEOS

/** YouTube ids of videos not to show (they stay out even when the import finds them again). */
const HIDDEN_VIDEOS: string[] = [];

/** Entries added by hand. */
const MANUAL_SERMONS: Sermon[] = [];

/** All teachings, newest first; manual entries win over imported ones with the same id. */
export const SERMONS: Sermon[] = (() => {
  const byId = new Map<string, Sermon>();
  for (const s of imported as Sermon[]) byId.set(s.id, s);
  for (const s of IMPORTED_VIDEOS) byId.set(s.id, s);
  for (const s of MANUAL_SERMONS) byId.set(s.id, s);
  return [...byId.values()].filter((s) => !s.youtubeId || !HIDDEN_VIDEOS.includes(s.youtubeId)).sort((a, b) => b.date.localeCompare(a.date));
})();

/** The site's own copy of the picture: visitors' browsers never call YouTube until they press play. */
export function sermonThumbnail(s: Sermon): string | undefined {
  return s.thumbnail;
}

/**
 * A video's kind, read only from what YouTube gives: its title and its length. Nothing is guessed.
 * Clips: under four minutes. Summit: the title names the summit. Gatherings: the title names one of the weekly
 * gatherings. Everything else is a teaching.
 */
export type VideoKind = 'gatherings' | 'summit' | 'teachings' | 'clips';
export const VIDEO_KINDS: { id: VideoKind; label: string }[] = [
  { id: 'gatherings', label: 'Gatherings' },
  { id: 'summit', label: 'Summit' },
  { id: 'teachings', label: 'Teachings' },
  { id: 'clips', label: 'Clips' },
];
export function videoKind(s: Sermon): VideoKind {
  if (s.durationSeconds !== undefined && s.durationSeconds < 240) return 'clips';
  if (/summit/i.test(s.title)) return 'summit';
  if (/supernatural quantum leap|school of the spirit|SOTS/i.test(s.title)) return 'gatherings';
  return 'teachings';
}

/** "2 h 31 min" or "36 min", from YouTube's length. */
export function videoLength(s: Sermon): string {
  if (!s.durationSeconds) return '';
  const m = Math.round(s.durationSeconds / 60);
  if (m < 1) return `${s.durationSeconds} s`;
  return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`;
}
