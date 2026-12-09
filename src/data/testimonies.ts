/**
 * TESTIMONIES: stories of what God has done, shared by people in the ministry, shown in the "Testimonies" section.
 *
 * How it works
 * - The section stays hidden until at least one entry below has permission given.
 * - Only entries with permission.given set to true are ever shown. Record how and when permission was given, so
 *   anyone can check later.
 * - Use the person's own words. Small spelling fixes are fine; do not add to or change what they said.
 * - Never include anyone under 18, and never a story about someone else without their permission too.
 *
 * Fields
 * - id:         a short, unique label in lower case with hyphens, e.g. 'healing-2026-01'. Never shown.
 * - name:       the name exactly as the person agreed to be shown, e.g. 'Grace A., Jos' or 'A sister in Abuja'.
 * - title:      a short heading for the story, e.g. 'Healed after years of back pain'.
 * - story:      the testimony in their words. Blank lines start a new paragraph. The card shows the opening; the
 *               full story opens in a reader.
 * - date:       optional, when it happened or was shared, as 'YYYY-MM-DD', e.g. '2026-11-02'.
 * - permission: given (true or false), how (e.g. 'Signed form', 'WhatsApp message to the office') and the date
 *               it was given ('YYYY-MM-DD'). Without given: true the story is never shown.
 *
 * Example (copy, fill in and remove the // marks):
 *   {
 *     id: 'healing-2026-01',
 *     name: 'Grace A., Jos',
 *     title: 'Healed after years of back pain',
 *     story: 'Her testimony in her own words.',
 *     date: '2026-11-02',
 *     permission: { given: true, how: 'Signed form, kept at the office', date: '2026-11-09' },
 *   },
 */

export interface Testimony {
  id: string;
  name: string;
  title: string;
  story: string;
  date?: string;
  permission: { given: boolean; how: string; date: string };
}

export const TESTIMONIES: Testimony[] = [];

/** Stories that may be shown: permission given and a story written. */
export const SHOWN_TESTIMONIES = TESTIMONIES.filter((t) => t.permission.given && t.story.trim());
