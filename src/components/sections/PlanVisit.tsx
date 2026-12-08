import { ArrowUpRight, Navigation, Phone, Youtube } from 'lucide-react';
import type { ReactNode } from 'react';
import { fullHall } from '../../data/photos';
import { SITE, formatTime, telHref } from '../../data/site';
import { Photo } from '../ui/Photo';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

/** One step of the first-visit path: a big numeral, a short title, plain words. */
function Step({ n, title, children, delay = 0 }: { n: string; title: string; children: ReactNode; delay?: number }) {
  return (
    <Reveal as="li" delay={delay} className="border-t border-line-strong pt-6">
      <p className="numeral text-5xl text-accent sm:text-6xl" aria-hidden="true">
        {n}
      </p>
      <h3 className="mt-5 text-2xl sm:text-[1.75rem]">{title}</h3>
      <div className="mt-3 space-y-3 text-fg">{children}</div>
    </Reveal>
  );
}

/** "I'm new" path: what to expect, where, when, and how to watch if you can't come yet. */
export function PlanVisit() {
  const enquiries = SITE.phones[0];
  return (
    <section id="plan-visit" aria-labelledby="plan-visit-title" className="theme-plum section-y scroll-mt-16">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            split
            id="plan-visit-title"
            eyebrow="Plan your visit"
            title={
              <>
                New here? <em>Welcome</em> home.
              </>
            }
          >
            <p>
              Whether it is your first Sunday or you have been away for a while, we would love to meet you. Here is everything
              you need to know before you come.
            </p>
          </SectionHeading>
        </Reveal>

        {/* A full hall in worship: what a first visit looks like */}
        <Reveal className="mt-12 lg:mt-16">
          <div className="relative aspect-[16/9] overflow-hidden rounded-card shadow-[var(--shadow-e3)] sm:aspect-[21/9]">
            <Photo
              photo={fullHall}
              variant="duo"
              sizes="(min-width: 1280px) 1200px, 100vw"
              decorative
              className="absolute inset-0 h-full w-full object-cover"
              focal={[50, 60]}
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-plum-1/50 to-transparent" />
          </div>
        </Reveal>

        <ol className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          <Step n="01" title="What to expect">
              <p>
                Heartfelt worship, teaching from the Word and time to pray together. Come as you are and bring your questions.
                Nobody will put you on the spot.
              </p>
          </Step>
          <Step n="02" delay={0.08} title="Where">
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
          <Step n="03" delay={0.16} title="When">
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
          <Step n="04" delay={0.24} title="Can't come yet?">
              <p>Join us online. Our services and teachings are on YouTube, so you can get to know us from home.</p>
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
