import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react';
import { prayerHandsPurple } from '../../data/photos';
import { SITE, whatsappLink } from '../../data/site';
import { track } from '../../lib/analytics';
import { Photo } from '../ui/Photo';

const TOPICS = ['Prayer request', 'Question', 'Testimony', 'Planning a visit', 'Something else'] as const;

type Fields = { name: string; email: string; phone: string; topic: string; message: string };
const EMPTY: Fields = { name: '', email: '', phone: '', topic: TOPICS[0], message: '' };

/** The form can only really send when a Web3Forms key is configured in src/data/site.ts. */
const CAN_SEND = SITE.forms.web3formsAccessKey.trim().length > 0;

function messageText(f: Fields): string {
  return [
    f.message.trim(),
    '',
    `Name: ${f.name.trim()}`,
    `Email: ${f.email.trim()}`,
    f.phone.trim() ? `Phone: ${f.phone.trim()}` : '',
  ]
    .filter((line, i, all) => line || (i > 0 && all[i - 1]))
    .join('\n');
}

const subjectFor = (f: Fields) => `${f.topic} from ${f.name.trim() || 'the website'}`;

function mailtoHref(f: Fields): string {
  return `mailto:${SITE.emails.prayer}?subject=${encodeURIComponent(subjectFor(f))}&body=${encodeURIComponent(messageText(f))}`;
}

const inputClass =
  'mt-1.5 block min-h-12 w-full rounded-panel border border-ivory-300 bg-white px-4 py-3 text-base text-ink-900 shadow-[inset_0_1px_2px_rgb(18_6_19/0.06)] placeholder:text-dusk focus:border-plum-3';

function Label({ htmlFor, children, required }: { htmlFor: string; children: string; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-bold text-fg-strong">
      {children}
      {required ? (
        <span className="text-wine-500" aria-hidden="true">
          {' '}
          *
        </span>
      ) : (
        <span className="font-normal text-fg-muted"> (optional)</span>
      )}
    </label>
  );
}

export function PrayerForm() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const set = (key: keyof Fields) => (e: { target: { value: string } }) => setFields((f) => ({ ...f, [key]: e.target.value }));

  const isPrayer = fields.topic === TOPICS[0];
  const whatsapp = whatsappLink(`${subjectFor(fields)}\n\n${messageText(fields)}`);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    track('message_send', { via: CAN_SEND ? 'form' : 'email', topic: fields.topic });
    if (!CAN_SEND) {
      // No form service yet: hand the message to the visitor's email app instead. Never claim it was sent.
      window.location.href = mailtoHref(fields);
      return;
    }
    setState('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: SITE.forms.web3formsAccessKey,
          subject: `${subjectFor(fields)} (website)`,
          from_name: SITE.name,
          replyto: fields.email.trim(),
          name: fields.name.trim(),
          email: fields.email.trim(),
          phone: fields.phone.trim(),
          topic: fields.topic,
          message: fields.message.trim(),
          botcheck: (e.currentTarget.elements.namedItem('botcheck') as HTMLInputElement | null)?.checked ?? false,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (res.ok && data.success === true) {
        setState('sent');
        setFields(EMPTY);
      } else {
        setState('error');
      }
    } catch {
      setState('error');
    }
  };

  if (state === 'sent') {
    return (
      <div role="status" className="theme-paper surface-3 flex flex-col items-center p-8 text-center sm:p-14">
        <CheckCircle2 className="h-12 w-12 text-accent" aria-hidden="true" />
        <h3 className="mt-4 text-3xl">Thank you. Your message has been sent.</h3>
        <p className="mt-3 max-w-md text-fg-muted">
          It has gone to {SITE.emails.prayer}. If you asked for a reply, we will answer by email.
        </p>
        <button type="button" onClick={() => setState('idle')} className="btn btn-secondary mt-6">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <div className="theme-paper surface-3 grid overflow-hidden lg:grid-cols-[1fr_1.5fr]">
      <div className="border-b border-line bg-ivory-100 p-6 sm:p-10 lg:border-b-0 lg:border-r">
        <div className="relative -mx-6 -mt-6 mb-8 aspect-[16/9] overflow-hidden sm:-mx-10 sm:-mt-10 sm:mb-10">
          <Photo
            photo={prayerHandsPurple}
            variant="duo"
            sizes="(min-width: 1024px) 34vw, 100vw"
            decorative
            className="absolute inset-0 h-full w-full object-cover"
            focal={[50, 0]}
          />
          {/* The raised hands reach up to the thread of light along the top edge */}
          <div aria-hidden="true" className="light-rule absolute inset-x-0 top-0" />
        </div>
        <p className="eyebrow">Prayer and messages</p>
        <h3 id="prayer-form-title" className="mt-4 text-4xl sm:text-5xl">
          How can we <em>pray</em> for you?
        </h3>
        <p className="mt-5 text-lg text-fg">
          Whatever you are carrying, you don't have to carry it alone. Share a prayer request, ask a question or tell us
          what God has done.
        </p>
        <p className="mt-4 text-fg-muted">Your message goes to {SITE.emails.prayer}.</p>
      </div>
    <form onSubmit={onSubmit} className="space-y-5 bg-ivory-50 p-6 sm:p-10" aria-labelledby="prayer-form-title">
      <p className="text-sm text-fg-muted">
        Fields marked <span className="text-wine-500">*</span> are required.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="pf-name" required>
            Your name
          </Label>
          <input id="pf-name" name="name" required autoComplete="name" value={fields.name} onChange={set('name')} className={inputClass} />
        </div>
        <div>
          <Label htmlFor="pf-email" required>
            Email
          </Label>
          <input id="pf-email" name="email" type="email" required autoComplete="email" value={fields.email} onChange={set('email')} className={inputClass} />
        </div>
        <div>
          <Label htmlFor="pf-phone">Phone</Label>
          <input id="pf-phone" name="phone" type="tel" autoComplete="tel" value={fields.phone} onChange={set('phone')} className={inputClass} />
        </div>
        <div>
          <Label htmlFor="pf-topic" required>
            What is it about?
          </Label>
          <select id="pf-topic" name="topic" required value={fields.topic} onChange={set('topic')} className={inputClass}>
            {TOPICS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <Label htmlFor="pf-message" required>
          {isPrayer ? 'How can we pray for you?' : 'Your message'}
        </Label>
        <textarea id="pf-message" name="message" required rows={5} value={fields.message} onChange={set('message')} className={`${inputClass} resize-y`} />
      </div>

      {/* Spam trap for bots; hidden from people and screen readers */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {state === 'error' && (
        <p role="alert" className="rounded-panel border border-wine-500/40 bg-white p-4 text-fg-strong">
          Sorry, your message could not be sent. Please try again, or{' '}
          <a href={mailtoHref(fields)} className="font-bold underline underline-offset-4">
            email us at {SITE.emails.prayer}
          </a>
          .
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button type="submit" disabled={state === 'sending'} className="btn btn-primary disabled:opacity-60">
          {CAN_SEND ? <Send className="h-4 w-4" aria-hidden="true" /> : <Mail className="h-4 w-4" aria-hidden="true" />}
          {state === 'sending' ? 'Sending…' : CAN_SEND ? (isPrayer ? 'Send prayer request' : 'Send message') : 'Email us'}
        </button>
        {whatsapp && (
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('message_send', { via: 'whatsapp', topic: fields.topic })}
            className="btn btn-secondary"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Send on WhatsApp
          </a>
        )}
      </div>
      {!CAN_SEND && (
        <p className="text-sm text-fg-muted">
          This opens your email app with your message ready to send to {SITE.emails.prayer}.
        </p>
      )}
    </form>
    </div>
  );
}
