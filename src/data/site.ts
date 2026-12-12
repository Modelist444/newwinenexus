/**
 * Site-wide settings for New Wine School of the Spirit.
 *
 * This is the one place to change names, meeting times, links and contact details.
 * Values marked "TO CONFIRM" or left empty are placeholders waiting for the ministry;
 * anything empty is hidden on the page until it is filled in.
 */
import { CONTACTS } from './churchData';

export type Weekday = 'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';

export interface Meeting {
  id: string;
  /** Name shown on the page */
  name: string;
  /** Short description shown under the name */
  description: string;
  day: Weekday;
  /** 24-hour local time in Jos (WAT, UTC+1), e.g. "09:30" */
  time: string;
  /** Length used for calendar invites, in minutes (TO CONFIRM; a sensible default) */
  durationMinutes: number;
}

export const SITE = {
  name: 'New Wine School of the Spirit',
  shortName: 'New Wine SOTS',
  tagline: 'Faith · Prophecy · Miracles',
  leader: 'Apostle Babs Adewunmi',
  url: 'https://newwinenexus.com',
  timezoneLabel: 'WAT',
  /** IANA zone for calendar files. Jos is UTC+1 all year (no daylight saving). */
  timezone: 'Africa/Lagos',

  emails: {
    /** Main inbox; prayer requests and giving questions go here too */
    primary: CONTACTS.emails.primary,
    prayer: CONTACTS.emails.primary,
  },

  phones: [
    { label: 'Enquiries', number: CONTACTS.phones.enquiries },
    { label: 'Outside Jos', number: CONTACTS.phones.outsideJos },
    { label: 'Abuja office', number: CONTACTS.phones.abujaOffice },
    { label: 'Abuja office (alt.)', number: CONTACTS.phones.abujaAlt },
    { label: 'Hotline', number: CONTACTS.phones.generalHotline },
  ],

  /**
   * WhatsApp number in international format without "+" or spaces, e.g. "2348012345678".
   * Empty = no WhatsApp buttons anywhere. When set, it powers the contact button,
   * the prayer-form fallback and the footer link.
   */
  whatsapp: '2348101938603' as string,

  /** Prefilled WhatsApp message for the contact and footer buttons (the prayer form sends its own text) */
  whatsappGreeting: 'Hello New Wine School of the Spirit, I found you on newwinenexus.com and would like to know more.' as string,

  /**
   * "Watch live" link, shown only while a meeting is on (Gatherings and the header).
   * ASSUMPTION to confirm with the ministry: meetings are streamed live on the YouTube channel; /live opens
   * whatever the channel is streaming now. Empty = no live link anywhere.
   */
  liveUrl: `${CONTACTS.socials.youtube}/live` as string,

  /**
   * Live audio on Waystream (audio only), docs/EDITING.md "Live audio".
   * - waystreamEmbedPortrait / waystreamEmbedLandscape: Waystream's official player, shown on the page in the Listen
   *   live section after the hero (portrait on narrow screens, landscape on wide ones). Leave either empty and the
   *   section falls back to a "Listen live" link to the live page.
   * - waystreamLiveUrl: the live page ("Open in Waystream"). Empty = no Listen live anywhere.
   * - waystreamChannelUrl: the channel page. Empty = no channel link.
   */
  waystreamEmbedPortrait: 'https://app.waystream.io/embed/newwinesots?orientation=portrait' as string,
  waystreamEmbedLandscape: 'https://app.waystream.io/embed/newwinesots?orientation=landscape' as string,
  waystreamChannelUrl: 'https://newwinesots.waystream.io/' as string,
  waystreamLiveUrl: 'https://app.waystream.io/?live=@newwinesots' as string,
  /**
   * The title of the live broadcast, shown on the Listen live card, exactly as the ministry gives it. Shown only
   * while the gathering named in liveTitleEvent (an id in src/data/events.ts) is happening; leave liveTitleEvent
   * empty to show it at all times, or liveTitle empty to show none.
   */
  liveTitle: 'Unleashing Gate Speakings - December New Wine Apostolic Summit 2026' as string,
  liveTitleEvent: 'december-nwas-2026' as string,

  social: {
    youtube: CONTACTS.socials.youtube,
    facebook: CONTACTS.socials.facebook,
    /** Channel id (from the channel page) for the latest-uploads embed and the RSS import */
    youtubeChannelId: 'UCv6NRsMslWfI-1jhFy5NF-g' as string,
    telegram: CONTACTS.socials.telegram,
    waystream: CONTACTS.socials.waystream,
    blog: CONTACTS.socials.blog,
  },

  meetings: [
    {
      id: 'supernatural-quantum-leap',
      name: 'Supernatural Quantum Leap',
      description: 'Worship, the Word and prayer together as a church family.',
      day: 'Sunday',
      time: '09:30',
      durationMinutes: 120,
    },
    {
      id: 'school-of-the-spirit',
      name: 'School of the Spirit (SOTS)',
      description:
        'Our weekly equipping gathering for believers who want to grow deep in the things of the Spirit.',
      day: 'Monday',
      time: '16:30',
      durationMinutes: 120,
    },
  ] satisfies Meeting[],

  venue: {
    name: 'Newwine Nexus Centre',
    /** Short form for cards */
    short: 'Newwine Nexus Centre, Rayfield, Jos',
    address: 'Opposite New Government House, Rayfield, Jos, Nigeria',
    street: 'Opposite New Government House, Rayfield',
    locality: 'Jos',
    region: 'Plateau State',
    country: 'NG',
    // Map pin: set from the previous address; still to be confirmed against the new address.
    lat: 9.8315183,
    lng: 8.8924294,
    mapsLink: 'https://maps.app.goo.gl/zDfZkh1VrspoHJgk9',
    /** No origin: Google Maps starts from the visitor's own location */
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=9.8315183,8.8924294',
  },

  forms: {
    /**
     * Web3Forms access key (https://web3forms.com), created for newwinesots@gmail.com so messages
     * arrive there. Empty = the prayer form does not send;
     * it offers "Email us" (and WhatsApp when set) instead and never claims success.
     */
    web3formsAccessKey: '' as string,
  },

  /** Downloadable images in public/ */
  downloads: {
    givingDetails: '/Giving.jpg',
    meetingsFlyer: '/Sunday and Monday Flyer.jpg',
  },

  /**
   * Photos marked mayShowMinor in src/data/photos.ts that the ministry has approved for the site. Until a photo's id
   * is listed here it is not shown. Photos of children are not in the build at all: see HELD_PHOTOS in photos.ts.
   */
  approvedPhotos: [] as readonly string[],

  /**
   * A short film of the ministry for the gallery (a YouTube video id, e.g. "dQw4w9WgXcQ"), and its title.
   * Empty = the film block is not shown. Nothing loads from YouTube until a visitor presses play.
   */
  film: {
    youtubeId: '' as string,
    title: '' as string,
  },

  /**
   * Offline support and "Add to Home Screen" (a service worker, public path /sw.js, written by the build).
   * The kill switch: set to false and deploy. Every visitor's browser then removes the worker and its saved
   * files on their next visit, and the site behaves exactly as if it had never been installed.
   */
  offline: true as boolean,

  /**
   * Visit statistics: off. To turn on, set the address of a collector that accepts a small JSON POST
   * ({ event, props, path }). Nothing is sent, loaded or stored while this is empty, and nothing is ever sent
   * for a visitor whose browser asks not to be tracked (Do Not Track or Global Privacy Control).
   */
  analyticsEndpoint: '' as string,
} as const;

/** "09:30" -> "9:30 AM" */
export function formatTime(time: string): string {
  const [h, m] = time.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, '0')} ${suffix}`;
}

/** WhatsApp link with a prefilled message (the site greeting by default), or null when no number is configured */
export function whatsappLink(text: string = SITE.whatsappGreeting): string | null {
  if (!SITE.whatsapp) return null;
  const query = text ? `?text=${encodeURIComponent(text)}` : '';
  return `https://wa.me/${SITE.whatsapp}${query}`;
}

/** tel: link from a displayed number; local "0…" numbers become +234 */
export function telHref(displayNumber: string): string {
  const digits = displayNumber.replace(/[^\d+]/g, '');
  return `tel:${digits.startsWith('0') ? `+234${digits.slice(1)}` : digits}`;
}
