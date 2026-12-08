/**
 * Where a visitor is probably giving from, guessed from the browser's time zone and language, only to put the
 * accounts in their currency first. Nothing is stored or sent anywhere, and every account is always shown.
 */
export type Region = 'ng' | 'us' | 'uk' | 'eu' | 'other';

export const REGIONS: { id: Region; label: string; accounts: string[] }[] = [
  // Account ids from BANK_ACCOUNTS (src/data/churchData.ts), in the order to show them
  { id: 'ng', label: 'Nigeria', accounts: ['gtbank-ngn', 'ecobank-ngn'] },
  { id: 'us', label: 'United States', accounts: ['zelle-us', 'gtbank-usd'] },
  { id: 'uk', label: 'United Kingdom', accounts: ['paypal-uk', 'gtbank-gbp'] },
  { id: 'eu', label: 'Europe', accounts: ['gtbank-eur'] },
  { id: 'other', label: 'Elsewhere', accounts: ['gtbank-usd'] },
];

// Euro-area time zones (the countries that use the euro); other European zones fall to "Elsewhere"
const EURO_ZONES =
  /^Europe\/(Amsterdam|Athens|Berlin|Bratislava|Brussels|Dublin|Helsinki|Lisbon|Ljubljana|Luxembourg|Madrid|Malta|Monaco|Paris|Riga|Rome|San_Marino|Tallinn|Vatican|Vienna|Vilnius|Zagreb|Andorra|Busingen)$|^Atlantic\/(Madeira|Canary|Azores)$/;

export function guessRegion(): Region {
  let zone = '';
  let lang = '';
  try {
    zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    lang = navigator.language || '';
  } catch {
    return 'ng';
  }
  if (zone === 'Africa/Lagos' || /-NG$/i.test(lang)) return 'ng';
  if (/^(Europe\/London|Europe\/Belfast|Europe\/Guernsey|Europe\/Isle_of_Man|Europe\/Jersey)$/.test(zone)) return 'uk';
  if (EURO_ZONES.test(zone)) return 'eu';
  if (/^America\/(New_York|Chicago|Denver|Phoenix|Los_Angeles|Anchorage|Detroit|Boise|Indiana|Kentucky|North_Dakota|Juneau|Sitka|Metlakatla|Yakutat|Nome|Adak|Menominee)/.test(zone) || zone === 'Pacific/Honolulu') {
    return 'us';
  }
  return 'other';
}
