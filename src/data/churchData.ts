import type { BankAccount } from '../types';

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
    venue: 'Newwine Nexus Centre, Off Government House Roundabout – Bukuru New Express Road, Little Rayfield, Jos, Plateau State, Nigeria.'
  },
  socials: {
    telegram: 'https://t.me/newwinesots',
    waystream: 'https://app.waystream.io/newwinesots',
    youtube: 'https://www.youtube.com/@NewWineSchooloftheSpirit',
    blog: 'https://newineapp.wordpress.com/'
  }
};
