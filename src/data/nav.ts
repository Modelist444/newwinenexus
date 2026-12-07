/** The one navigation list, used by the header (desktop and mobile). Ids match section ids. */
export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'gatherings', label: 'Gatherings' },
  { id: 'watch', label: 'Watch' },
  { id: 'give', label: 'Give' },
  { id: 'visit', label: 'Visit' },
] as const;

export type SectionId = (typeof NAV_ITEMS)[number]['id'] | 'top' | 'gallery';
