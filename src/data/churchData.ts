import { ChurchEvent, Sermon, BankAccount, PropheticDeclaration } from '../types';

export const CHURCH_EVENTS: ChurchEvent[] = [
  {
    id: 'sots',
    title: 'School of the Spirit (SOTS)',
    frequency: 'Every Monday',
    timing: 'Weekly Gathering',
    venue: 'Newwine Nexus Centre, Off Government House Roundabout – Bukuru New Express Road, Little Rayfield, Jos, Plateau State, Nigeria.',
    type: 'weekly',
    icon: 'Flame',
    description: 'Our primary apostolic and prophetic equipping gathering for believers looking to grow deep in the things of the Spirit.'
  },
  {
    id: 'midnight-watch',
    title: 'Midnight Watch',
    frequency: 'Every Tuesday & Wednesday',
    timing: '11:00 PM',
    venue: 'Online via Zoom',
    type: 'weekly',
    icon: 'Moon',
    description: 'A critical corporate intercessory and prophetic watch holding the portals of the night.',
    link: 'https://us02web.zoom.us/j/4493997238?pwd=N2p2eXl3ZUFGdUpXS2k1dXUwZHNJZz09',
    passcode: 'WATCH'
  },
  {
    id: 'prayer-surges',
    title: 'Prayer Surges',
    frequency: 'Monthly',
    timing: 'Special Gatherings',
    venue: 'Newwine Nexus Centre, Off Government House Roundabout – Bukuru New Express Road, Little Rayfield, Jos, Plateau State, Nigeria.',
    type: 'monthly',
    icon: 'Waves',
    description: 'An intense, focused atmosphere of prayer, prophetic song, and heavy apostolic presence.'
  },
  {
    id: 'healing-streams',
    title: 'Healing Streams',
    frequency: 'Bi-annual (February & September)',
    timing: 'Special Healing School',
    venue: 'Newwine Nexus Centre, Off Government House Roundabout – Bukuru New Express Road, Little Rayfield, Jos, Plateau State, Nigeria.',
    type: 'bi-annual',
    icon: 'HeartPulse',
    description: 'A dedicated season of faith, divine healing, miracle restoration, and training on healing ministries.'
  },
  {
    id: 'i-nwas',
    title: 'International New Wine Apostolic Summit (I-NWAS)',
    frequency: 'August Annually',
    timing: 'Annual Convocation',
    venue: 'Newwine Nexus Centre, Off Government House Roundabout – Bukuru New Express Road, Little Rayfield, Jos, Plateau State, Nigeria.',
    type: 'annual',
    icon: 'Crown',
    description: 'The annual global apostolic gathering drawing apostolic fathers, prophetic voices, and hungry believers from across the globe.'
  }
];

export const SERMONS: Sermon[] = [
  {
    id: 'sermon-1',
    title: 'Trading Floors in the Spirit',
    date: 'Jan 14, 2024',
    preacher: 'Apostle Babs Adewunmi',
    youtubeUrl: 'https://youtu.be/BfkjnxHoaCI',
    thumbnailUrl: 'https://img.youtube.com/vi/BfkjnxHoaCI/mqdefault.jpg',
    description: 'Deep revelatory teaching on spiritual commerce, altars, and cosmic alignments of priestly service.'
  },
  {
    id: 'sermon-2',
    title: 'The Power Of Prayer',
    date: 'Jan 07, 2024',
    preacher: 'Apostle Babs Adewunmi',
    youtubeUrl: 'https://youtu.be/HeK4pi9UJds',
    thumbnailUrl: 'https://img.youtube.com/vi/HeK4pi9UJds/mqdefault.jpg',
    description: 'Understanding prayer as a dimension-shifting engine that aligns human history with divine counsel.'
  },
  {
    id: 'sermon-3',
    title: 'Understanding Grace',
    date: 'Dec 31, 2023',
    preacher: 'Apostle Babs Adewunmi',
    youtubeUrl: 'https://youtu.be/arUzp_nTT1c',
    thumbnailUrl: 'https://img.youtube.com/vi/arUzp_nTT1c/mqdefault.jpg',
    description: 'Transitioning from struggling labor into the grace mandate that empowers the believers supernatural life.'
  },
  {
    id: 'sermon-4',
    title: 'The Anointing Within',
    date: 'Dec 24, 2023',
    preacher: 'Apostle Babs Adewunmi',
    youtubeUrl: 'https://youtu.be/GZspjZ7i-p0',
    thumbnailUrl: 'https://img.youtube.com/vi/GZspjZ7i-p0/mqdefault.jpg',
    description: 'Unlocking the internal resident dynamic of the Holy Spirit to govern your day-to-day encounters.'
  },
  {
    id: 'sermon-5',
    title: 'Walking in Victory',
    date: 'Dec 17, 2023',
    preacher: 'Apostle Babs Adewunmi',
    youtubeUrl: 'https://www.youtube.com/live/DftCov46sJM',
    thumbnailUrl: 'https://img.youtube.com/vi/DftCov46sJM/mqdefault.jpg',
    description: 'The triumphant posture of the church in the midst of dark planetary shifts and global shaking.'
  },
  {
    id: 'sermon-6',
    title: 'Divine Encounters',
    date: 'Dec 10, 2023',
    preacher: 'Apostle Babs Adewunmi',
    youtubeUrl: 'https://youtu.be/gZeXk9n5PFA',
    thumbnailUrl: 'https://img.youtube.com/vi/gZeXk9n5PFA/mqdefault.jpg',
    description: 'How to position your heart and portal spaces for physical and spiritual angelic visitations.'
  }
];

export const BANK_ACCOUNTS: BankAccount[] = [
  {
    id: 'gtb-naira',
    bankName: 'Guaranty Trust Bank (GTBank)',
    accountName: 'NEW WINE KINGDOM APOSTOLIC MINISTRIES',
    accountNumber: '3005278132',
    currency: 'NGN (Naira)',
    note: 'Local Naira Transfers & Tithes / Offerings'
  },
  {
    id: 'ecobank-naira',
    bankName: 'EcoBank',
    accountName: 'NEW WINE KINGDOM APOSTOLIC MINISTRIES',
    accountNumber: '1230222759',
    currency: 'NGN (Naira)',
    note: 'Local Naira Transfers & Ministry Support'
  },
  {
    id: 'gtb-usd',
    bankName: 'Guaranty Trust Bank (GTBank)',
    accountName: 'NEW WINE KINGDOM APOSTOLIC MINISTRIES',
    accountNumber: '3005307586',
    currency: 'USD (United States Dollar)',
    note: 'Domiciliary Account for USD Transfers'
  },
  {
    id: 'gtb-eur',
    bankName: 'Guaranty Trust Bank (GTBank)',
    accountName: 'NEW WINE KINGDOM APOSTOLIC MINISTRIES',
    accountNumber: '3005278235',
    currency: 'EUR (Euro)',
    note: 'Domiciliary Account for EUR Transfers'
  },
  {
    id: 'gtb-gbp',
    bankName: 'Guaranty Trust Bank (GTBank)',
    accountName: 'NEW WINE KINGDOM APOSTOLIC MINISTRIES',
    accountNumber: '3005278259',
    currency: 'GBP (British Pound)',
    note: 'Domiciliary Account for GBP Transfers'
  },
  {
    id: 'paypal-uk',
    bankName: 'PayPal (UK)',
    accountName: 'NEW WINE KINGDOM APOSTOLIC MINISTRIES',
    accountNumber: 'Newwinenexus44@gmail.com',
    currency: 'PayPal (UK)',
    note: 'International Giving via PayPal (UK)'
  },
  {
    id: 'zelle-us',
    bankName: 'Zelle (US)',
    accountName: 'NEW WINE KINGDOM APOSTOLIC MINISTRIES',
    accountNumber: 'newwineschoolofthespiritusa@gmail.com',
    currency: 'Zelle (US)',
    note: 'United States Giving via Zelle'
  }
];

export const PROPHETIC_DECLARATIONS: PropheticDeclaration[] = [
  {
    id: 'declaration-1',
    title: 'Shift in Dimensions',
    content: 'There is an acceleration of time coming. What used to take years will now manifest in months. The veil between heaven and earth is thinning for those who seek the secret place.',
    year: '2024'
  },
  {
    id: 'declaration-2',
    title: 'Divine Outpouring',
    content: 'I see a wave of creativity hitting the youth. New songs, new sounds, and new inventions that will solve global crises will emerge from this house as you prioritize My presence.',
    year: '2024'
  },
  {
    id: 'declaration-3',
    title: 'The Reapers\' Call',
    content: 'The harvest is no longer in the distance; it is at your door. I am releasing a fresh anointing for bold evangelism. Signs and wonders will follow your \'yes\' to the streets.',
    year: '2024'
  }
];

export const CONTACTS = {
  emails: {
    primary: 'newwinesots@gmail.com',
    alternative: 'info@newwinesots.org'
  },
  phones: {
    enquiries: '+234 806 557 0604',
    outsideJos: '+234 810 193 8603',
    abujaOffice: '+234 803 214 8453',
    abujaAlt: '+234 803 358 9532',
    generalHotline: '0815 765 7776'
  },
  locations: {
    venue: 'Newwine Nexus Centre, Off Government House Roundabout – Bukuru New Express Road, Little Rayfield, Jos, Plateau State, Nigeria.',
    landProperty: '6 plots of land at Newwine Nexus Centre, Off Government House Roundabout – Bukuru New Express Road, Little Rayfield, Jos (Acquired for 15 million Naira).'
  },
  socials: {
    telegram: 'https://t.me/newwinesots',
    waystream: 'https://app.waystream.io/newwinesots',
    youtube: 'https://www.youtube.com/channel/UCv6NRsMslWfI-1jhFy5NF-g/',
    blog: 'https://newineapp.wordpress.com/',
    zoom: 'https://us02web.zoom.us/j/4493997238?pwd=N2p2eXl3ZUFGdUpXS2k1dXUwZHNJZz09'
  }
};
