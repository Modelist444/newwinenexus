import type { GivingAccount } from '../types';

/** The one account name used for every account below. */
export const ACCOUNT_NAME = 'NEW WINE KINGDOM APOSTOLIC MINISTRIES';

/**
 * Giving accounts, exactly as on public/Giving.jpg. Only change these with values confirmed by the
 * ministry, and check them against the giving image.
 */
export const BANK_ACCOUNTS: GivingAccount[] = [
  { id: 'gtbank-ngn', group: 'naira', bankName: 'Guaranty Trust Bank', label: 'Naira (NGN)', detailLabel: 'Account number', value: '3005278132' },
  { id: 'ecobank-ngn', group: 'naira', bankName: 'Ecobank', label: 'Naira (NGN)', detailLabel: 'Account number', value: '1230222759' },
  { id: 'gtbank-usd', group: 'international', bankName: 'Guaranty Trust Bank', label: 'US Dollar (USD)', detailLabel: 'Account number', value: '3005307586' },
  { id: 'gtbank-eur', group: 'international', bankName: 'Guaranty Trust Bank', label: 'Euro (EUR)', detailLabel: 'Account number', value: '3005278235' },
  { id: 'gtbank-gbp', group: 'international', bankName: 'Guaranty Trust Bank', label: 'British Pound (GBP)', detailLabel: 'Account number', value: '3005278259' },
  { id: 'paypal-uk', group: 'international', bankName: 'PayPal (UK)', label: 'PayPal', detailLabel: 'PayPal email', value: 'Newwinenexus44@gmail.com' },
  { id: 'zelle-us', group: 'international', bankName: 'Zelle (US)', label: 'Zelle', detailLabel: 'Zelle email', value: 'newwineschoolofthespiritusa@gmail.com' },
];

export const CONTACTS = {
  emails: {
    primary: 'newwinesots@gmail.com',
    alternative: 'newwinesots@gmail.com'
  },
  phones: {
    enquiries: '+234 806 557 0604',
    outsideJos: '+234 810 193 8603',
    abujaOffice: '+234 803 214 8453',
    abujaAlt: '+234 803 358 9532',
    generalHotline: '0815 765 7776'
  },
  locations: {
    venue: 'Newwine Nexus Centre, Opposite New Government House, Rayfield, Jos, Nigeria.'
  },
  socials: {
    telegram: 'https://t.me/newwinesots',
    waystream: 'https://app.waystream.io/newwinesots',
    youtube: 'https://www.youtube.com/@NewWineSchooloftheSpirit',
    facebook: 'https://www.facebook.com/holyspiritagency/',
    blog: 'https://newineapp.wordpress.com/'
  }
};
