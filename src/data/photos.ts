/**
 * Ministry photos (approved for use), processed from the originals by the photo pipeline:
 * cropped to remove the event stamp, converted to sRGB, all EXIF and GPS data removed,
 * exported as AVIF (400, 800, 1600, 2400 px wide) and WebP (400, 800, 1600 px wide) in public/images/photos/.
 *
 * Every photo is its own export so a section only bundles the photos it uses.
 * Nobody in these photos is named on the site. Photos of identifiable children are not used
 * until the ministry approves each one (see docs/notes/photo-pipeline.md).
 */

import { eventById, eventMonth } from './events';

export type PhotoEvent = 'inwas' | 'december-nwas-2026' | 'graduation';
export type PhotoMood =
  | 'worship' | 'joy' | 'reverent' | 'intimate' | 'surrender' | 'celebration' | 'warmth'
  | 'gathered' | 'calm' | 'place' | 'energy' | 'detail' | 'wonder';

export interface Photo {
  /** File name stem in public/images/photos */
  id: string;
  /** Size of the largest export (always 2400 wide) */
  width: number;
  height: number;
  /** Plain description for screen readers; never names anyone */
  alt: string;
  /** Focal point in percent [x, y], for object-position when cropping */
  focal: readonly [number, number];
  mood: PhotoMood;
  event: PhotoEvent;
  /** Where it fits best on the page, and why */
  use: string;
  why: string;
  /** Tiny blurred preview (WebP data URI) shown while the photo loads */
  placeholder: string;
  /** May show someone under 18: kept off the page until its id is in SITE.approvedPhotos */
  mayShowMinor?: true;
  /** Library photos live in public/images/library/ and come in 800 and 1600 px only (LIBRARY_WIDTHS) */
  dir?: 'library';
  /** Library photos: the photo's average colour, darkened, shown while it loads (instead of a placeholder) */
  tone?: string;
}

/** The gathering each photo is from. Special gatherings take their name and month from src/data/events.ts. */
const fromEvents = (id: string) => {
  const e = eventById(id)!;
  return { title: e.name, when: eventMonth(e) };
};
export const EVENTS: Record<PhotoEvent, { title: string; when: string }> = {
  inwas: fromEvents('i-nwas-2026'),
  'december-nwas-2026': fromEvents('december-nwas-2026'),
  graduation: { title: 'C-PAS graduation', when: '2026' },
};

export const PHOTO_WIDTHS = { avif: [400, 800, 1600, 2400], webp: [400, 800, 1600] } as const;
export const LIBRARY_WIDTHS = { avif: [800, 1600], webp: [800, 1600] } as const;

export const graduatesLookingUp: Photo = {
  id: "grad-graduates-looking-up",
  width: 2400,
  height: 1312,
  alt: "Graduates in purple stoles stand in a row, looking up during worship",
  focal: [60, 40],
  mood: "reverent",
  event: "graduation",
  use: "story",
  why: "Purple stoles in a line read instantly as a school; the strongest picture of the School of the Spirit.",
  placeholder: "data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAACQAwCdASoUAAsAPu1iqU2ppaOiMAgBMB2JQBOgBDoeBI4Q8SWAAP53neyAyXB2a7LmQXGu5QVMw9ag+M6ipuN+gXS+wjEOxb7Wcz/yatHmtqlxjMzYZUIjVcetMNLZDL3+35UIZwhwAA==",
};

export const rowsOfGraduates: Photo = {
  id: "grad-rows-of-graduates",
  width: 2400,
  height: 1312,
  alt: "Rows of graduates in purple stoles stand together near the front of the hall",
  focal: [55, 50],
  mood: "gathered",
  event: "graduation",
  use: "gallery",
  why: "Shows the size of the class without singling anyone out.",
  placeholder: "data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAACwAwCdASoUAAsAPu1iqU2ppaOiMAgBMB2JYwCdABtB/a0NYE3k0AD+3NvgITJaxcFgDrmOagHe+oRHorAAVqcpSSBYsuhmuZ9BSzW2oYaWcBD+G0JC0Wxp9a9fUWex9vhSaYRdSK+KfpCDvPJayMYc1f6jX6YvgAA=",
};

export const seatedInTheHall: Photo = {
  id: "grad-seated-in-the-hall",
  width: 2400,
  height: 1312,
  alt: "Graduates seated together in the main hall, with the gallery level above",
  focal: [50, 55],
  mood: "calm",
  event: "graduation",
  use: "plan-visit",
  why: "Calm, well lit and shows the hall a first-time visitor will walk into.",
  placeholder: "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAAAwBACdASoUAAsAPu1iqU2ppaQiMAgBMB2JZQCsAB7A9FmlSWnwcs+xrtAAy0NpGNN7xV0lBtdbO0Kccx6b0NO8fBQWZNPQv//l2MkByDBY4Tk9HPU7ryG2ZKPIB1Zy3sPQZ3HlzfP7Dt56o5mLzIjld1GZUmQeq9EAAA==",
};

export const certificateGoldHat: Photo = {
  id: "grad-certificate-gold-hat",
  width: 2400,
  height: 1312,
  alt: "A graduate in a gold hat receives her certificate on stage",
  focal: [30, 48],
  mood: "celebration",
  event: "graduation",
  use: "gallery",
  why: "Dignity and colour in one frame.",
  placeholder: "data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAACwAwCdASoUAAsAPu1iqU2ppaOiMAgBMB2JbACdAB87mJw9JwgQaAD+5F92dhVW/D+VYpmX4dbzlfcB4WBILe4Ajq96fbSdz71J4/5RjyZ/TVrk1MRK6QQ0VfiTj/k/y14ly9GXrMgT5G1agZ6ZeGaL/w8CeDKJQoQy02+9fGz/KPWAJq8YAbi4AAA=",
};

export const certificateSmile: Photo = {
  id: "grad-certificate-smile",
  width: 2400,
  height: 1312,
  alt: "A smiling graduate holds her certificate between two ministers",
  focal: [43, 40],
  mood: "joy",
  event: "graduation",
  use: "gallery",
  why: "The happiest certificate moment in the set.",
  placeholder: "data:image/webp;base64,UklGRqQAAABXRUJQVlA4IJgAAABQBACdASoUAAsAPu1iqU2ppaOiMAgBMB2JbACdDiMwJiIGFdflyZi6922QAP7mA0S0YQ/WbJeB0hH2DuyIJTUO4ctsxB0DaU0dXNJNbqq4KGziE7ld2XNuXv9A3JU3E9X2RfnCZP1LiATM4Yqj+umd/rgZ6eNVVUL18nnbBt/s1I8q7JTVnWWfXavr2yjJbN55WbY0wcwAAA==",
};

export const embrace: Photo = {
  id: "grad-embrace",
  width: 2400,
  height: 1312,
  alt: "A graduate and a minister embrace on stage",
  focal: [46, 40],
  mood: "warmth",
  event: "graduation",
  use: "gallery",
  why: "A greeting moment: warmth between teacher and student.",
  placeholder: "data:image/webp;base64,UklGRo4AAABXRUJQVlA4IIIAAACwAwCdASoUAAsAPu1iqU2ppaOiMAgBMB2JbACsABuiDknRty4KEAD+7Nq00/iglX9lRFmfkyf1c44TeA3W5QV85ipuYEjZ6NJJC6BJhh6fOKWqobmvZ5ZqVgW/ee68pM5bai/6WY5zhv2QLwn70uMztolmIPJQST5OtR2ddZNFRJAA",
};

export const handshake: Photo = {
  id: "grad-handshake",
  width: 2400,
  height: 1312,
  alt: "A graduate shakes hands with a minister after receiving her certificate",
  focal: [50, 45],
  mood: "warmth",
  event: "graduation",
  use: "gallery",
  why: "A clean, readable greeting.",
  placeholder: "data:image/webp;base64,UklGRogAAABXRUJQVlA4IHwAAADQAwCdASoUAAsAPu1iqU2ppaOiMAgBMB2JZgAu/8BAvZMMEJhPf/AA/u9LVY7d9400PkzJYmohG5bsXwwQpFYdS6B0D0u3CoPawAI5BmXGClvMbUQevF/ZehosZ/afqMbjlr/tR4U2Z3DCqNxlL/f0junCYAD1QLTa3QAA",
};

export const armsOpen: Photo = {
  id: "grad-arms-open",
  width: 2400,
  height: 1406,
  alt: "A graduate in a purple stole worships with her arms stretched wide",
  focal: [50, 40],
  mood: "surrender",
  event: "graduation",
  use: "gallery",
  why: "Open arms and a purple stole: the ministry's colour in motion.",
  placeholder: "data:image/webp;base64,UklGRpwAAABXRUJQVlA4IJAAAADwAwCdASoUAAwAPu1iqU2ppaQiMAgBMB2JaAAAXECKr7XaT5V4WHZAAPz5NgVu/HQWGjjTULOYNDiDiiyRLymplUP+nD2DwMy3/fld6DQcZ2ZN7FJfGf2YEUlsIwgApUdWsWpvv098rk+0AgX0sP5/gqwuuXkvivGwtomQ4fDB+MXP/+tX8h/ht/AO6sNQAAA=",
};

export const singers: Photo = {
  id: "grad-singers",
  width: 2400,
  height: 1406,
  alt: "Four singers in black and purple stoles lead worship on stage",
  focal: [55, 55],
  mood: "worship",
  event: "graduation",
  use: "gallery",
  why: "Worship leading, well lit against the dark curtain.",
  placeholder: "data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAABwBACdASoUAAwAPu1iqk2ppaQiMAgBMB2JQBOmUGYwCW1skJZu4ks/1ok5AAD+7JYgxglYCb6y57t1RwwsezaB9D4SlHWFVLS4m0D5k1mVeXWPkbHb4o1NbnoT0zKKG3cngPK0MUGJc/QwS0wAAA==",
};

export const hallFromGallery: Photo = {
  id: "grad-hall-from-gallery",
  width: 2400,
  height: 1312,
  alt: "The main hall seen from the gallery, with the stage and blue carpet below",
  focal: [60, 50],
  mood: "place",
  event: "graduation",
  use: "give-partner",
  why: "Shows the finished hall from above; right beside the appeal to finish furnishing the building.",
  placeholder: "data:image/webp;base64,UklGRp4AAABXRUJQVlA4IJIAAAAwBACdASoUAAsAPu1iqU2ppaOiMAgBMB2JagC7IDZC4vG4fKkbciKc5sAA/umrmi0qS01CiC8M3n6Du1MBNm/ql42OSTWKo8He0qIDBZkjkBWVhvlG9EJ5kY0VsRAA2Z8Eo072I58EcIu7eRkguQL42dZSzQBm5gYRlpHEa8GUuwu/AvfzjO3Ugt0bIHnZ+4AAAA==",
};

export const prayer: Photo = {
  id: "grad-prayer",
  width: 2400,
  height: 1312,
  alt: "A graduate prays with her eyes closed, surrounded by classmates",
  focal: [45, 45],
  mood: "intimate",
  event: "graduation",
  use: "gallery",
  why: "Close, honest prayer.",
  placeholder: "data:image/webp;base64,UklGRpQAAABXRUJQVlA4IIgAAAAQBACdASoUAAsAPu1iqU2ppaOiMAgBMB2JYgC7AYxswPd0Ei47KIExoAD+0VuIIjFDmMn+ApVB3drBmMAKQvrTA/KzD7jRiF1DgvIdKGjfg+W9+j4GR+Px51aDCpz8rubMq+U0JBxr0ySYN6i2h0MrRYTz8NWfAc/3qaZ8SBt6Z3g54u/SgAAA",
};

export const handsRaisedRow: Photo = {
  id: "grad-hands-raised-row",
  width: 2400,
  height: 1312,
  alt: "A long row of graduates raise their hands in prayer beside the stage",
  focal: [62, 50],
  mood: "worship",
  event: "graduation",
  use: "gatherings-monday",
  why: "A whole class in prayer: the Monday School of the Spirit in one image.",
  placeholder: "data:image/webp;base64,UklGRpgAAABXRUJQVlA4IIwAAAAQBACdASoUAAsAPu1iqU2ppaOiMAgBMB2JYwAAVPNaAwASV4VagEEhoAD+J7aks0+gUROPJpEAbgmdpM/xwQsW4O70mKbshLBfhydMQ71fASd0rAdm4htL1ZqyDtekkb2y1gHqhHNhRlf63csq9WvbrFUgRCQtGkDXt3sflp0RzSoKjdmpXqnDhOhwAA==",
};

export const joy: Photo = {
  id: "grad-joy",
  width: 2400,
  height: 1312,
  alt: "A graduate laughs with joy as friends gather around her",
  focal: [30, 35],
  mood: "joy",
  event: "graduation",
  use: "gallery",
  why: "Pure joy; balances the quieter frames.",
  placeholder: "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAADQAwCdASoUAAsAPu1iqU2ppaOiMAgBMB2JZgC7ABjXojmG+Y3vBoAA/uzRbX0iZFqrGWxgbFalb+8Cyh/85wMdcGV9+1CS/YF3jy57CR2WI3bfRKbJAu1jkoOODgVw02w3PH8aW9QYXPMohQz1m9B0sVzrbny9gQAAAA==",
};

export const worshipWide: Photo = {
  id: "grad-worship-wide",
  width: 2400,
  height: 1312,
  alt: "Graduates stand with hands raised in worship in the hall",
  focal: [50, 50],
  mood: "worship",
  event: "graduation",
  use: "gallery",
  why: "The class together, in worship, in the building.",
  placeholder: "data:image/webp;base64,UklGRowAAABXRUJQVlA4IIAAAADwAwCdASoUAAsAPu1iqU2ppaOiMAgBMB2JZQAMKYCmvsx7EOG7hRyAAM1uJP3XHGftav0/L9U+QJFIMlAiBzZG2EjixFbauo/ARayeEOk/VbecNCXl0QmQYLT0PXFTMvhmGNLTP7e5af0qzr24+EmBv4v46/9tiOvAPGRYkgAAAA==",
};

export const celebrate: Photo = {
  id: "grad-celebrate",
  width: 2400,
  height: 1312,
  alt: "Graduates celebrate together with fists raised",
  focal: [55, 45],
  mood: "celebration",
  event: "graduation",
  use: "gallery",
  why: "Energy for the end of the graduation story.",
  placeholder: "data:image/webp;base64,UklGRogAAABXRUJQVlA4IHwAAACwAwCdASoUAAsAPu1iqU2ppaOiMAgBMB2JQBbZA0J6tk1SFfinAAD+geDcOX5qPF/L4iugzYwwmyUTI4zVrxmGJY2qtUVnD0lPFbPkefeUy4s60frpnoDh/TLSit5h8M/6Jjz8BWhr5uydG57jlZzudBBIShd/ePuhQAAA",
};

export const handOnHeart: Photo = {
  id: "inwas-hand-on-heart",
  width: 2400,
  height: 1182,
  alt: "A man worships with his eyes closed and his hands on his heart",
  focal: [75, 35],
  mood: "intimate",
  event: "inwas",
  use: "gallery",
  why: "Quiet devotion, sharp focus on the face.",
  placeholder: "data:image/webp;base64,UklGRowAAABXRUJQVlA4IIAAAABQBACdASoUAAoAPu1iqU2ppaOiMAgBMB2JagCdH8ACdiAvvUMFg9WXbwKQAP7SoG3rRe10o7Pq9JsTCT9oTEpQf6/twO/w806MbzYFRnyMtHo7unTmAr4R1lIf/qnlyVbZ/2X4+3vz5cWv1ZexGmC7d4nYfH59TRuPGPDQdAAAAA==",
};

export const reachingUp: Photo = {
  id: "inwas-reaching-up",
  width: 2400,
  height: 1312,
  alt: "A woman reaches upward with her head back during worship",
  focal: [50, 30],
  mood: "surrender",
  event: "inwas",
  use: "gallery",
  why: "A single upward line through the frame.",
  placeholder: "data:image/webp;base64,UklGRngAAABXRUJQVlA4IGwAAADQAwCdASoUAAsAPu1iqU2ppaOiMAgBMB2JYwAAYW+F+cyrVfBqiQAA/s0cfCGHJH65uJRF6f7TG4SyH9Qzn66TTWegjjHXEToNbq1cT3PuC8q/Ha+3yY52lRpSTo1F2MGdtA9g+z8R7ptAAAA=",
};

export const whiteBanners: Photo = {
  id: "inwas-white-banners",
  width: 2400,
  height: 1312,
  alt: "A woman dances with white banners in the middle of the hall",
  focal: [50, 55],
  mood: "celebration",
  event: "inwas",
  use: "gallery",
  why: "Movement and the full height of the hall.",
  placeholder: "data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAAAQBACdASoUAAsAPu1iqU2ppaOiMAgBMB2JbACdAB32TvcsLwpJzCNgcAD+0OlmVNu/zYXpl1zyC7+fIypN3QWi2FfXKfp1aantplpXIYzreyPq5QTWdS+AhN/ggYoOvrAqobf98sgHqNezA0UNFaQS2ASc/thH7jgD32n/KdU867rogNbzqQwAAAA=",
};

export const violinist: Photo = {
  id: "inwas-violinist",
  width: 2400,
  height: 1312,
  alt: "A violinist plays during worship",
  focal: [45, 45],
  mood: "detail",
  event: "inwas",
  use: "gallery",
  why: "A craft detail; calm after the big frames.",
  placeholder: "data:image/webp;base64,UklGRmgAAABXRUJQVlA4IFwAAACwAwCdASoUAAsAPu1iqU2ppaOiMAgBMB2JZQAAXK+/75Md6REmAAD+6hBhVkaKPEAjPWM5JDktJ54aT79JiavHP2JmzpErg8Tr1MdfZuOI1ZztoNK1Hpe0v4QAAA==",
};

export const bandAndJoy: Photo = {
  id: "inwas-band-and-joy",
  width: 2400,
  height: 1312,
  alt: "A worshipper laughs as the band plays on stage",
  focal: [25, 45],
  mood: "joy",
  event: "inwas",
  use: "gallery",
  why: "Music and joy in one frame.",
  placeholder: "data:image/webp;base64,UklGRowAAABXRUJQVlA4IIAAAAAQBACdASoUAAsAPu1iqU2ppaQiMAgBMB2JYwC7ACHee3LTsOSRZ35vwAD+9Cm6VyCSC0a3T0d0dFp4Vl7TG6wEcnDqdZf15u9OpaI9pafGfb4UsExNjS+vFMPzp86ucNpyikAlUEq2CH8yTcObirDdx57MTswOnBhgWRYv8vnIAA==",
};

export const handsRaised: Photo = {
  id: "inwas-hands-raised",
  width: 2400,
  height: 1312,
  alt: "A man in blue raises both hands in worship against a dark curtain",
  focal: [62, 30],
  mood: "worship",
  event: "inwas",
  use: "hero",
  why: "Clear gesture, dark negative space on the left for the headline, survives duotone grading and a tall phone crop.",
  placeholder: "data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAAAwBACdASoUAAsAPu1iqU2ppaOiMAgBMB2JbAC7H8ADADC4ql0oXJkKH1AA/vQpOPuKjhaPoTu9qyP5nK1Cr+GAuR8QN7BqV25n6dJWk9utyeDCMctYCD3XJBLsWXNorg1dBTTMk6NTFCzWHlf/kc6vuGa5JGAA",
};

export const handOnHeartReaching: Photo = {
  id: "inwas-hand-on-heart-reaching",
  width: 2400,
  height: 1312,
  alt: "A woman worships with one hand on her heart and the other raised",
  focal: [45, 40],
  mood: "surrender",
  event: "inwas",
  use: "gallery",
  why: "Strong gesture and a clean face.",
  placeholder: "data:image/webp;base64,UklGRpgAAABXRUJQVlA4IIwAAABQBACdASoUAAsAPu1iqU2ppaQiMAgBMB2JYgC0+f/gOr0LFhjmeVMUyhkAAP7tEoSM1jn59UDWFi1BTTKPSnn86irjcMG1x/7XAjdmArgKOc8/nuZ03WMM80jJlHcHnsBAPZSHZnv5w2JIbTr3Kk3QJtx5u2riUCX8IL2eMJtQaG6u6sIjvtdPbDnsAA==",
};

export const goldWall: Photo = {
  id: "inwas-gold-wall",
  width: 2400,
  height: 1312,
  alt: "A woman in a white coat lifts her hand in praise beside a gold wall",
  focal: [55, 40],
  mood: "joy",
  event: "inwas",
  use: "gallery",
  why: "Gold wall picks up the champagne accent.",
  placeholder: "data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAADwAwCdASoUAAsAPu1iqU2ppaOiMAgBMB2JQBdmUABN5dDjCfdI6ymoAP7xgZmRbBqnK54kWxNYhg0IuP+O/4fhZyLdT8Z3mllvzQ8Wfl5VFRNxB0u83FNetWbrCOgd9qByTWozb5Lu4u3nYqAAAA==",
};

export const eyesClosed: Photo = {
  id: "inwas-eyes-closed",
  width: 2400,
  height: 1312,
  alt: "A woman sits with her head back and her eyes closed in prayer",
  focal: [72, 45],
  mood: "intimate",
  event: "inwas",
  use: "gallery",
  why: "Stillness among the red chairs.",
  placeholder: "data:image/webp;base64,UklGRqIAAABXRUJQVlA4IJYAAAAwBACdASoUAAsAPu1iqU2ppaOiMAgBMB2JbACw7YxYmCMRMa9ZvnEZzAAA/uRhdyXXFEBecAPQcAcxUBh3InrrbNpFCixiJ1UEumyzsxEgjXvBNaGj8MaoUIqdWyM5/DrLC2LxAnGo4YNdxAWFgJoe/qg6+IYUhEqc1/wx+PuSY+qsBhJlvUyWivPcZno3o/vUewNwAAA=",
};

export const iridescentBanner: Photo = {
  id: "inwas-iridescent-banner",
  width: 2400,
  height: 1312,
  alt: "A dancer swirls an iridescent banner across the hall floor",
  focal: [40, 45],
  mood: "wonder",
  event: "inwas",
  use: "gallery",
  why: "Light and colour; reads as wonder.",
  placeholder: "data:image/webp;base64,UklGRngAAABXRUJQVlA4IGwAAACQAwCdASoUAAsAPu1iqU2ppaOiMAgBMB2JYwCdAArelXksY4AAAOJ3n7f15k5/DuRX45eraAkO/Evo3rw3irUamR32ENBnuAeAI+dAkRrRDnGTv9wmpWugcdPnSD+blNq9H99/ApitXokAAAA=",
};

export const purpleBanner: Photo = {
  id: "inwas-purple-banner",
  width: 2400,
  height: 1312,
  alt: "A dancer sweeps a purple banner through the aisle",
  focal: [40, 40],
  mood: "celebration",
  event: "inwas",
  use: "gallery-cover",
  why: "The ministry's purple in motion; cover for the conference story.",
  placeholder: "data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAABwBACdASoUAAsAPu1iqU2ppaOiMAgBMB2JbACdMoMh1D99maSa3y8V6DPhQAD+v8Liyz3SJjS/fzei9jSts7iJ0cIyPRK9Zgl8q01TWRLKEiKNCX/bClCQUjNSWdBCQEfo0lpLAeiIEo7pBA8efvY7CSv/5yV4YrbjSfH0U6LzIkhQItTjOGwAAAA=",
};

export const hallFromBack: Photo = {
  id: "inwas-hall-from-back",
  width: 2400,
  height: 1312,
  alt: "The main hall from the back, with the gallery above and people standing in worship",
  focal: [50, 50],
  mood: "place",
  event: "inwas",
  use: "story",
  why: "The building and the people together: who we are.",
  placeholder: "data:image/webp;base64,UklGRp4AAABXRUJQVlA4IJIAAABQBACdASoUAAsAPu1iqU2ppaQiMAgBMB2JbAC1FwABYsZzZNKew7UbnBAAAP7Q0R4s/XgTvE0Fus8VPFGMT86PFhCVk85fEJw3zBgSG1xNVO34PQF15T01REJr9jon3gSvfBicxzGw9+8vNfOBrdp1Sys+WIxYBvm/pipWJptlmsR66TzKc1y1KhFIdqqL+0QAAA==",
};

export const joyfulWorshippers: Photo = {
  id: "inwas-joyful-worshippers",
  width: 2400,
  height: 1312,
  alt: "Worshippers raise their hands and sing with joy",
  focal: [40, 40],
  mood: "joy",
  event: "inwas",
  use: "gallery",
  why: "Bright and full of joy.",
  placeholder: "data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAAAQBACdASoUAAsAPu1iqU2ppaQiMAgBMB2JQBOgBDa2w3fL75AcbRzRAAD+lxtnrAro3akZmgaK8O5tUV0Hes5kOHGeiNrjmpAFkC2FiU3sHgpETZx18Ijy+RoLmKVjWEgI/6sZ6MrbHOsP5B0xVTDdaS/OFP1ZTg4fcNfUwAA=",
};

export const listening: Photo = {
  id: "inwas-listening",
  width: 2400,
  height: 1312,
  alt: "A woman in a purple patterned dress sits listening",
  focal: [55, 40],
  mood: "calm",
  event: "inwas",
  use: "gallery",
  why: "Dignified and calm; purple again.",
  placeholder: "data:image/webp;base64,UklGRp4AAABXRUJQVlA4IJIAAADQBACdASoUAAsAPu1iqU2ppaOiMAgBMB2JbACdMoHgd59UWvWiGMektfQaKqFsAAD+6ePWthobVkOX3EXQkOA8Ay84XkXxsD6P39p+jGe9vj20glPgv7R8ZfFeydGr0O5t6QNOrXBAbQsgs9RBScjA+1SnV6+b5uyav7N7CWet8VuEc7wWxmPv/Io6n+68+iZIAA==",
};

export const prayingHands: Photo = {
  id: "inwas-praying-hands",
  width: 2400,
  height: 1312,
  alt: "A man prays into his clasped hands",
  focal: [55, 45],
  mood: "intimate",
  event: "inwas",
  use: "gallery",
  why: "Intimate prayer, shallow depth of field.",
  placeholder: "data:image/webp;base64,UklGRpQAAABXRUJQVlA4IIgAAABQBACdASoUAAsAPu1iqU2ppaOiMAgBMB2JQBWHf+5BmfwFslBd5miQgTguAPsENeEo3mcZoq5WpCYx/dPrzn04gAmTvTWWor2wZU7LmMv3D4VXEh6NAZS4RnMB+7yYKm4o5ijLad7P7evk/skowE/N2ByNg2YJSN4f62rjzRopfzWFKyxkgEAA",
};

export const armsWide: Photo = {
  id: "inwas-arms-wide",
  width: 2400,
  height: 1406,
  alt: "A man in yellow throws his arms wide in praise",
  focal: [55, 35],
  mood: "joy",
  event: "inwas",
  use: "gatherings-sunday",
  why: "The Sunday leap in one gesture: arms wide, full of joy.",
  placeholder: "data:image/webp;base64,UklGRpQAAABXRUJQVlA4IIgAAAAwBACdASoUAAwAPu1iqU2ppaOiMAgBMB2JbACdAB6XEMyb4MHkn4WD5oAAy0OblzyNo23ORHhrdTVonJzZoiUa75n0onKuKSwirVidzFzgH5W7iqI+T2Zt/8Bxap3c7r8AczGCsOg1L2lhLo006nV0QMexRXOT2vbB+yw0rG4+gR+TXGwlEAAA",
};

export const handOnChest: Photo = {
  id: "inwas-hand-on-chest",
  width: 2400,
  height: 1406,
  alt: "A man in yellow prays with one hand on his chest",
  focal: [45, 35],
  mood: "surrender",
  event: "inwas",
  use: "gallery",
  why: "Warm colour, quiet prayer.",
  placeholder: "data:image/webp;base64,UklGRpoAAABXRUJQVlA4II4AAAAQBACdASoUAAwAPu1iqU2ppaOiMAgBMB2JbABTAAfaaiBayYAXIn8YAAD+3R07oNOnOBOmNw3I88GFG5nY3fDLOjcjyRXqG2/ZwF4oCdYoXti2IVZGvKeS1iuxAtToSr/LFhkB1EX164LZI4xYMPppxHlleukD5yOj8jY+ykh9JJg6Fj+jm5vVHs352AAA",
};

export const stolePrayer: Photo = {
  id: "inwas-stole-prayer",
  width: 2400,
  height: 1312,
  alt: "A woman in a purple stole prays with her hands together",
  focal: [55, 40],
  mood: "intimate",
  event: "inwas",
  use: "gallery",
  why: "Purple stole, praying hands, tight crop.",
  placeholder: "data:image/webp;base64,UklGRo4AAABXRUJQVlA4IIIAAADQAwCdASoUAAsAPu1iqU2ppaQiMAgBMB2JbABTAAU4ZeZ9EaqUFoAA/uYxgec0I4ZrtKcrXrZgb8V2p9SUKRi9l8GbBFDyucKpf/7qTc1rhoSPH82dY12WbyUe++vaCyNxwjo/14LirA18Mwwa7HUG8sz/HwWfKH9EHvjz8soSAAAA",
};

export const purpleScarf: Photo = {
  id: "inwas-purple-scarf",
  width: 2400,
  height: 1682,
  alt: "A woman in purple dances with a flowing scarf",
  focal: [40, 45],
  mood: "joy",
  event: "inwas",
  use: "gallery",
  why: "Purple and movement; the banner text is cropped away.",
  placeholder: "data:image/webp;base64,UklGRrIAAABXRUJQVlA4IKYAAABQBACdASoUAA4APu1iqU2ppaOiMAgBMB2JbACsMoADRieX1GuPWusRvk9wAPyO8tcPUPaHiH5Nm8O/uKEKtztPtqz57czv1OoTHRZvnev/6eY7T0CYhElHoxwsrHrdvVtUeRK8gPpEK6uFYVXuNZyB4DyDBgTnR0zFr82/lAZ+030D3XbCUofJcdvDblgzeUvBKFIgAl1HD3J0uIt6eMlsM7EUhgAA",
};

export const purpleGoldFlags: Photo = {
  id: "inwas-purple-gold-flags",
  width: 2400,
  height: 1312,
  alt: "Dancers wave purple and gold flags in front of the stage",
  focal: [50, 45],
  mood: "celebration",
  event: "inwas",
  use: "gallery",
  why: "Purple and gold: the brand palette, found in the room.",
  placeholder: "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAACwAwCdASoUAAsAPu1iqU2ppaOiMAgBMB2JQBdgA7LkdyhGqmT2QAD9m1nhMOUvcIx6YP9qRVwJ21ivmyU2lqvsykD+nxYo1lKgbc6Uec4k4kqr/QX9lA0Avr5ZVo57nraLjh5sfbQmmX6HDtf5wKbDhQS/U0mvSlFEAA==",
};

export const singingTogether: Photo = {
  id: "inwas-singing-together",
  width: 2400,
  height: 1312,
  alt: "People sing together, smiling, in the congregation",
  focal: [45, 40],
  mood: "warmth",
  event: "inwas",
  use: "gallery",
  why: "Fellowship; faces close together.",
  placeholder: "data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAADwAwCdASoUAAsAPu1iqU2ppaOiMAgBMB2JbACdMoACEoCw/hE+d/GAAP5KYHsGgV3M0qqKYEiBdKlPtaLvKn0o1SeNY4p+PRKCGgFoVeRJEoOhNFoCfVVYgUuTkNvKcnhDNEP3SfRHW6dzYUCgBF6yvdB0Pgua84Dn9IwpxWAO8xIAq+MAAA==",
};

export const fullHall: Photo = {
  id: "inwas-full-hall",
  width: 2400,
  height: 1312,
  alt: "The full hall seen from the gallery, with hands raised toward the stage",
  focal: [50, 50],
  mood: "energy",
  event: "inwas",
  use: "gallery",
  why: "Scale: how full the hall gets.",
  placeholder: "data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAADwAwCdASoUAAsAPu1iqU2ppaOiMAgBMB2JQAAIn0HKaAzcf22+R4wAAP4nm7ArZpywA0FAI0sTNH2Vq1qBywwKAk4sSRBsJtMFc9xVR+S/ZvkcjrknVfh0xzAVA7r4Hj8wAXm77z1rtVG0BL27FIiJ8ZrlFnOiAMzgjZX/tx0uA9H2YAAAAA==",
};

export const band: Photo = {
  id: "inwas-band",
  width: 2400,
  height: 1312,
  alt: "A bass player and a drummer play on stage",
  focal: [35, 55],
  mood: "detail",
  event: "inwas",
  use: "watch-poster",
  why: "Music on stage behind a camera: a natural poster for the Watch player.",
  placeholder: "data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAABQBACdASoUAAsAPu1qrU8ppiQiMAgBMB2JZgCxGwAB1AnbFwzPoo9z2OYAAP7jCxm9Y0tnKCgSWpbwQRUYSd55631MtjuY6GoiHvCAqtHJADZgbsfPv1cJcHguXq/OcNZn3Fg4uSPmc7rKV29tbNG7VVI6dVj+8Bmtjy2e1UG6I3h/n0AAAA==",
};

export const singingEyesClosed: Photo = {
  id: "inwas-singing-eyes-closed",
  width: 2400,
  height: 1312,
  alt: "A woman sings with her eyes closed",
  focal: [50, 35],
  mood: "worship",
  event: "inwas",
  use: "gallery",
  why: "Close, warm, unposed.",
  placeholder: "data:image/webp;base64,UklGRowAAABXRUJQVlA4IIAAAADwAwCdASoUAAsAPu1iqk2ppaQiMAgBMB2JaACo9CFUIZCfv3VRPJXwAP7w1Koyr3FnA3ZCF5jElavPJ6HuDKOITqbAtLszJyJXltcFxYvYPSqP323ZAyH5/zg7ESqHJfbtHyihUT6ChgqeVoEP99XyNFt+t1nC7t6gjPjd4RcAAA==",
};

export const prayerHandsPurple: Photo = {
  id: "inwas-prayer-hands-purple",
  width: 2400,
  height: 1406,
  alt: "Seen from behind, a man in a purple top holds his hands together above his head",
  focal: [50, 30],
  mood: "reverent",
  event: "inwas",
  use: "prayer",
  why: "No face, all gesture, in the ministry's colour: the right image for prayer requests.",
  placeholder: "data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAAAwBACdASoUAAwAPu1iqU2ppaQiMAgBMB2JbACw7YvC26j/ki39Rojgt3AA/vQp96M2CHPkiDDEK2wiC3AtoOhmAC++vwK5h2CfsCYiYbVqUKp8ZWGTFezEk8raN+8Spn6BPLgF2ld/iSA7TWqnyBNl4hN36bvzM9smIMwsjkqDML22vjqhrWUUAAA=",
};

export const tambourine: Photo = {
  id: "inwas-tambourine",
  width: 2400,
  height: 1234,
  alt: "A woman plays a tambourine with her face lifted",
  focal: [60, 40],
  mood: "joy",
  event: "inwas",
  use: "gallery",
  why: "Sound and joy.",
  placeholder: "data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAACwBACdASoUAAoAPu1iqU2ppaOiMAgBMB2JZACdMoHgA5/9SgBT+8PdKuX1uQqAAPcASdAhUYDzNSM9Zg+yxKXPUnfwR06q6ve+VGEhJUyAW+uu1ZZQGvbyH5KCVuhU422YN8/SsDtjHYIkzi39hVx06mi23YLjeXYkD1CeFq/jQ8ChTkVAAA==",
};

/**
 * The hero (Hero.tsx): the whole frame of the tambourine photo, untouched, with the instrument, her hand and her face
 * all in view. The photographer's stamp near the bottom is covered on the page by the hero's times card, never
 * retouched out. Phones and tablets use a crop of it (inwas-tambourine-frame); see Hero.tsx for the geometry.
 */
export const tambourineFull: Photo = {
  ...tambourine,
  id: "inwas-tambourine-full",
  width: 2400,
  height: 1714,
  focal: [60, 0],
  use: "hero",
  why: "Sound and joy, the whole moment: her lifted face, her hand and the tambourine.",
  placeholder: "data:image/webp;base64,UklGRp4AAABXRUJQVlA4IJIAAAAwBACdASoUAA4APu1iqU2ppaOiMAgBMB2JaACdMoRwFf/gOf0lOzAnRQAA+IPbr47zaBFnhKk97KTh3d9LFE47wa9vvfUIuJWRF8YsD8dYKovzcnGrHsED0ioYqSWoIYYmtRoKpMZyohurm7S8NdQ9TFH+ooHQxLllx3KPsLp1q6vrvYvjhjqxEThqVqTrseiAAA==",
};

export const reachingOut: Photo = {
  id: "inwas-reaching-out",
  width: 2400,
  height: 1312,
  alt: "A woman in yellow reaches out her hand in worship",
  focal: [38, 40],
  mood: "worship",
  event: "inwas",
  use: "gallery",
  why: "Colour and gesture.",
  placeholder: "data:image/webp;base64,UklGRqAAAABXRUJQVlA4IJQAAACwAwCdASoUAAsAPu1iqU2ppaOiMAgBMB2JbACsMoACIuvMM1FguAD+hXjjS7BqGVVYI1Sgb80zeGAfBnQobBLwx+NaBMprRtRbLrHwocwkFu7odBjKBcdJT9W2toM10z0cTT+xAipvhX4ukkTD/fX281txl1LDErwiai/E+HNDXORjXE7l8ka4+RJPbGDFfQnreAAA",
};

export const kneelingPrayer: Photo = {
  id: "inwas-kneeling-prayer",
  width: 2400,
  height: 1406,
  alt: "A man kneels with his hands clasped, looking up",
  focal: [55, 40],
  mood: "reverent",
  event: "inwas",
  use: "story",
  why: "Why it matters: a person meeting God.",
  placeholder: "data:image/webp;base64,UklGRo4AAABXRUJQVlA4IIIAAAAQBACdASoUAAwAPu1iqU2ppaOiMAgBMB2JagCsABuZy/xy6ipN/SfAAAD+v/+pODbqKupEHyyDauBYHgNVoPNTuW77xKQ1hjdLTC/O5MLhngWz4t/nvYPAu+qliZcMnBXTIqQ77VmoUzOIo6ntCFI2IkjcaQOvGfzgD3zUoQxDAAAA",
};

export const openHand: Photo = {
  id: "inwas-open-hand",
  width: 2400,
  height: 1312,
  alt: "A woman stands quietly with an open hand and her eyes lowered",
  focal: [55, 40],
  mood: "calm",
  event: "inwas",
  use: "gallery",
  why: "The quietest frame; ends the story gently.",
  placeholder: "data:image/webp;base64,UklGRpoAAABXRUJQVlA4II4AAADwAwCdASoUAAsAPu1iqU2ppaOiMAgBMB2JYgCdABhQVx5gQJl/3OgAAP1TN+RcUbx6ksme/r6vC+dzMC66HvSp4b7fHYce3J8MOtsb6CBJjhGgQ7ZICTl5dPmgk7NT1SWYdR8OfGlpIB6+T7YA/2wt100wbw9rwgwDQvaK0ez3DmVVc9rRJXj2stz/QAAA",
};

/** Gallery stories, one per event, in viewing order */
// The first prints of each pile are photos no other section shows, so no photo is seen twice on the page.
/**
 * Held photos: a child or teenager is identifiable, or someone could be under 18. They are not in the build and
 * their files are not in public/ (the originals stay in newwine-assets). To release one, export it again from its
 * source with the photo pipeline (docs/notes/photo-pipeline.md), add it to the page, and remove it from this list.
 * The children's page is planned for these.
 */
export interface HeldPhoto {
  id: string;
  /** Path under newwine-assets/ */
  source: string;
  reason: string;
}
export const HELD_PHOTOS: readonly HeldPhoto[] = [
  { id: 'inwas-young-men-singing', source: 'inwas-august-2026/INWAS August 2026 Pictures/_MG_8236.jpg', reason: 'young men who could be under 18' },
  { id: 'inwas-crowd-hands-up', source: 'inwas-august-2026/INWAS August 2026 Pictures/Grand Finale/_MGL7454.jpg', reason: 'a teenage boy at the front left' },
  { id: 'lib-g150', source: 'cpas-graduation/CPAS Graduation Pictures/_MG_9479.jpg', reason: 'a baby held at the centre of the group' },
  { id: 'lib-g153', source: 'cpas-graduation/CPAS Graduation Pictures/_MG_9495.jpg', reason: 'a baby held at the centre of the group' },
  { id: 'lib-i207', source: 'inwas-august-2026/INWAS August 2026 Pictures/_MG_8309.jpg', reason: 'young men who could be under 18' },
  { id: 'lib-i292', source: 'inwas-august-2026/INWAS August 2026 Pictures/_MG_8718.jpg', reason: 'a small child in the background' },
  { id: 'lib-i335', source: 'inwas-august-2026/INWAS August 2026 Pictures/_MG_8819.jpg', reason: 'a teenage girl' },
  { id: 'lib-i371', source: 'inwas-august-2026/INWAS August 2026 Pictures/_MG_8937.jpg', reason: 'a small girl in a pink dress' },
  { id: 'lib-i385', source: 'inwas-august-2026/INWAS August 2026 Pictures/_MG_8992.jpg', reason: 'children dancing at the front' },
  { id: 'lib-i426', source: 'inwas-august-2026/INWAS August 2026 Pictures/_MGL0840.jpg', reason: 'a boy in the centre' },
  { id: 'lib-i451', source: 'inwas-august-2026/INWAS August 2026 Pictures/Day 4 edited/_MGL2882.jpg', reason: 'young men who could be under 18' },
  { id: 'lib-i483', source: 'inwas-august-2026/INWAS August 2026 Pictures/Day 4 edited/_MGL3073.jpg', reason: 'children at the front and back' },
  { id: 'lib-i502', source: 'inwas-august-2026/INWAS August 2026 Pictures/Day 4 edited/SOCH0564.jpg', reason: 'a young girl beside the woman in red' },
  { id: 'lib-i504', source: 'inwas-august-2026/INWAS August 2026 Pictures/Day 4 edited/SOCH0575.jpg', reason: 'a young woman who could be under 18' },
  { id: 'lib-i568', source: 'inwas-august-2026/INWAS August 2026 Pictures/Grand Finale/_MGL7294.jpg', reason: 'a young man who could be under 18' },
  { id: 'lib-i613', source: 'inwas-august-2026/INWAS August 2026 Pictures/Grand Finale/_MGL7435.jpg', reason: 'a young girl dancing at the right' },
  { id: 'lib-i627', source: 'inwas-august-2026/INWAS August 2026 Pictures/SOCH0138.jpg', reason: 'young men who could be under 18' },
  { id: 'lib-i636', source: 'inwas-august-2026/INWAS August 2026 Pictures/SOCH0317.jpg', reason: 'two teenagers' },
  { id: 'lib-i657', source: 'inwas-august-2026/INWAS August 2026 Pictures/SOCH2530.jpg', reason: 'a girl who could be under 18' },
];

export const GALLERY_INWAS: readonly Photo[] = [handOnHeart, reachingUp, violinist, bandAndJoy, handsRaised, handOnHeartReaching, whiteBanners, goldWall, eyesClosed, iridescentBanner, purpleBanner, hallFromBack, joyfulWorshippers, listening, prayingHands, armsWide, handOnChest, stolePrayer, purpleScarf, purpleGoldFlags, singingTogether, fullHall, band, singingEyesClosed, prayerHandsPurple, tambourine, reachingOut, kneelingPrayer, openHand];
export const GALLERY_GRADUATION: readonly Photo[] = [rowsOfGraduates, certificateGoldHat, certificateSmile, embrace, handshake, armsOpen, graduatesLookingUp, seatedInTheHall, singers, hallFromGallery, prayer, handsRaisedRow, joy, worshipWide, celebrate];
/**
 * The December New Wine Apostolic Summit 2026: no photos yet. Its story stays hidden in the Gallery until this list has
 * photos (docs/EDITING.md, "Conference photos"). Export them with the photo pipeline and list them here, cover first.
 */
export const GALLERY_DNWAS_2026: readonly Photo[] = [];

/**
 * The Gallery's photo stories, one per gathering, in this order. A story with no photos is not shown. `event` names
 * the gathering in EVENTS (above); special gatherings link back to their story from src/data/events.ts (`gallery`).
 */
export const GALLERY_STORIES: readonly { id: string; event: PhotoEvent; cover?: Photo; photos: readonly Photo[] }[] = [
  { id: 'inwas', event: 'inwas', cover: purpleBanner, photos: GALLERY_INWAS },
  { id: 'december-nwas-2026', event: 'december-nwas-2026', photos: GALLERY_DNWAS_2026 },
  { id: 'graduation', event: 'graduation', cover: rowsOfGraduates, photos: GALLERY_GRADUATION },
];

// BEGIN LIBRARY: written by the photo pipeline (scripts are kept outside the project). Every photo here is
// exported at 800 and 1600 px wide, AVIF and WebP, in public/images/library/, cropped to remove the photographer's
// stamp, sRGB, with all EXIF and GPS data removed. Nobody is named. Photos that may show someone under 18 are not
// exported until the ministry approves them.

export type PhotoGroup = 'worship' | 'prophetic' | 'flags' | 'hall' | 'building' | 'fellowship' | 'graduation';
export const PHOTO_GROUPS: { id: PhotoGroup; label: string }[] = [
  { id: 'worship', label: 'Worship' },
  { id: 'prophetic', label: 'Prophetic moments' },
  { id: 'flags', label: 'Flags and dance' },
  { id: 'hall', label: 'The hall' },
  { id: 'fellowship', label: 'Fellowship' },
  { id: 'graduation', label: 'Graduation' },
  { id: 'building', label: 'The building' },
];
export type LibraryPhoto = Photo & { group: PhotoGroup };

const lib = (id: string, height: number, group: PhotoGroup, alt: string, tone: string): LibraryPhoto => ({
  id,
  width: 1600,
  height,
  alt,
  focal: [50, 42],
  mood: 'gathered',
  event: id.startsWith('lib-g') ? 'graduation' : 'inwas',
  use: 'library',
  why: '',
  placeholder: '',
  dir: 'library',
  tone,
  group,
});

/** The photo library in Gallery: every approved photo, in its group, newest pipeline round last */
export const LIBRARY: readonly LibraryPhoto[] = [
  { ...graduatesLookingUp, group: 'graduation' },
  { ...rowsOfGraduates, group: 'graduation' },
  { ...certificateGoldHat, group: 'graduation' },
  { ...certificateSmile, group: 'graduation' },
  { ...embrace, group: 'graduation' },
  { ...handshake, group: 'graduation' },
  { ...armsOpen, group: 'graduation' },
  { ...prayer, group: 'graduation' },
  { ...handsRaisedRow, group: 'graduation' },
  { ...joy, group: 'graduation' },
  { ...worshipWide, group: 'graduation' },
  { ...celebrate, group: 'graduation' },
  { ...singers, group: 'worship' },
  { ...handOnHeart, group: 'worship' },
  { ...reachingUp, focal: [50,12], group: 'worship' },
  { ...violinist, group: 'worship' },
  { ...bandAndJoy, focal: [72,42], group: 'worship' },
  { ...handsRaised, group: 'worship' },
  { ...handOnHeartReaching, group: 'worship' },
  { ...goldWall, group: 'worship' },
  { ...joyfulWorshippers, group: 'worship' },
  { ...singingTogether, group: 'worship' },
  { ...band, group: 'worship' },
  { ...singingEyesClosed, group: 'worship' },
  { ...tambourine, group: 'worship' },
  { ...reachingOut, group: 'worship' },
  { ...armsWide, group: 'worship' },
  { ...eyesClosed, group: 'prophetic' },
  { ...prayingHands, group: 'prophetic' },
  { ...handOnChest, group: 'prophetic' },
  { ...stolePrayer, group: 'prophetic' },
  { ...prayerHandsPurple, group: 'prophetic' },
  { ...kneelingPrayer, group: 'prophetic' },
  { ...openHand, group: 'prophetic' },
  { ...whiteBanners, group: 'flags' },
  { ...purpleBanner, group: 'flags' },
  { ...purpleScarf, group: 'flags' },
  { ...hallFromGallery, group: 'building' },
  { ...hallFromBack, group: 'building' },
  { ...fullHall, group: 'building' },
  { ...seatedInTheHall, group: 'fellowship' },
  lib('lib-g3', 874, 'graduation', "Graduates in purple stoles stand in a row, looking up", '#191421'),
  lib('lib-g8', 874, 'graduation', "A row of graduates stands behind white flowers at the front", '#231d24'),
  lib('lib-g11', 874, 'graduation', "A minister in a white and gold stole hands over a certificate", '#1c1922'),
  lib('lib-g21', 874, 'graduation', "A graduate holds her certificate on the platform", '#322630'),
  lib('lib-g29', 874, 'graduation', "A graduate receives her certificate on the platform", '#352a33'),
  lib('lib-g61', 874, 'graduation', "A graduate in her stole stands beside the gold lampstand", '#2b222e'),
  lib('lib-g68', 874, 'graduation', "A graduate smiles as she receives her certificate", '#362a31'),
  lib('lib-g74', 874, 'graduation', "A hand rests on a kneeling graduate's head in prayer", '#281f27'),
  lib('lib-g113', 874, 'graduation', "A graduate laughs as she holds her certificate", '#281e27'),
  lib('lib-g123', 874, 'graduation', "Two women stand together with a certificate", '#2b2229'),
  lib('lib-g131', 874, 'graduation', "A graduate holds his certificate beside a woman in a patterned dress", '#2c2429'),
  lib('lib-g144', 874, 'prophetic', "A minister prays over a woman kneeling on the platform", '#20202c'),
  lib('lib-g146', 874, 'prophetic', "A kneeling graduate is blessed on the platform", '#373134'),
  lib('lib-g156', 938, 'prophetic', "A minister kneels in prayer on the platform", '#2a2726'),
  lib('lib-g158', 874, 'hall', "The platform seen from among the congregation", '#1d1f27'),
  lib('lib-g159', 874, 'prophetic', "A speaker in a purple stole points upward", '#1d1a21'),
  lib('lib-g160', 938, 'worship', "A woman in a purple stole speaks into a microphone", '#110f19'),
  lib('lib-g163', 938, 'fellowship', "A man and a woman listen from their seats", '#2a2232'),
  lib('lib-g169', 874, 'prophetic', "A minister speaks with a scripture on the screen behind her", '#2c374a'),
  lib('lib-g172', 874, 'prophetic', "Graduates in their stoles pray with great intensity", '#1b181f'),
  lib('lib-g175', 874, 'prophetic', "A man in a blue suit speaks into a microphone", '#0d0d17'),
  lib('lib-g176', 874, 'prophetic', "A man speaks with joy, microphone in hand", '#131219'),
  lib('lib-g178', 874, 'worship', "Graduates in their stoles raise their hands in worship", '#2e2c35'),
  lib('lib-g180', 938, 'hall', "A graduate beside the gold lampstand on the platform", '#22262f'),
  lib('lib-g182', 938, 'worship', "Graduates sing with joy in the hall", '#2c2b3d'),
  lib('lib-g184', 874, 'graduation', "Graduates stand in a long line in prayer", '#30323e'),
  lib('lib-g186', 874, 'graduation', "Rows of graduates pray with their hands open", '#282a39'),
  lib('lib-g188', 938, 'worship', "A man in a white jacket prays beside a wall of lights", '#212937'),
  lib('lib-i192', 820, 'worship', "A woman opens her arms among the congregation", '#23212f'),
  lib('lib-i197', 820, 'prophetic', "A woman in a headscarf prays with her eyes closed", '#151316'),
  lib('lib-i206', 820, 'hall', "The platform with its flowers, seen across the hall", '#242841'),
  lib('lib-i211', 1851, 'flags', "A woman lifts an iridescent flag in the aisle", '#3d3f50'),
  lib('lib-i214', 820, 'prophetic', "A woman prays with her hands open", '#44394c'),
  lib('lib-i215', 820, 'prophetic', "A woman prays with her arms spread wide", '#453f4e'),
  lib('lib-i218', 820, 'worship', "A singer looks up as he sings into the microphone", '#131125'),
  lib('lib-i219', 1851, 'prophetic', "A man kneels with his hands clasped", '#171b26'),
  lib('lib-i229', 820, 'fellowship', "The congregation seated together across the hall", '#2b2833'),
  lib('lib-i235', 820, 'worship', "A woman in white ministers at the lectern", '#2f263f'),
  lib('lib-i237', 820, 'worship', "Women lift their hands in worship", '#1e1c21'),
  lib('lib-i243', 820, 'worship', "A woman leads worship with a scripture on the screen", '#1f1527'),
  lib('lib-i244', 820, 'prophetic', "A man in a patterned shirt ministers at the lectern", '#45314f'),
  lib('lib-i249', 820, 'worship', "A woman in a patterned dress sings among the congregation", '#201d2a'),
  lib('lib-i251', 820, 'worship', "Hands raised across the hall in worship", '#26293a'),
  lib('lib-i252', 820, 'worship', "A raised fist among the worshippers", '#252838'),
  lib('lib-i254', 820, 'hall', "A teacher speaks beside a diagram on the screen", '#2a292c'),
  lib('lib-i258', 820, 'fellowship', "Listeners in the hall take notes", '#242228'),
  lib('lib-i260', 821, 'prophetic', "Men and women pray where they stand", '#19171d'),
  lib('lib-i262', 821, 'worship', "A man worships as a purple flag moves behind him", '#1d1b21'),
  lib('lib-i263', 821, 'worship', "A man raises his arm with joy", '#2c282d'),
  lib('lib-i264', 821, 'flags', "A purple flag in motion across the front of the hall", '#2f2a3e'),
  lib('lib-i272', 821, 'flags', "A woman in yellow dances before the congregation", '#333139'),
  lib('lib-i274', 821, 'flags', "A man in white dances with his arm raised", '#2b2937'),
  lib('lib-i275', 821, 'worship', "A woman in yellow sings into a microphone", '#211d23'),
  lib('lib-i276', 821, 'worship', "A worship leader sings beside the gold lampstands", '#2e2a33'),
  lib('lib-i278', 821, 'fellowship', "A woman dances with joy in the row", '#27262d'),
  lib('lib-i280', 821, 'flags', "White flags in motion before the screen", '#2b2938'),
  lib('lib-i283', 821, 'worship', "The congregation sings together", '#1b1b24'),
  lib('lib-i286', 821, 'worship', "The congregation stands in worship", '#1e181f'),
  lib('lib-i289', 821, 'worship', "A woman in yellow sings among the congregation", '#241f23'),
  lib('lib-i294', 821, 'building', "The hall full, with the Nigerian flag at the front", '#1d202d'),
  lib('lib-i297', 821, 'building', "The hall seen from the back, full", '#22212d'),
  lib('lib-i300', 821, 'building', "The hall wide, with the platform lit", '#2d2d3c'),
  lib('lib-i304', 821, 'prophetic', "A minister bows in prayer beside the lampstand", '#1c1719'),
  lib('lib-i305', 821, 'fellowship', "Listeners write notes during the teaching", '#1c1a20'),
  lib('lib-i306', 821, 'building', "The hall seen from the gallery", '#141321'),
  lib('lib-i313', 821, 'building', "The hall seen from above, the platform lit", '#1b1a25'),
  lib('lib-i316', 821, 'fellowship', "People dance together in the aisle", '#30323e'),
  lib('lib-i318', 821, 'fellowship', "Men dance together in the row", '#252835'),
  lib('lib-i326', 821, 'prophetic', "A man weeps into a cloth", '#1d1e1d'),
  lib('lib-i328', 821, 'prophetic', "A woman cries out in prayer", '#18171b'),
  lib('lib-i330', 821, 'prophetic', "A man bends forward in prayer", '#1f1e26'),
  lib('lib-i338', 1848, 'worship', "A guitarist plays on the platform", '#292936'),
  lib('lib-i341', 821, 'prophetic', "A woman kneels with her face to the floor in prayer", '#30242d'),
  lib('lib-i346', 1848, 'worship', "A violinist plays, seated on the platform", '#27232c'),
  lib('lib-i348', 821, 'prophetic', "Two men embrace in prayer, a flag over one shoulder", '#201e23'),
  lib('lib-i352', 821, 'prophetic', "A woman stands with her eyes closed among others", '#2e1e2d'),
  lib('lib-i356', 821, 'prophetic', "A man in tears holds his hand to his ear", '#373c4b'),
  lib('lib-i358', 821, 'flags', "A man wrapped in a flag embraces another at the platform", '#302932'),
  lib('lib-i361', 821, 'worship', "A man sings among the chairs", '#3a3943'),
  lib('lib-i362', 821, 'prophetic', "Men pray among the chairs", '#222127'),
  lib('lib-i367', 821, 'prophetic', "People kneel in prayer near a flag on the floor", '#292731'),
  lib('lib-i376', 1848, 'prophetic', "A woman in white kneels before the platform", '#353852'),
  lib('lib-i381', 821, 'prophetic', "A minister in a light blue suit speaks before the screen", '#39273f'),
  lib('lib-i388', 821, 'fellowship', "Members seated together in the front rows", '#271c25'),
  lib('lib-i389', 821, 'prophetic', "A minister prays over a man beside the lampstand", '#2d2c37'),
  lib('lib-i394', 1848, 'worship', "A minister in white and gold sings out", '#262326'),
  lib('lib-i406', 821, 'prophetic', "A woman minister speaks with her arm outstretched", '#2e2336'),
  lib('lib-i411', 821, 'hall', "Two ministers at the lectern with a teaching slide behind", '#353743'),
  lib('lib-i416', 821, 'worship', "Men worship together in the row", '#2f313f'),
  lib('lib-i420', 1540, 'worship', "A man in orange looks up in worship", '#41383a'),
  lib('lib-i427', 821, 'worship', "A woman worships with her eyes closed", '#2b292f'),
  lib('lib-i432', 821, 'hall', "A volunteer works at the media desk", '#2b3543'),
  lib('lib-i435', 821, 'fellowship', "Hands joined in prayer across the row", '#3a4149'),
  lib('lib-i439', 821, 'prophetic', "Hands on heads across the hall in prayer", '#292b39'),
  lib('lib-i448', 880, 'worship', "A minister in a gold stole sings into the microphone", '#2c313b'),
  lib('lib-i449', 821, 'worship', "A woman worships with her hands open", '#383940'),
  lib('lib-i450', 821, 'prophetic', "A woman in red prays with her hands open", '#3a3b3f'),
  lib('lib-i452', 880, 'prophetic', "A woman in a headwrap prays with her head bowed", '#363942'),
  lib('lib-i458', 1540, 'prophetic', "A woman minister in purple speaks into the microphone", '#2a2a3e'),
  lib('lib-i462', 821, 'prophetic', "People stand in a line for prayer", '#2c2e34'),
  lib('lib-i470', 880, 'worship', "The worship team sings on the platform", '#262a3a'),
  lib('lib-i472', 880, 'fellowship', "Women talk and pray together", '#323539'),
  lib('lib-i474', 880, 'worship', "The worship team sings with the words on the screen", '#37384a'),
  lib('lib-i475', 880, 'worship', "Women dance in the row", '#383e44'),
  lib('lib-i478', 880, 'flags', "A woman lifts a purple flag at the front", '#242230'),
  lib('lib-i479', 821, 'flags', "Purple flags at the front of the hall", '#2b2835'),
  lib('lib-i480', 1540, 'prophetic', "A man in blue ministers with his hand raised", '#2a3054'),
  lib('lib-i482', 1540, 'worship', "A worship leader in white raises his hand", '#222634'),
  lib('lib-i484', 880, 'worship', "The worship team with the words on the screen", '#262b34'),
  lib('lib-i485', 821, 'prophetic', "Prayer across the row, hands raised", '#43403b'),
  lib('lib-i491', 821, 'hall', "The congregation seated across the hall", '#2c3745'),
  lib('lib-i494', 880, 'prophetic', "A woman bends over in prayer", '#273340'),
  lib('lib-i496', 821, 'prophetic', "A man in a patterned shirt prays", '#2e343b'),
  lib('lib-i497', 821, 'prophetic', "A woman prays with her hands over her ears", '#282f34'),
  lib('lib-i501', 880, 'prophetic', "A minister walks through the praying congregation", '#263743'),
  lib('lib-i505', 821, 'worship', "Two men sing together on the platform", '#292c33'),
  lib('lib-i507', 821, 'worship', "Two singers sing together, close", '#26212c'),
  lib('lib-i508', 821, 'prophetic', "A minister in light blue speaks into the microphone", '#232431'),
  lib('lib-i509', 821, 'graduation', "Graduates worship in their stoles", '#332e3c'),
  lib('lib-i511', 821, 'graduation', "Graduates sing with their eyes closed", '#333944'),
  lib('lib-i530', 821, 'worship', "The congregation stands with hands raised", '#313641'),
  lib('lib-i532', 822, 'worship', "A man and a woman worship", '#4a4148'),
  lib('lib-i536', 1725, 'fellowship', "A woman in orange seated among the congregation", '#373437'),
  lib('lib-i540', 821, 'flags', "A woman dances with a lilac shawl", '#504456'),
  lib('lib-i544', 1725, 'worship', "A guitarist sings at the microphone", '#1d1b22'),
  lib('lib-i546', 924, 'flags', "Gold and purple flags in the dance", '#39373c'),
  lib('lib-i548', 924, 'flags', "Purple flags flying at the front", '#383740'),
  lib('lib-i550', 821, 'flags', "A gold flag sweeps across the front", '#3f393c'),
  lib('lib-i552', 924, 'flags', "A purple flag on the platform", '#252436'),
  lib('lib-i554', 821, 'flags', "A dancer bends over the flags on the floor", '#30344d'),
  lib('lib-i555', 821, 'flags', "White flags and the flag of Israel raised in the hall", '#31373d'),
  lib('lib-i557', 821, 'flags', "Flags raised in the hall", '#353a40'),
  lib('lib-i559', 821, 'flags', "The flags of Israel and Nigeria sweep across the front", '#394448'),
  lib('lib-i560', 821, 'flags', "Flags in motion across the front of the hall", '#2f373b'),
  lib('lib-i561', 821, 'flags', "A green and white flag in motion", '#2b3436'),
  lib('lib-i563', 821, 'flags', "The flag of Israel held high", '#313b3f'),
  lib('lib-i564', 821, 'worship', "A guitarist plays among the flags", '#14151c'),
  lib('lib-i566', 821, 'fellowship', "People dance together at the front", '#28242c'),
  lib('lib-i572', 821, 'hall', "The platform with its flowers and screen", '#112736'),
  lib('lib-i576', 821, 'flags', "The flag of Nigeria and a white flag before the platform", '#262c32'),
  lib('lib-i577', 821, 'worship', "A woman cries out in worship among the row", '#2b2928'),
  lib('lib-i579', 821, 'worship', "A man worships with his hand on his heart", '#37322f'),
  lib('lib-i580', 821, 'flags', "A dancer in red with flags at the front", '#34323a'),
  lib('lib-i583', 821, 'fellowship', "A dance of joy along the front of the hall", '#2e292c'),
  lib('lib-i585', 821, 'fellowship', "The hall dancing, flags in the air", '#302e31'),
  lib('lib-i588', 821, 'flags', "The flag of Ghana held up in the dance", '#35363c'),
  lib('lib-i596', 821, 'building', "The hall celebrating, seen from above", '#292b35'),
  lib('lib-i615', 821, 'fellowship', "Men celebrate together", '#3a3537'),
  lib('lib-i617', 924, 'hall', "A camera operator films the gathering", '#404143'),
  lib('lib-i620', 821, 'hall', "A member of the media team with his cameras", '#303436'),
  lib('lib-i624', 821, 'prophetic', "A minister at the lectern with his hand outstretched", '#25283e'),
  lib('lib-i626', 1848, 'prophetic', "A woman minister speaks at the lectern", '#2e2a31'),
  lib('lib-i628', 821, 'fellowship', "A man listens with his arms folded", '#332b2f'),
  lib('lib-i629', 880, 'prophetic', "A preacher laughs as he speaks", '#232327'),
  lib('lib-i630', 821, 'prophetic', "An artist paints the lampstand among the flags", '#272628'),
  lib('lib-i631', 880, 'prophetic', "The shofar sounded before the screen", '#3e3244'),
  lib('lib-i632', 821, 'worship', "A woman sings with her whole voice", '#322721'),
  lib('lib-i634', 1848, 'worship', "A woman worships, seated, her eyes closed", '#28242d'),
  lib('lib-i639', 821, 'worship', "A woman sings out with her eyes closed", '#413434'),
  lib('lib-i641', 821, 'prophetic', "A preacher in yellow speaks into the microphone", '#282120'),
  lib('lib-i644', 821, 'fellowship', "The congregation seated, listening", '#3e373c'),
  lib('lib-i651', 821, 'building', "The hall from the gallery, the platform lit", '#252b3b'),
  lib('lib-i656', 821, 'graduation', "A minister in white prays over the graduates", '#342a2e'),
  lib('lib-i659', 880, 'worship', "A woman lifts both hands in worship", '#5d6065'),
  lib('lib-i660', 821, 'building', "Worship seen from the gallery", '#262535'),
  lib('lib-i662', 821, 'prophetic', "A woman minister speaks into the microphone", '#1f1726'),
  lib('lib-i676', 821, 'worship', "People sing among the congregation", '#403a3d'),
  lib('lib-i679', 821, 'worship', "A woman worships with her hand raised", '#454045'),
  lib('lib-i681', 880, 'worship', "Singers sing together into their microphones", '#211f2a'),
  lib('lib-i682', 880, 'worship', "A worship leader sings with her hands open", '#29262b'),
  lib('lib-i685', 880, 'worship', "A woman stretches out her arm in worship", '#3f4547'),
  lib('lib-i687', 880, 'worship', "A singer sings with her eyes closed", '#402e50'),
  lib('lib-i688', 880, 'prophetic', "A woman weeps in prayer", '#38282c'),
  lib('lib-i689', 880, 'prophetic', "A man is held in prayer", '#3b3741'),
  lib('lib-i690', 880, 'flags', "Iridescent flags in the aisle", '#294446'),
  lib('lib-i692', 880, 'flags', "A white flag before the wall of lights", '#3a3438'),
  lib('lib-i695', 821, 'worship', "A singer sings into the microphone", '#292a30'),
  lib('lib-i697', 821, 'prophetic', "A minister prays over a woman", '#292633'),
  lib('lib-i194', 1851, 'worship', "A young woman worships with her hand on her chest and her eyes closed", '#1c1a23'),
  lib('lib-i354', 821, 'prophetic', "A woman cries out in prayer, her eyes closed", '#222023'),
  lib('lib-i700', 880, 'worship', "A young man worships with his arms raised and his wrists crossed", '#3a3535'),
  { ...iridescentBanner, group: 'flags' },
  { ...purpleGoldFlags, group: 'flags' },
  { ...listening, group: 'fellowship' },
];
// END LIBRARY
