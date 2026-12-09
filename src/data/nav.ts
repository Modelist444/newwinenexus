/** The one navigation list, used by the header (desktop and mobile). Ids match section ids. */
export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'gatherings', label: 'Gatherings' },
  { id: 'watch', label: 'Watch' },
  { id: 'give', label: 'Give' },
  { id: 'visit', label: 'Visit' },
] as const;

/**
 * The footer's site map: every part of the home page, in page order, and the site's other pages. Sections that wait
 * for content (leadership, beliefs, FAQ, testimonies) are listed only once they are shown.
 */
export function siteMap(shown: { leadership: boolean; beliefs: boolean; faq: boolean; testimonies: boolean }) {
  const sections: { id: string; label: string; when?: boolean }[] = [
    { id: 'about', label: 'About' },
    { id: 'leadership', label: 'Our leadership', when: shown.leadership },
    { id: 'beliefs', label: 'What we believe', when: shown.beliefs },
    { id: 'gatherings', label: 'Gatherings' },
    { id: 'special-gatherings', label: 'Special gatherings' },
    { id: 'plan-visit', label: 'Plan your visit' },
    { id: 'faq', label: 'Before you come', when: shown.faq },
    { id: 'watch', label: 'Watch' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'testimonies', label: 'Testimonies', when: shown.testimonies },
    { id: 'give', label: 'Give' },
    { id: 'visit', label: 'Visit and contact' },
  ];
  return {
    sections: sections.filter((s) => s.when !== false),
    pages: [
      { href: '/privacy/', label: 'Privacy' },
      { href: '/accessibility/', label: 'Accessibility' },
    ],
  };
}

export type SectionId = (typeof NAV_ITEMS)[number]['id'] | 'top' | 'gallery';
