import { ArrowUpRight, Clock, MapPin, Navigation, Phone, Youtube, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { singingTogether } from '../../data/photos';
import { SITE, formatTime, telHref } from '../../data/site';
import { onAnchorClick } from '../../lib/scroll';
import { Photo } from '../ui/Photo';
import { Reveal } from '../ui/Reveal';

/** One part of the first visit, as a row: an icon in a ring, then a short title and plain words. */
function Step({ icon: Icon, title, children, delay = 0 }: { icon: LucideIcon; title: string; children: ReactNode; delay?: number }) {
  return (
    <Reveal as="li" delay={delay} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-5 border-t border-line-strong py-6 first:border-t-0 first:pt-0 sm:gap-x-6">
      <span className="grid h-12 w-12 place-items-center rounded-full border border-champagne-300/40 text-accent" aria-hidden="true">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <h3 className="pt-2 text-2xl">{title}</h3>
        <div className="mt-3 space-y-3 text-fg">{children}</div>
      </div>
    </Reveal>
  );
}

/** "I'm new" path: what to expect, where, when, and how to watch if you can't come yet. */
export function PlanVisit() {
  const enquiries = SITE.phones[0];
  return (
    <section id="plan-visit" aria-labelledby="plan-visit-title" className="theme-dark section-y scroll-mt-16">
      {/* The welcome on the left; beside it, where, when and how to join from home: the practical facts first */}
      <div className="container-x grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
        {/* Large screens: the welcome stays beside the steps as they pass */}
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">Plan your visit</p>
          <h2 id="plan-visit-title" className="mt-6 max-w-[14ch] font-heading text-[clamp(3.25rem,1.6rem+5.4vw,7.25rem)] font-medium leading-[0.88] tracking-[-0.035em] text-fg-strong [word-spacing:0.06em]">
            New here? <em>Welcome</em> home.
          </h2>
          <p className="lede mt-8 max-w-xl">
            Whether it is your first Sunday or you have been away for a while, we would love to meet you. Here is everything you
            need to know before you come.
          </p>
        </Reveal>
        <ol className="lg:pt-4">
          <Step icon={MapPin} title="Where">
              <p>
                <strong className="font-bold text-fg-strong">{SITE.venue.name}</strong>{' '}
                <br />
                {SITE.venue.address}
              </p>
              <a href={SITE.venue.directionsUrl} target="_blank" rel="noopener noreferrer" className="link-quiet inline-flex min-h-11 items-center gap-2">
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get directions
              </a>
          </Step>
          <Step icon={Clock} delay={0.08} title="When">
              {/* The times in one line; the full detail and the countdown are in Gatherings */}
              <p>
                {SITE.meetings.map((m, i) => (
                  <span key={m.id}>
                    {i > 0 && ' and '}
                    <strong className="font-bold text-fg-strong">
                      {m.day}s at {formatTime(m.time)}
                    </strong>
                  </span>
                ))}
                , West Africa Time.
              </p>
              <a href="#next-gathering" onClick={onAnchorClick} className="link-quiet inline-flex min-h-11 items-center gap-2">
                See the next gathering
              </a>
          </Step>
          <Step icon={Youtube} delay={0.16} title="Can't come yet?">
              <p>Join us online and get to know us from home.</p>
              <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" className="link-quiet inline-flex min-h-11 items-center gap-2">
                <Youtube className="h-4 w-4" aria-hidden="true" />
                Watch online
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
          </Step>
        </ol>
      </div>

      {/* People singing together, edge to edge: what a first visit feels like. Nothing on it but a hairline of light. */}
      <div className="relative mt-12 aspect-square overflow-hidden sm:aspect-[16/9] lg:mt-16 lg:aspect-[21/9]">
        <Photo
          photo={singingTogether}
          sizes="(max-width: 639px) 150vw, 100vw"
          decorative
          className="absolute inset-0 h-full w-full object-cover"
          focal={[50, 35]}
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
