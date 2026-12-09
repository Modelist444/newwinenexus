import { ArrowUpRight, Mail, Phone, Plus } from 'lucide-react';
import { ANSWERED_FAQ } from '../../data/faq';
import { SITE, telHref } from '../../data/site';
import { onAnchorClick } from '../../lib/scroll';
import { Reveal } from '../ui/Reveal';

/**
 * "Before you come": answered questions from src/data/faq.ts, in their groups. Questions without an answer, and
 * groups without an answered question, are not shown; with none answered the section is not rendered at all.
 * Each answer opens in place (a native details element, so it works without JavaScript too).
 */
export function Faq() {
  if (ANSWERED_FAQ.length === 0) return null;
  // Questions are numbered straight through the groups, in the style of About's chapter numbers
  let n = 0;
  return (
    <section id="faq" aria-labelledby="faq-title" className="theme-paper section-y scroll-mt-16">
      <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">Questions</p>
          <h2 id="faq-title" className="h-display is-medium mt-5">
            Before you <em>come</em>
          </h2>
          <p className="lede mt-6">A few things worth knowing before your first visit. Something else on your mind? Call or write to us; we are glad to help.</p>
          <ul className="mt-6 space-y-1">
            <li>
              <a href={telHref(SITE.phones[0].number)} className="link-quiet inline-flex min-h-11 items-center gap-2.5 font-bold">
                <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                {SITE.phones[0].number}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.emails.primary}`} className="link-quiet inline-flex min-h-11 items-center gap-2.5 font-bold break-all">
                <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {SITE.emails.primary}
              </a>
            </li>
          </ul>
        </Reveal>

        <div className="space-y-14">
          {ANSWERED_FAQ.map((group, g) => (
            <Reveal key={group.id} delay={g * 0.05}>
              {/* An eyebrow, in a line box like the one beside it (body size and line height), so the two start on one line */}
              <h3 className="text-base leading-[1.6]">
                <span className="eyebrow">{group.title}</span>
              </h3>
              <ul className="mt-4 border-t border-line-strong">
                {group.items.map((item) => (
                  <li key={item.id} className="border-b border-line-strong">
                    <details className="faq group/faq">
                      <summary className="flex min-h-16 cursor-pointer list-none items-center gap-4 py-5 font-heading text-xl font-normal leading-snug text-fg-strong sm:gap-6 sm:text-[1.375rem] [&::-webkit-details-marker]:hidden">
                        <span aria-hidden="true" className="numeral w-8 shrink-0 text-lg text-plum-3 sm:w-10 sm:text-xl">
                          {String(++n).padStart(2, '0')}
                        </span>
                        <span className="flex-1">{item.question}</span>
                        <span
                          aria-hidden="true"
                          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line-strong text-fg-strong transition-transform duration-300 group-open/faq:rotate-45"
                        >
                          <Plus className="h-4 w-4" />
                        </span>
                      </summary>
                      <div className="max-w-2xl pb-7 pl-12 pr-14 text-fg sm:pl-16">
                        <p>{item.answer}</p>
                        {item.link &&
                          (item.link.external ? (
                            <a href={item.link.href} target="_blank" rel="noopener noreferrer" className="link-quiet mt-3 inline-flex min-h-11 items-center gap-1.5">
                              {item.link.label}
                              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                              <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                          ) : (
                            <a href={item.link.href} onClick={onAnchorClick} className="link-quiet mt-3 inline-flex min-h-11 items-center">
                              {item.link.label}
                            </a>
                          ))}
                      </div>
                    </details>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
