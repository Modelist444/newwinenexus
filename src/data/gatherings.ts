/**
 * Special (non-weekly) gatherings. All take place at the Newwine Nexus Centre.
 * The weekly meetings live in src/data/site.ts (SITE.meetings).
 */
export interface SpecialGathering {
  id: string;
  title: string;
  /** When it happens, in words */
  when: string;
  description: string;
}

export const SPECIAL_GATHERINGS: SpecialGathering[] = [
  {
    id: 'prayer-surges',
    title: 'Prayer Surges',
    when: 'Monthly',
    description: 'A focused time of prayer, prophetic song and worship together.',
  },
  {
    id: 'healing-streams',
    title: 'Healing Streams',
    when: 'Twice a year, February and September',
    description: 'A season of faith and divine healing, with teaching on the healing ministry.',
  },
  {
    id: 'i-nwas',
    title: 'International New Wine Apostolic Summit (I-NWAS)',
    when: 'Every August',
    description: 'Our yearly summit, bringing together ministers and believers from Nigeria and beyond.',
  },
];
