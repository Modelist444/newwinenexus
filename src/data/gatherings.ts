/**
 * Special (non-weekly) gatherings. All take place at the Newwine Nexus Centre.
 * The weekly meetings live in src/data/site.ts (SITE.meetings).
 */
export interface SpecialGathering {
  id: string;
  title: string;
  /** When it happens, in words */
  when: string;
  /** The same, as months of the year (1 = January), for the year calendar. Must agree with `when`. */
  months: number[];
  /** Optional short name for the year calendar, where space is tight */
  short?: string;
  description: string;
}

export const SPECIAL_GATHERINGS: SpecialGathering[] = [
  {
    id: 'prayer-surges',
    title: 'Prayer Surges',
    when: 'Monthly',
    months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    description: 'A focused time of prayer, prophetic song and worship together.',
  },
  {
    id: 'healing-streams',
    title: 'Healing Streams',
    when: 'Twice a year, February and September',
    months: [2, 9],
    description: 'A season of faith and divine healing, with teaching on the healing ministry.',
  },
  {
    id: 'i-nwas',
    title: 'International New Wine Apostolic Summit (I-NWAS)',
    when: 'Every August',
    months: [8],
    short: 'I-NWAS',
    description: 'Our yearly summit, bringing together ministers and believers from Nigeria and beyond.',
  },
];
