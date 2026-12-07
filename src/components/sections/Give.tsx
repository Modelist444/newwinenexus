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
        className={`btn shrink-0 !px-4 ${copied ? 'bg-lilac-200 text-night-950' : 'btn-secondary'}`}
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

function AccountCard({ account }: { account: GivingAccount }) {
  const copyLabel = `${account.bankName} ${account.label} ${account.detailLabel.toLowerCase()}`;
  return (
    <article className="card flex h-full flex-col p-5 sm:p-6">
      <h4 className="font-heading text-xl font-medium text-lilac-100">{account.bankName}</h4>
      <p className="mt-1 text-sm font-bold text-lilac-300">{account.label}</p>
      <p className="mt-5 text-sm text-mauve-300">{account.detailLabel}</p>
      <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
        <p className="min-w-0 break-all font-body text-lg font-bold tracking-wide text-lilac-100 tabular-nums sm:text-xl">{account.value}</p>
        <CopyButton value={account.value} label={copyLabel} />
      </div>
    </article>
  );
}

export function Give() {
  return (
    <section id="give" aria-labelledby="give-title" className="scroll-mt-20 bg-night-950/70 px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading id="give-title" eyebrow="Give" title="Support the ministry">
            <p>Thank you for giving. Your tithes, offerings and gifts help us gather, teach and care for people in Jos and beyond.</p>
          </SectionHeading>
        </Reveal>

        <Reveal>
          <p className="panel mt-8 px-5 py-4 text-lilac-100">
            All accounts are in the name of <strong className="font-bold tracking-wide">{ACCOUNT_NAME}</strong>
          </p>
        </Reveal>

        {GROUPS.map((group) => {
          const accounts = BANK_ACCOUNTS.filter((a) => a.group === group.id);
          return (
            <div key={group.id} className="mt-12">
              <Reveal>
                <h3 className="font-heading text-2xl font-medium text-lilac-100 sm:text-3xl">{group.title}</h3>
                <p className="mt-1 text-mauve-300">{group.intro}</p>
              </Reveal>
              <ul className={`mt-5 grid gap-5 sm:grid-cols-2 ${group.id === 'international' ? 'lg:grid-cols-6' : ''}`}>
                {accounts.map((account) => (
                  <li
                    key={account.id}
                    className={group.id === 'international' ? (account.detailLabel === 'Account number' ? 'lg:col-span-2' : account.id === 'zelle-us' ? 'sm:col-span-2 lg:col-span-3' : 'lg:col-span-3') : ''}
                  >
                    <AccountCard account={account} />
                  </li>
                ))}
              </ul>
            </div>
          );
        })}

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className="panel flex h-full gap-4 p-5 sm:p-6">
              <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-lilac-300" aria-hidden="true" />
              <div className="space-y-3 text-mauve-300 leading-relaxed">
                <p>
                  To confirm a gift or ask for a receipt, email{' '}
                  <a href={`mailto:${SITE.emails.primary}?subject=${encodeURIComponent('Gift confirmation')}`} className="font-bold text-lilac-200 underline underline-offset-4">
                    {SITE.emails.primary}
                  </a>{' '}
                  with your name, the amount, the date and the account you used.
                </p>
                <p className="text-lilac-100">
                  We never ask for money by direct message. If someone does, please don't send anything, and let us know.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="h-full">
            <div className="panel flex h-full flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
              <p className="text-mauve-300 leading-relaxed">Prefer an image? Save all the giving details to your phone.</p>
              <a href={encodeURI(SITE.downloads.givingDetails)} download="new-wine-giving-details.jpg" className="btn btn-secondary">
                <Download className="h-4 w-4" aria-hidden="true" />
                Download giving details
              </a>
            </div>
          </Reveal>
        </div>

        {/* Partner With Us */}
        <Reveal>
          <article aria-labelledby="partner-title" className="card mt-16 grid overflow-hidden lg:grid-cols-2">
            <img
              src="/nexuspic1.jpeg"
              alt="The Newwine Nexus Centre building in Little Rayfield, Jos"
              width={1000}
              height={550}
              loading="lazy"
              decoding="async"
              className="h-full min-h-56 w-full object-cover"
            />
            <div className="p-6 sm:p-10">
              <p className="eyebrow">Partner with us</p>
              <h3 id="partner-title" className="mt-3 font-heading text-3xl font-medium text-lilac-100 sm:text-4xl">
                Help us finish the house
              </h3>
              <div className="mt-4 space-y-4 text-mauve-300 leading-relaxed">
                <p>
                  By God's grace, the Newwine Nexus Centre building is complete. We are now building more and finishing the
                  inside, furnishing the halls and rooms so they are ready for everyone who comes through the doors.
                </p>
                <p>
                  If you would like to be part of this, you can give through any of the accounts above. Thank you for standing
                  with us.
                </p>
              </div>
              <a href={`mailto:${SITE.emails.primary}?subject=${encodeURIComponent('Partnering with New Wine')}`} className="btn btn-secondary mt-6">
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
