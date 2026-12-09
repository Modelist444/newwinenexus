/**
 * WHAT WE BELIEVE: the ministry's statement of faith, shown in the "What we believe" section.
 *
 * How it works
 * - The section stays hidden while the list below is empty.
 * - Each entry is one belief: a short heading and the statement itself, with Bible references if wanted.
 * - Use the ministry's own approved wording. Do not paraphrase a belief the ministry has not written down.
 *
 * Fields
 * - id:         a short, unique label in lower case with hyphens, e.g. 'the-bible'. Never shown.
 * - title:      a short heading, e.g. 'The Bible'.
 * - statement:  the belief in full, in the ministry's words. Blank lines start a new paragraph.
 * - scriptures: optional Bible references, e.g. ['2 Timothy 3:16', 'Psalm 119:105'].
 *
 * Example (copy, fill in and remove the // marks):
 *   {
 *     id: 'the-bible',
 *     title: 'The Bible',
 *     statement: 'The statement, word for word as the ministry has approved it.',
 *     scriptures: ['2 Timothy 3:16'],
 *   },
 */

export interface Belief {
  id: string;
  title: string;
  statement: string;
  scriptures?: string[];
}

/** An optional line under the section heading, e.g. how the statement was written. Empty = no line. */
export const BELIEFS_INTRO = '';

export const BELIEFS: Belief[] = [];
