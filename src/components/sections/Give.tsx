import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Download, Mail, ShieldCheck } from 'lucide-react';
import { ACCOUNT_NAME, BANK_ACCOUNTS } from '../../data/churchData';
import { handsRaised, seatedInTheHall } from '../../data/photos';
import { SITE } from '../../data/site';
import { track } from '../../lib/analytics';
import { REGIONS, guessRegion, type Region } from '../../lib/region';
import type { GivingAccount } from '../../types';
import { LogoMark } from '../ui/Logo';
import { Photo } from '../ui/Photo';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { ActMark } from '../ui/Vessel';

const GROUPS: { id: GivingAccount['group']; title: string; intro: string }[] = [
  { id: 'naira', title: 'Naira', intro: 'For transfers within Nigeria.' },
  {
    id: 'international',
    title: 'International',
    intro: `For giving from outside Nigeria. Zelle and PayPal need only an email address. For a bank transfer your bank may ask for a SWIFT code: email ${SITE.emails.primary} and we will send it.`,
  },
];

/**
 * What each giving email is for, shown with it, so nobody writes to a payment address expecting a reply.
 * (The addresses themselves live in src/data/churchData.ts and are not changed here.)
 */
const EMAIL_PURPOSE: Record<string, string> = {
  'paypal-uk': 'PayPal email, for gifts only',
  'zelle-us': 'Zelle email, for gifts only',
};

/** Bank-transfer currencies other than naira: a foreign bank usually needs more than the account number */
const WIRE_IDS = new Set(['gtbank-usd', 'gtbank-eur', 'gtbank-gbp']);

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers: copy through a temporary text field
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    const ok = document.execCommand('copy');
    field.remove();
    return ok;
  }
}

/** Copy, with two moments: the light pours across the row (1.2 s), the button says Copied a little longer. */
function useCopy(value: string, what: string) {
  const [copied, setCopied] = useState(false);
  const [pour, setPour] = useState(false);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);
  const copy = async () => {
    if (!(await copyText(value))) return;
    track('give_copy', { account: what });
    timers.current.forEach(window.clearTimeout);
    setCopied(true);
    setPour(true);
    timers.current = [window.setTimeout(() => setPour(false), 1200), window.setTimeout(() => setCopied(false), 2500)];
  };
  return { copied, pour, copy };
}

/** A ten-digit account number in groups (3005 278 132) so it can be read and said aloud; copying keeps it whole. */
function Digits({ value }: { value: string }) {
  if (!/^\d{10}$/.test(value)) return <>{value}</>;
  const groups = [value.slice(0, 4), value.slice(4, 7), value.slice(7)];
  return (
    <span className="whitespace-nowrap">
      {/* Read out as one number; shown in groups */}
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {groups.map((g, i) => (
          <span key={i} className={i ? 'ml-[0.28em]' : ''}>
            {g}
          </span>
        ))}
      </span>
    </span>
  );
}

function CopyButton({ copied, onCopy, label, compact = false }: { copied: boolean; onCopy: () => void; label: string; compact?: boolean }) {
  return (
    <>
      <button
        type="button"
        onClick={onCopy}
        aria-label={copied ? `${label} copied` : `Copy ${label}`}
        className={`btn shrink-0 justify-center !px-0 ${compact ? '!min-h-11 w-[6.25rem] text-sm' : 'w-[6.25rem] text-sm sm:w-[7.25rem] sm:text-base'} ${copied ? 'btn-primary border border-transparent' : 'btn-secondary'}`}
      >
        {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
        {copied ? 'Copied' : 'Copy'}
      </button>
      <span role="status" className="sr-only">
        {copied ? `${label} copied` : ''}
      </span>
    </>
  );
}

/** The pour: a band of light sweeping across a row from a glowing leading edge, then fading (transform and opacity). */
function Pour({ on }: { on: boolean }) {
  return on ? <span aria-hidden="true" className="pour pointer-events-none absolute inset-0" /> : null;
}

/** A featured account: bank as heading, the number large and grouped, Copy beside it. */
function FeaturedRow({ account }: { account: GivingAccount }) {
  const { copied, pour, copy } = useCopy(account.value, account.id);
  const label = `${account.bankName} ${account.label} ${account.detailLabel.toLowerCase()}`;
  const isEmail = account.value.includes('@');
  return (
    <li className="@container relative overflow-hidden border-t border-line px-5 py-6 sm:px-8">
      <Pour on={pour} />
      {/* Phones: Copy sits beside the bank so the number has the whole width. Wider: Copy sits beside the number. */}
      <div className="relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 sm:gap-x-4">
        <h4 className="col-start-1 row-start-1 text-2xl sm:text-3xl">{account.bankName}</h4>
        <p className="col-start-1 row-start-2 mt-1 text-sm font-bold uppercase tracking-[0.12em] text-accent sm:col-start-2 sm:row-start-1 sm:mt-0 sm:text-right">
          {account.label}
        </p>
        <p className="col-span-2 row-start-3 mt-4 text-sm text-fg-muted sm:row-start-2">{EMAIL_PURPOSE[account.id] ?? account.detailLabel}</p>
        <p
          className={`col-span-2 row-start-4 mt-1 min-w-0 font-bold tabular-nums text-fg-strong sm:col-span-1 sm:row-start-3 ${
            isEmail
              ? 'text-[0.9375rem] [overflow-wrap:anywhere] sm:text-xl'
              : 'font-heading text-[clamp(1.75rem,9cqi,2.5rem)] font-medium tracking-[0.03em] sm:text-[clamp(1.25rem,7cqi,3rem)]'
          }`}
        >
          {isEmail ? (
            <>
              {account.value.split('@')[0]}
              <wbr />@{account.value.split('@')[1]}
            </>
          ) : (
            <Digits value={account.value} />
          )}
        </p>
        <div className="col-start-2 row-span-2 row-start-1 sm:row-span-1 sm:row-start-3 sm:self-end">
          <CopyButton copied={copied} onCopy={copy} label={label} />
        </div>
      </div>
    </li>
  );
}

/** A compact reference row for "Other accounts". */
function LedgerRow({ account }: { account: GivingAccount }) {
  const { copied, pour, copy } = useCopy(account.value, account.id);
  const label = `${account.bankName} ${account.label} ${account.detailLabel.toLowerCase()}`;
  const isEmail = account.value.includes('@');
  return (
    <li className="relative overflow-hidden border-t rule px-4 py-3.5 first:border-t-0 sm:px-6">
      <Pour on={pour} />
      <div className="relative flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm text-fg">
            <span className="whitespace-nowrap font-bold text-fg-strong">{account.bankName}</span> · <span className="whitespace-nowrap">{account.label}</span>
            {EMAIL_PURPOSE[account.id] && <span className="block text-fg-muted">{EMAIL_PURPOSE[account.id]}</span>}
          </p>
          <p className={`mt-0.5 font-bold tabular-nums text-fg-strong [overflow-wrap:anywhere] ${isEmail ? 'text-sm sm:text-base' : 'font-heading text-step-1 font-medium tracking-[0.04em]'}`}>
            {isEmail ? account.value : <Digits value={account.value} />}
          </p>
        </div>
        <CopyButton copied={copied} onCopy={copy} label={label} compact />
      </div>
    </li>
  );
}

/** The account name, with its own Copy: the field people most often get wrong. */
function AccountName() {
  const { copied, pour, copy } = useCopy(ACCOUNT_NAME, 'account-name');
  return (
    <div className="relative overflow-hidden px-5 pb-6 sm:px-8">
      <Pour on={pour} />
      <p className="relative text-sm text-fg-muted">Account name (the same for every account)</p>
      <div className="relative mt-1 flex items-end justify-between gap-3">
        <p className="min-w-0 pr-2 font-heading text-base font-medium leading-tight text-fg-strong tracking-[0.02em] sm:pr-4 sm:text-2xl lg:text-lg xl:text-xl">{ACCOUNT_NAME}</p>
        <CopyButton copied={copied} onCopy={copy} label="Account name" />
      </div>
    </div>
  );
}

/** "Giving from": guessed from the time zone after the page loads; the visitor can change it. Not stored. */
function useRegion() {
  const [region, setRegionState] = useState<Region>('ng');
  const [guessed, setGuessed] = useState(false);
  useEffect(() => {
    setRegionState(guessRegion());
    setGuessed(true);
  }, []);
  const setRegion = (r: Region) => {
    setRegionState(r);
    setGuessed(false);
  };
  return { region, setRegion, guessed };
}

export function Give() {
  const { region, setRegion, guessed } = useRegion();
  const current = REGIONS.find((r) => r.id === region)!;
  const yours = current.accounts.map((id) => BANK_ACCOUNTS.find((a) => a.id === id)).filter((a): a is GivingAccount => !!a);
  const featured = new Set(current.accounts);
  const wires = yours.filter((a) => WIRE_IDS.has(a.id));
  const hasWire = wires.length > 0;
  const wireCurrencies = wires.map((a) => a.id.slice(-3).toUpperCase()).join('/');

  return (
    <section id="give" aria-labelledby="give-title" className="theme-paper section-y has-act scroll-mt-16">
      {/* Movement III of the page (docs/origin.md): full, running over; giving is the pouring out */}
      <div className="container-x act-band">
        <ActMark n="III" words="Poured out." level={1} spill />
      </div>
      {/* Phones: heading, then the accounts straight away, then the safety note, then every account.
          Large screens: the words in a sticky column on the left, the accounts on the right. */}
      <div className="container-x flex flex-col gap-12 lg:grid lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-x-20 lg:gap-y-0">
        <div className="max-lg:contents lg:sticky lg:top-28 lg:self-start">
          <Reveal className="order-1">
            <SectionHeading
              id="give-title"
              medium
              title={
                <>
                  Support the <em>ministry</em>
                </>
              }
            >
              <p>Thank you for giving. Your tithes, offerings and gifts help us gather, teach and care for people in Jos and beyond.</p>
            </SectionHeading>
          </Reveal>

          {/* Large screens: poured out, a moment of worship beside the words */}
          <Reveal className="order-3 hidden lg:mt-10 lg:block">
            <div className="frame aspect-[4/3] overflow-hidden rounded-panel">
              <Photo photo={handsRaised} focal={[68, 40]} sizes="26rem" className="h-full w-full object-cover" />
            </div>
          </Reveal>

          <Reveal className="order-3 border-t rule pt-8 lg:mt-10">
            <div className="flex gap-4">
              <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
              <div className="space-y-3">
                <p className="font-bold text-fg-strong">
                  We never ask for money by direct message. If someone does, please don't send anything, and let us know.
                </p>
                <p className="text-fg">
                  To confirm a gift or ask for a receipt, email{' '}
                  <a href={`mailto:${SITE.emails.primary}?subject=${encodeURIComponent('Gift confirmation')}`} className="link-quiet">
                    {SITE.emails.primary}
                  </a>{' '}
                  with your name, the amount, the date and the account you used.
                </p>
              </div>
            </div>
            <a href={encodeURI(SITE.downloads.givingDetails)} download="new-wine-giving-details.jpg" className="btn btn-secondary mt-7">
              <Download className="h-4 w-4" aria-hidden="true" />
              Save giving details as an image
            </a>
          </Reveal>
        </div>

        <div className="min-w-0 max-lg:contents">
          {/* Your currency first */}
          <Reveal className="order-2">
            <fieldset className="min-w-0">
              <legend className="text-sm font-bold uppercase tracking-[0.14em] text-fg-muted">Giving from</legend>
              <div className="-mx-5 mt-2 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] [mask-image:linear-gradient(to_right,black_82%,transparent)] sm:[mask-image:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:mt-3 sm:px-0 sm:py-0">
                {REGIONS.map((r) => (
                  <label key={r.id} className="shrink-0 cursor-pointer">
                    <input
                      type="radio"
                      name="give-region"
                      value={r.id}
                      checked={region === r.id}
                      onChange={() => setRegion(r.id)}
                      className="peer sr-only"
                    />
                    <span className="inline-flex min-h-11 items-center rounded-full border border-line-strong px-4 text-sm font-bold text-fg transition-colors peer-checked:border-ink-900 peer-checked:bg-ink-900 peer-checked:text-ivory-50 peer-checked:shadow-[inset_0_0_0_2px_#120613,inset_0_0_0_3px_#e6bf8f] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-plum-3">
                      {r.label}
                    </span>
                  </label>
                ))}
              </div>
              <p className="mt-3 min-h-5 text-sm text-fg-muted">{guessed ? "Picked from your time zone. Choose another if it's not right." : ''}</p>
            </fieldset>

            {/* The one elevated object in the section */}
            <div className="theme-dark light relative mt-6 overflow-hidden rounded-card shadow-[var(--shadow-e4)]">
              <h3 className="px-5 pb-5 pt-6 text-2xl sm:px-8 sm:pt-8 sm:text-3xl">
                For giving from {current.id === 'other' ? 'anywhere' : current.label}
              </h3>
              <AccountName />
              <ul>
                {yours.map((account) => (
                  <FeaturedRow key={`${region}-${account.id}`} account={account} />
                ))}
              </ul>
              {hasWire && (
                <p className="border-t border-line px-5 py-5 text-sm text-fg sm:px-8">
                  Sending by bank transfer from outside Nigeria? Your bank may ask for a SWIFT code. Email{' '}
                  <a href={`mailto:${SITE.emails.primary}?subject=${encodeURIComponent(`SWIFT details for GTBank ${wireCurrencies}`)}`} className="link-quiet text-fg-strong">
                    {SITE.emails.primary}
                  </a>{' '}
                  and we will send the full transfer details.
                </p>
              )}
            </div>
          </Reveal>

          {/* Every other account, each shown once on the page: the ones above are not repeated here */}
          <div className="order-4 space-y-8 lg:mt-16">
            <Reveal>
              <h3 className="text-step-2">Other accounts</h3>
            </Reveal>
            {GROUPS.filter((group) => BANK_ACCOUNTS.some((a) => a.group === group.id && !featured.has(a.id))).map((group) => (
              <Reveal key={group.id}>
                <div>
                  <h4 className="text-xl sm:text-2xl">{group.title}</h4>
                  <p className="mt-1 max-w-[56ch] text-sm text-fg">{group.intro}</p>
                </div>
                <ul className="surface-2 mt-3 overflow-hidden">
                  {BANK_ACCOUNTS.filter((a) => a.group === group.id && !featured.has(a.id)).map((account) => (
                    <LedgerRow key={account.id} account={account} />
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Partner With Us: a dark inset so the appeal stands apart from the account details */}
      <div className="container-x mt-20 md:mt-28">
        <Reveal>
          <article aria-labelledby="partner-title" className="theme-plum grid overflow-hidden rounded-card shadow-[var(--shadow-e3)] lg:grid-cols-[1.1fr_1fr]">
            <div className="relative min-h-60">
              <Photo
              blur={false}
                photo={seatedInTheHall}
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="p-7 sm:p-12">
              <LogoMark size={52} />
              <p className="eyebrow mt-6">Partner with us</p>
              <h3 id="partner-title" className="mt-4 text-4xl sm:text-5xl">
                Help us <em>finish</em> the house
              </h3>
              <div className="mt-5 space-y-4 text-fg">
                <p>
                  By God's grace, the main building of the Newwine Nexus Centre is complete. The inside is still being
                  furnished, so that the halls and rooms are ready for everyone who comes through the doors.
                </p>
                <p>
                  If you would like to be part of this, you can give through any of the accounts above. Thank you for standing
                  with us.
                </p>
              </div>
              <a href={`mailto:${SITE.emails.primary}?subject=${encodeURIComponent('Partnering with New Wine')}`} className="btn btn-secondary mt-8">
                <Mail className="h-4 w-4" aria-hidden="true" />
                Talk to us about partnering
              </a>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
