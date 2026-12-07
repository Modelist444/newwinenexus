/**
 * Content that is no longer shown on the site, kept for reference.
 * Nothing imports this file.
 */

/**
 * Midnight Watch (Tuesdays and Wednesdays, 11:00 PM) was an online-only meeting.
 * Its meeting link and passcode were removed from the site in the 2026 revamp.
 * Add it back to SITE.meetings in src/data/site.ts if it should be listed again.
 */
export const ARCHIVED_GATHERINGS = [
  {
    id: 'midnight-watch',
    title: 'Midnight Watch',
    frequency: 'Every Tuesday & Wednesday',
    timing: '11:00 PM',
    description: 'A corporate intercessory and prophetic watch in the night.',
  },
];

/** Teachings listed on the old site (2023-2024). Not shown any more. */
export interface ArchivedSermon {
  id: string;
  title: string;
  date: string;
  preacher: string;
  youtubeUrl: string;
  thumbnailUrl: string;
  description: string;
}

/** Prophetic declarations shown on the old site. Not shown any more. */
export interface ArchivedDeclaration {
  id: string;
  title: string;
  content: string;
  year: string;
}

export const ARCHIVED_SERMONS: ArchivedSermon[] = [
  {
    id: 'sermon-1',
    title: 'Trading Floors in the Spirit',
    date: 'Jan 14, 2024',
    preacher: 'Apostle Babs Adewunmi',
    youtubeUrl: 'https://youtu.be/BfkjnxHoaCI',
    thumbnailUrl: 'https://img.youtube.com/vi/BfkjnxHoaCI/mqdefault.jpg',
    description: 'Deep revelatory teaching on spiritual commerce, altars, and cosmic alignments of priestly service.'
  },
  {
    id: 'sermon-2',
    title: 'The Power Of Prayer',
    date: 'Jan 07, 2024',
    preacher: 'Apostle Babs Adewunmi',
    youtubeUrl: 'https://youtu.be/HeK4pi9UJds',
    thumbnailUrl: 'https://img.youtube.com/vi/HeK4pi9UJds/mqdefault.jpg',
    description: 'Understanding prayer as a dimension-shifting engine that aligns human history with divine counsel.'
  },
  {
    id: 'sermon-3',
    title: 'Understanding Grace',
    date: 'Dec 31, 2023',
    preacher: 'Apostle Babs Adewunmi',
    youtubeUrl: 'https://youtu.be/arUzp_nTT1c',
    thumbnailUrl: 'https://img.youtube.com/vi/arUzp_nTT1c/mqdefault.jpg',
    description: 'Transitioning from struggling labor into the grace mandate that empowers the believers supernatural life.'
  },
  {
    id: 'sermon-4',
    title: 'The Anointing Within',
    date: 'Dec 24, 2023',
    preacher: 'Apostle Babs Adewunmi',
    youtubeUrl: 'https://youtu.be/GZspjZ7i-p0',
    thumbnailUrl: 'https://img.youtube.com/vi/GZspjZ7i-p0/mqdefault.jpg',
    description: 'Unlocking the internal resident dynamic of the Holy Spirit to govern your day-to-day encounters.'
  },
  {
    id: 'sermon-5',
    title: 'Walking in Victory',
    date: 'Dec 17, 2023',
    preacher: 'Apostle Babs Adewunmi',
    youtubeUrl: 'https://www.youtube.com/live/DftCov46sJM',
    thumbnailUrl: 'https://img.youtube.com/vi/DftCov46sJM/mqdefault.jpg',
    description: 'The triumphant posture of the church in the midst of dark planetary shifts and global shaking.'
  },
  {
    id: 'sermon-6',
    title: 'Divine Encounters',
    date: 'Dec 10, 2023',
    preacher: 'Apostle Babs Adewunmi',
    youtubeUrl: 'https://youtu.be/gZeXk9n5PFA',
    thumbnailUrl: 'https://img.youtube.com/vi/gZeXk9n5PFA/mqdefault.jpg',
    description: 'How to position your heart and portal spaces for physical and spiritual angelic visitations.'
  }
];


export const ARCHIVED_DECLARATIONS: ArchivedDeclaration[] = [
  {
    id: 'declaration-1',
    title: 'Shift in Dimensions',
    content: 'There is an acceleration of time coming. What used to take years will now manifest in months. The veil between heaven and earth is thinning for those who seek the secret place.',
    year: '2024'
  },
  {
    id: 'declaration-2',
    title: 'Divine Outpouring',
    content: 'I see a wave of creativity hitting the youth. New songs, new sounds, and new inventions that will solve global crises will emerge from this house as you prioritize My presence.',
    year: '2024'
  },
  {
    id: 'declaration-3',
    title: 'The Reapers\' Call',
    content: 'The harvest is no longer in the distance; it is at your door. I am releasing a fresh anointing for bold evangelism. Signs and wonders will follow your \'yes\' to the streets.',
    year: '2024'
  }
];

