/**
 * LEADERSHIP: the people shown in the "Our leadership" section.
 *
 * How it works
 * - The section stays hidden until at least one person below has a bio or a photo.
 * - A person's card is shown only when they have a bio or a photo. A name on its own is never shown as a card.
 * - Fill in only what the ministry has confirmed. Leave anything unknown as an empty string ''.
 *
 * Fields
 * - id:    a short, unique label in lower case with hyphens, e.g. 'babs-adewunmi'. Never shown.
 * - name:  the name as it should appear, e.g. 'Apostle Babs Adewunmi'.
 * - title: their role in one short line, e.g. 'Founder' or 'Senior Pastor'. Optional.
 * - bio:   a few sentences about them, in plain words. Blank lines start a new paragraph.
 * - photo: a portrait. Put the image file in public/images/leaders/ (a JPG or WebP about 800 px wide, portrait
 *          shape, with no location data), then give its path from that folder and a short description of the photo.
 *
 * Example (copy, fill in and remove the // marks):
 *   {
 *     id: 'jane-doe',
 *     name: 'Pastor Jane Doe',
 *     title: 'Head of the School of the Spirit',
 *     bio: 'A short paragraph about her, as she or the ministry wrote it.',
 *     photo: { src: '/images/leaders/jane-doe.jpg', alt: 'Pastor Jane Doe smiling, in a purple dress' },
 *   },
 */

export interface Leader {
  id: string;
  name: string;
  title: string;
  bio: string;
  photo?: { src: string; alt: string };
}

export const LEADERS: Leader[] = [
  {
    id: 'babs-adewunmi',
    name: 'Apostle Babs Adewunmi',
    // Role, bio and photo: waiting for the ministry. Until a bio or a photo is added, nothing is shown.
    title: '',
    bio: '',
  },
];

/** People who can be shown: a bio or a photo is required. */
export const SHOWN_LEADERS = LEADERS.filter((l) => l.bio.trim() || l.photo?.src);
