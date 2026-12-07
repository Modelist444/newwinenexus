import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react';
import { SITE, whatsappLink } from '../../data/site';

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
  'mt-1.5 block w-full rounded-panel border border-lilac-300/20 bg-night-900/80 px-4 py-3 text-base text-lilac-100 placeholder:text-mauve-400 focus:border-lilac-300/60';

function Label({ htmlFor, children, required }: { htmlFor: string; children: string; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-bold text-lilac-200">
      {children}
      {required ? (
        <span className="text-wine-400" aria-hidden="true">
          {' '}
          *
        </span>
      ) : (
        <span className="font-normal text-mauve-300"> (optional)</span>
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
      <div role="status" className="card flex flex-col items-center p-8 text-center sm:p-12">
        <CheckCircle2 className="h-12 w-12 text-lilac-300" aria-hidden="true" />
        <h3 className="mt-4 font-heading text-2xl font-medium text-lilac-100">Thank you. Your message has been sent.</h3>
        <p className="mt-2 max-w-md text-mauve-300 leading-relaxed">
          It has gone to {SITE.emails.prayer}. If you asked for a reply, we will answer by email.
        </p>
        <button type="button" onClick={() => setState('idle')} className="btn btn-secondary mt-6">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card space-y-5 p-6 sm:p-8" aria-labelledby="prayer-form-title">
      <div>
        <h3 id="prayer-form-title" className="font-heading text-2xl font-medium text-lilac-100 sm:text-3xl">
          Send a prayer request or message
        </h3>
        <p className="mt-2 text-sm text-mauve-300">
          Fields marked <span className="text-wine-400">*</span> are required.
        </p>
      </div>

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
        <p role="alert" className="panel border-wine-400/40 p-4 text-lilac-100">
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
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Send on WhatsApp
          </a>
        )}
      </div>
      {!CAN_SEND && (
        <p className="text-sm text-mauve-300">
          This opens your email app with your message ready to send to {SITE.emails.prayer}.
        </p>
      )}
    </form>
  );
}
