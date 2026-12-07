import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Download, Mail, ShieldCheck } from 'lucide-react';
import { ACCOUNT_NAME, BANK_ACCOUNTS } from '../../data/churchData';
import { SITE } from '../../data/site';
import type { GivingAccount } from '../../types';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const GROUPS: { id: GivingAccount['group']; title: string; intro: string }[] = [
  { id: 'naira', title: 'Naira', intro: 'For transfers within Nigeria.' },
  { id: 'international', title: 'International', intro: 'For giving from outside Nigeria.' },
];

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

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onCopy = async () => {
    if (!(await copyText(value))) return;
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2500);
  };

  return (
    <>
      <button
        type="button"
        onClick={onCopy}
        aria-label={copied ? `${label} copied` : `Copy ${label}`}
        className={`btn shrink-0 !min-w-[6.5rem] !px-4 ${copied ? 'btn-primary' : 'btn-secondary'}`}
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

/** One account as a ledger row: bank as heading, the number large and easy to read. */
function AccountRow({ account }: { account: GivingAccount }) {
  const copyLabel = `${account.bankName} ${account.label} ${account.detailLabel.toLowerCase()}`;
  const isEmail = account.value.includes('@');
  return (
    <li className="border-t rule px-5 py-6 first:border-t-0 sm:px-8">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <h4 className="text-xl sm:text-2xl">{account.bankName}</h4>
        <p className="text-sm font-bold uppercase tracking-[0.12em] text-accent">{account.label}</p>
      </div>
      <p className="mt-4 text-sm text-fg-muted">{account.detailLabel}</p>
      <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
        <p
          className={`min-w-0 font-bold tabular-nums text-fg-strong [overflow-wrap:anywhere] ${
            isEmail ? 'text-base sm:text-xl' : 'font-heading text-[1.625rem] font-medium tracking-[0.05em] min-[400px]:text-[1.875rem] sm:text-4xl'
          }`}
        >
          {isEmail ? (
            <>
              {account.value.split('@')[0]}
              <wbr />@{account.value.split('@')[1]}
            </>
          ) : (
            account.value
          )}
        </p>
        <CopyButton value={account.value} label={copyLabel} />
      </div>
    </li>
  );
}

export function Give() {
  return (
    <section id="give" aria-labelledby="give-title" className="theme-paper section-y scroll-mt-16">
      <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-20">
        {/* Left: why, who the accounts belong to, and how we keep giving safe */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <SectionHeading
              id="give-title"
              eyebrow="Give"
              title={
                <>
                  Support the <em>ministry</em>
                </>
              }
            >
              <p>Thank you for giving. Your tithes, offerings and gifts help us gather, teach and care for people in Jos and beyond.</p>
            </SectionHeading>
          </Reveal>

          <Reveal className="mt-10">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-fg-muted">Account name, for every account</p>
            <p className="mt-2 font-heading text-2xl font-medium leading-tight text-fg-strong sm:text-3xl">{ACCOUNT_NAME}</p>
          </Reveal>

          <Reveal className="mt-10 border-t rule pt-8">
            <div className="flex gap-4">
              <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
              <div className="space-y-3">
                <p className="font-bold text-fg-strong">
                  We never ask for money by direct message. If someone does, please don't send anything, and let us know.
                </p>
                <p className="text-fg-muted">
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

        {/* Right: the accounts, grouped */}
        <div className="space-y-12">
          {GROUPS.map((group) => {
            const accounts = BANK_ACCOUNTS.filter((a) => a.group === group.id);
            return (
              <Reveal key={group.id}>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <h3 className="text-3xl sm:text-4xl">{group.title}</h3>
                  <p className="text-fg-muted">{group.intro}</p>
                </div>
                <ul className="surface-2 mt-5 overflow-hidden">
                  {accounts.map((account) => (
                    <AccountRow key={account.id} account={account} />
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Partner With Us: a dark inset so the appeal stands apart from the account details */}
      <div className="container-x mt-20 md:mt-28">
        <Reveal>
          <article aria-labelledby="partner-title" className="theme-plum grid overflow-hidden rounded-card shadow-[var(--shadow-e3)] lg:grid-cols-[1.1fr_1fr]">
            <img
              src="/nexuspic1.jpeg"
              alt="The Newwine Nexus Centre building in Rayfield, Jos"
              width={1000}
              height={550}
              loading="lazy"
              decoding="async"
              className="h-full min-h-60 w-full object-cover"
            />
            <div className="p-7 sm:p-12">
              <p className="eyebrow">Partner with us</p>
              <h3 id="partner-title" className="mt-4 text-4xl sm:text-5xl">
                Help us <em>finish</em> the house
              </h3>
              <div className="mt-5 space-y-4 text-fg">
                <p>
                  By God's grace, the Newwine Nexus Centre building is complete. We are now building more and finishing the
                  inside, furnishing the halls and rooms so they are ready for everyone who comes through the doors.
                </p>
                <p className="text-fg-muted">
                  If you would like to be part of this, you can give through any of the accounts above. Thank you for standing
                  with us.
                </p>
              </div>
              <a href={`mailto:${SITE.emails.primary}?subject=${encodeURIComponent('Partnering with New Wine')}`} className="btn btn-accent mt-8">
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
