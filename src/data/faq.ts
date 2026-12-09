/**
 * BEFORE YOU COME: the questions and answers shown in the "Before you come" section (FAQ).
 *
 * How it works
 * - A question is shown only when it has an answer. Questions with an empty answer ('') stay hidden, so the list
 *   below can hold questions the ministry still needs to answer.
 * - A group (First visit, Services, Kids and youth, Giving) is shown only when at least one of its questions is
 *   answered. The whole section is hidden when none are.
 * - Answered questions are also given to search engines as FAQ data, so answers must be true and current.
 * - Answers that repeat facts kept elsewhere (meeting times, the address, the email) are built from those settings
 *   (src/data/site.ts), so they change by themselves when the settings change.
 * - To answer a waiting question, write the answer between the quotes. Keep it short and plain. Add a link if it
 *   helps, e.g. link: { href: '#give', label: 'See how to give' }.
 *
 * Example (copy, fill in and remove the // marks):
 *   { id: 'what-to-wear', group: 'service', question: 'What should I wear?', answer: 'Whatever you are comfortable in.' },
 */
import { SITE, formatTime } from './site';

export type FaqGroupId = 'first-visit' | 'service' | 'kids-youth' | 'giving';

export const FAQ_GROUPS: { id: FaqGroupId; title: string }[] = [
  { id: 'first-visit', title: 'Your first visit' },
  { id: 'service', title: 'Our services' },
  { id: 'kids-youth', title: 'Kids and youth' },
  { id: 'giving', title: 'Giving' },
];

export interface FaqItem {
  id: string;
  group: FaqGroupId;
  question: string;
  /** The answer in plain words. Empty = not answered yet, and hidden. */
  answer: string;
  /** Optional link shown after the answer */
  link?: { href: string; label: string; external?: boolean };
}

const times = SITE.meetings.map((m) => `${m.name} on ${m.day}s at ${formatTime(m.time)}`).join(', and ');
const enquiries = SITE.phones[0];

export const FAQ: FaqItem[] = [
  // ---------- Your first visit ----------
  {
    id: 'when',
    group: 'first-visit',
    question: 'When do you meet?',
    answer: `Every week: ${times}, West Africa Time (WAT, UTC+1).`,
    link: { href: '#gatherings', label: 'See the next gathering' },
  },
  {
    id: 'where',
    group: 'first-visit',
    question: 'Where do you meet?',
    answer: `At the ${SITE.venue.name}, ${SITE.venue.address}.`,
    link: { href: SITE.venue.directionsUrl, label: 'Get directions', external: true },
  },
  {
    id: 'welcome',
    group: 'first-visit',
    question: 'Can anyone come?',
    answer: 'Yes. Everyone is welcome, whoever you are and wherever you are on your walk with God.',
  },
  {
    id: 'contact',
    group: 'first-visit',
    question: 'How can I ask a question before I come?',
    answer: `Call ${enquiries.number}, or email ${SITE.emails.primary}.`,
    link: { href: '#visit', label: 'All the ways to reach us' },
  },
  { id: 'parking', group: 'first-visit', question: 'Is there parking?', answer: '' },
  { id: 'arrive-early', group: 'first-visit', question: 'How early should I arrive?', answer: '' },
  { id: 'register', group: 'first-visit', question: 'Do I need to register before I come?', answer: '' },

  // ---------- Our services ----------
  {
    id: 'online',
    group: 'first-visit',
    question: 'Can I join online?',
    answer: 'Yes. Our services and teachings are on our YouTube channel, so you can watch wherever you are. Subscribe to be there when we go live.',
    link: { href: SITE.social.youtube, label: 'Open our YouTube channel', external: true },
  },
  { id: 'length', group: 'service', question: 'How long does a service last?', answer: '' },
  { id: 'what-to-wear', group: 'service', question: 'What should I wear?', answer: '' },
  { id: 'language', group: 'service', question: 'What language are services in?', answer: '' },
  { id: 'prayer-after', group: 'service', question: 'Can someone pray with me after the service?', answer: '' },

  // ---------- Kids and youth ----------
  { id: 'children', group: 'kids-youth', question: 'Is there anything for children during the service?', answer: '' },
  { id: 'youth', group: 'kids-youth', question: 'Is there a youth group?', answer: '' },

  // ---------- Giving ----------
  {
    id: 'how-to-give',
    group: 'giving',
    question: 'How can I give?',
    answer:
      'By bank transfer to one of our naira, dollar, euro or pound accounts, or by PayPal or Zelle. Every account is listed in the Give section, with a button to copy each one.',
    link: { href: '#give', label: 'See how to give' },
  },
  {
    id: 'receipt',
    group: 'giving',
    question: 'How do I confirm a gift or get a receipt?',
    answer: `Email ${SITE.emails.primary} with your name, the amount, the date and the account you used.`,
  },
  {
    id: 'scams',
    group: 'giving',
    question: 'Will anyone ask me for money by message?',
    answer: "No. We never ask for money by direct message. If someone does, please don't send anything, and let us know.",
  },
  { id: 'card', group: 'giving', question: 'Can I give by card?', answer: '' },
];

/** Answered questions only, in their groups, leaving out empty groups. */
export const ANSWERED_FAQ = FAQ_GROUPS.map((g) => ({ ...g, items: FAQ.filter((f) => f.group === g.id && f.answer.trim()) })).filter(
  (g) => g.items.length > 0,
);
