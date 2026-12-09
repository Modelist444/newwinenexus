/**
 * Ministry photos (approved for use), processed from the originals by the photo pipeline:
 * cropped to remove the event stamp, converted to sRGB, all EXIF and GPS data removed,
 * exported as AVIF (400, 800, 1600, 2400 px wide) and WebP (400, 800, 1600 px wide) in public/images/photos/.
 *
 * Every photo is its own export so a section only bundles the photos it uses.
 * Nobody in these photos is named on the site. Photos of identifiable children are not used
 * until the ministry approves each one (see docs/notes/photo-pipeline.md).
 */

export type PhotoEvent = 'inwas' | 'graduation';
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
}

export const EVENTS: Record<PhotoEvent, { title: string; when: string }> = {
  inwas: { title: 'International New Wine Apostolic Summit', when: 'August 2026' },
  graduation: { title: 'C-PAS graduation', when: '2026' },
};

export const PHOTO_WIDTHS = { avif: [400, 800, 1600, 2400], webp: [400, 800, 1600] } as const;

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

export const youngMenSinging: Photo = {
  id: "inwas-young-men-singing",
  width: 2400,
  height: 1182,
  alt: "Three young men sing in worship, faces lifted",
  focal: [45, 35],
  mood: "worship",
  event: "inwas",
  use: "gallery",
  why: "Faces lifted together; strong diagonal.",
  mayShowMinor: true,
  placeholder: "data:image/webp;base64,UklGRpoAAABXRUJQVlA4II4AAAAwBACdASoUAAoAPu1iqU2ppaOiMAgBMB2JZgCdH8ACuc0/0EOdAM7kioAA/ZAK918FYH+eRy2PBdJ/O7zSTXjGgXntuKOjZjcS+GH5Zhs+l4zTTmSHX7WhP8hTG/i0lA2FcBLg5dC/DqHgDooDJIHxeANwmgn8grBrN3nyCe54z28c215hI1qOTDNREAAA",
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

export const crowdHandsUp: Photo = {
  id: "inwas-crowd-hands-up",
  width: 2400,
  height: 1312,
  alt: "A crowd of men and women lift their hands toward the stage",
  focal: [45, 40],
  mood: "energy",
  event: "inwas",
  use: "gallery",
  why: "Many hands, one direction.",
  placeholder: "data:image/webp;base64,UklGRqIAAABXRUJQVlA4IJYAAABQBACdASoUAAsAPu1iqU2ppaQiMAgBMB2JQBXHi9/gDySlCeZKYR9RcZzAAP6qU5+BZMzh/r5lI2rLHr2DbONCJQjfVYJH6XQGMX6tM13ghQ+QKGlPFXDBlEYCHee4yHa5tXdh5j4/m2CuohRPo/jf2pQlEbMqPvMqglAkycILVPpLsQwGCrJFeCi9D+MNssmjgDqK4AA=",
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
export const GALLERY_INWAS: readonly Photo[] = [youngMenSinging, handOnHeart, reachingUp, violinist, bandAndJoy, handsRaised, handOnHeartReaching, whiteBanners, goldWall, eyesClosed, iridescentBanner, purpleBanner, hallFromBack, joyfulWorshippers, listening, prayingHands, armsWide, handOnChest, stolePrayer, purpleScarf, purpleGoldFlags, singingTogether, fullHall, crowdHandsUp, band, singingEyesClosed, prayerHandsPurple, tambourine, reachingOut, kneelingPrayer, openHand];
export const GALLERY_GRADUATION: readonly Photo[] = [rowsOfGraduates, certificateGoldHat, certificateSmile, embrace, handshake, armsOpen, graduatesLookingUp, seatedInTheHall, singers, hallFromGallery, prayer, handsRaisedRow, joy, worshipWide, celebrate];
