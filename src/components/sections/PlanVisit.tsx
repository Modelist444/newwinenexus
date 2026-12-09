import { ArrowUpRight, Navigation, Phone, Youtube } from 'lucide-react';
import type { ReactNode } from 'react';
import { fullHall } from '../../data/photos';
import { SITE, formatTime, telHref } from '../../data/site';
import { Photo } from '../ui/Photo';
import { Reveal } from '../ui/Reveal';

/** One step of the first-visit path: a big numeral, a short title, plain words. */
function Step({ n, title, children, delay = 0 }: { n: string; title: string; children: ReactNode; delay?: number }) {
  return (
    <Reveal as="li" delay={delay} className="border-t border-line-strong pt-6">
      <p className="numeral text-4xl text-accent" aria-hidden="true">
        {n}
      </p>
      <h3 className="mt-4 text-2xl sm:text-[1.75rem]">{title}</h3>
      <div className="mt-3 space-y-3 text-fg">{children}</div>
    </Reveal>
  );
}

/** "I'm new" path: what to expect, where, when, and how to watch if you can't come yet. */
export function PlanVisit() {
  const enquiries = SITE.phones[0];
  return (
    <section id="plan-visit" aria-labelledby="plan-visit-title" className="theme-dark section-y scroll-mt-16">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Plan your visit</p>
          <h2 id="plan-visit-title" className="mt-6 max-w-[14ch] font-heading text-[clamp(3.25rem,1.6rem+7vw,8.5rem)] font-medium leading-[0.88] tracking-[-0.035em] text-fg-strong [word-spacing:0.06em]">
            New here? <em>Welcome</em> home.
          </h2>
          <p className="lede mt-8 max-w-2xl">
            Whether it is your first Sunday or you have been away for a while, we would love to meet you. Here is everything you
            need to know before you come.
          </p>
        </Reveal>

      </div>

      {/* A full hall in worship, edge to edge: what a first visit looks like. Nothing on it but a hairline of light. */}
      <div className="relative mt-12 aspect-square overflow-hidden sm:aspect-[16/9] lg:mt-16 lg:aspect-[21/9]">
        <Photo
          photo={fullHall}
          sizes="(max-width: 639px) 150vw, 100vw"
          decorative
          className="absolute inset-0 h-full w-full object-cover"
          focal={[46, 58]}
        />
        <div aria-hidden="true" className="light-rule absolute inset-x-0 top-0" />
        <div aria-hidden="true" className="light-rule absolute inset-x-0 bottom-0" />
      </div>

      <div className="container-x">
        <Reveal className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:gap-16">
          <h3 className="lg:pt-3">
            <span className="font-body text-sm font-bold uppercase tracking-[0.16em] text-accent">What to expect</span>
          </h3>
          <p className="max-w-4xl font-heading text-step-3 font-medium leading-[1.12] tracking-[-0.015em] text-fg-strong">
            Heartfelt worship, teaching from the Word and time to pray together. Come as you are and bring your questions.
            Nobody will put you on the spot.
          </p>
        </Reveal>
        <ol className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-3 lg:mt-20">
          <Step n="01" title="Where">
              <p>
                <strong className="font-bold text-fg-strong">{SITE.venue.name}</strong>
                <br />
                {SITE.venue.address}
              </p>
              <a href={SITE.venue.directionsUrl} target="_blank" rel="noopener noreferrer" className="link-quiet inline-flex min-h-11 items-center gap-2">
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get directions
              </a>
          </Step>
          <Step n="02" delay={0.08} title="When">
              <ul className="space-y-3">
                {SITE.meetings.map((m) => (
                  <li key={m.id}>
                    <span className="block font-bold text-fg-strong">
                      {m.day}s, {formatTime(m.time)} {SITE.timezoneLabel}
                    </span>
                    {m.name}
                  </li>
                ))}
              </ul>
          </Step>
          <Step n="03" delay={0.16} title="Can't come yet?">
              <p>Join us online and get to know us from home.</p>
              <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" className="link-quiet inline-flex min-h-11 items-center gap-2">
                <Youtube className="h-4 w-4" aria-hidden="true" />
                Watch online
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
          </Step>
        </ol>

        <Reveal className="mt-16 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-lg text-fg">A question before you come? We are happy to help.</p>
          <a href={telHref(enquiries.number)} className="btn btn-primary self-start sm:self-auto">
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {enquiries.number}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
