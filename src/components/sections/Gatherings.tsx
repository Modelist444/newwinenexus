import { ArrowRight, CalendarPlus, Download, MapPin, Share2 } from 'lucide-react';
import { SITE, formatTime, type Meeting } from '../../data/site';
import { armsWide, listening } from '../../data/photos';
import { meetingIcsUrl, nextOccurrence } from '../../lib/calendar';
import { localTime, useNow, visitorZone } from '../../lib/live';
import { Photo } from '../ui/Photo';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { ActMark } from '../ui/Vessel';
import { ListenCard } from '../ui/ListenLive';
import { NextGathering } from './NextGathering';
import { SpecialGatherings } from './SpecialGatherings';
import { useShareFile } from '../../hooks/useShareFile';

const MEETING_PHOTO = { 'supernatural-quantum-leap': armsWide, 'school-of-the-spirit': listening } as const;


/** "8:30 AM in London": the visitor's own time for a meeting. Shown only in the browser, and not to visitors on WAT. */
function YourTime({ meeting }: { meeting: Meeting }) {
  const now = useNow(60_000);
  const zone = now ? visitorZone(now) : null;
  if (!now || !zone || zone.sameAsJos) return null;
  const { start } = nextOccurrence(meeting, now);
  return (
    <p className="mt-3 text-step-0 font-semibold text-fg-strong">
      {localTime(start, false)} in {zone.city}
      <span className="font-normal text-fg-muted"> (your time)</span>
    </p>
  );
}

const FLYER_SRC = encodeURI(SITE.downloads.meetingsFlyer);
// Lighter WebP copies of that flyer for display only; Download and Share use the original above.
// If the flyer JPG is replaced, regenerate these two (400 and 640 px wide) or the old flyer will show.
// The alt text leaves out the street address: the current flyer still prints the old one.
const FLYER_WEBP = '/images/flyer/sunday-and-monday-flyer-400.webp 400w, /images/flyer/sunday-and-monday-flyer-640.webp 640w';
const FLYER_ALT =
  "Meetings flyer: Supernatural Quantum Leap with Babs Adewunmi, Sundays 9:30 AM and Mondays 4:30 PM, at the Newwine Nexus Centre in Jos.";

export function Gatherings() {
  const [sunday, monday] = SITE.meetings;
  const { share, status } = useShareFile({
    src: FLYER_SRC,
    fileName: 'new-wine-meetings.jpg',
    title: SITE.name,
    text: `Join us at ${SITE.name}: ${sunday.day}s ${formatTime(sunday.time)} and ${monday.day}s ${formatTime(monday.time)} (${SITE.timezoneLabel}), ${SITE.venue.short}.`,
    url: `${SITE.url}/#gatherings`,
  });

  return (
    <section id="gatherings" aria-labelledby="gatherings-title" className="theme-paper section-y scroll-mt-16 has-act">
      <div className="container-x">
        {/* Movement II of the page (docs/origin.md): the vessel filling */}
        <ActMark n="II" words="Be filled." level={0.56} className="act-band" />
        <Reveal>
          <SectionHeading
            split
            medium
            id="gatherings-title"
            title={
              <>
                Every Sunday, every <em>Monday</em>
              </>
            }
          >
            <p>Two weekly gatherings at {SITE.venue.name}. Everyone is welcome. All times are West Africa Time (UTC+1).</p>
          </SectionHeading>
        </Reveal>

        <Reveal>
          <NextGathering />
        </Reveal>

        {/* Weekly meetings: giant numerals and rules instead of boxes */}
        <ul className="mt-14 grid border-t rule md:grid-cols-2">
          {SITE.meetings.map((meeting, i) => {
            const [time, ampm] = formatTime(meeting.time).split(' ');
            return (
              <li key={meeting.id} className={`group border-b rule py-10 md:py-14 ${i === 0 ? 'md:border-r md:pr-12' : 'md:pl-12'}`}>
                <Reveal delay={i * 0.1} className="h-full">
                  <article aria-labelledby={`${meeting.id}-title`} className="flex h-full flex-col">
                    <div className="frame mb-8 aspect-[4/3] overflow-hidden rounded-card">
                      <Photo blur={false}
                        photo={MEETING_PHOTO[meeting.id as keyof typeof MEETING_PHOTO]}
                        sizes="(min-width: 768px) 45vw, 100vw"
                        className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:scale-[1.03]"
                      />
                    </div>
                    <p className="eyebrow">Every {meeting.day}</p>
                    <p className="mt-6 flex items-start gap-3">
                      <span className="numeral text-[clamp(3rem,8vw,4.25rem)]">
                        {time.split(':')[0]}
                        <span className="numeral-colon">:</span>
                        {time.split(':')[1]}
                      </span>
                      <span className="mt-1 flex flex-col text-base font-bold leading-tight sm:text-lg">
                        <span className="text-fg-strong">{ampm}</span>
                        <span className="text-fg-muted">{SITE.timezoneLabel}</span>
                      </span>
                    </p>
                    <YourTime meeting={meeting} />
                    <h3 id={`${meeting.id}-title`} className="mt-7 text-3xl sm:text-4xl">
                      {meeting.name}
                    </h3>
                    <p className="mt-3 max-w-md text-fg">{meeting.description}</p>
                    <div className="mt-auto flex flex-wrap gap-x-6 gap-y-1 pt-6 text-sm">
                      <a
                        href={SITE.venue.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-quiet inline-flex min-h-11 items-center gap-2 text-fg"
                        aria-label={`Directions to ${SITE.venue.short}`}
                      >
                        <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                        {SITE.venue.short}
                      </a>
                      <a
                        href={meetingIcsUrl(meeting)}
                        className="link-quiet inline-flex min-h-11 items-center gap-2 text-fg"
                        aria-label={`Add ${meeting.name} to your calendar`}
                      >
                        <CalendarPlus className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                        Add to calendar
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>

        {/* Live audio on Waystream: for everyone who cannot be in the room */}
        <Reveal className="mt-14 md:mt-16">
          <ListenCard id="listen-gatherings-title" />
        </Reveal>

        {/* Flyer: the one elevated object in the section */}
        <Reveal className="mt-16 md:mt-24">
          <aside aria-labelledby="flyer-title" className="grid items-center gap-10 md:grid-cols-[minmax(0,16.25rem)_1fr] lg:gap-20">
            <a
              href={FLYER_SRC}
              target="_blank"
              rel="noopener noreferrer"
              className="mx-auto block w-full max-w-60 overflow-hidden rounded-lg border border-line-strong bg-ivory-50 p-4 shadow-[var(--shadow-e1)] transition-shadow duration-500 md:mx-0 md:max-w-none [@media(hover:hover)]:hover:shadow-[var(--shadow-e2)]"
            >
              <picture>
                <source type="image/webp" srcSet={FLYER_WEBP} sizes="(min-width: 768px) 16.25rem, 16rem" />
                <img src={FLYER_SRC} alt={FLYER_ALT} width={889} height={1280} loading="lazy" decoding="async" className="h-auto w-full rounded-sm" />
              </picture>
            </a>
            <div>
              <p className="eyebrow">Our meetings flyer</p>
              <h3 id="flyer-title" className="mt-4 text-4xl sm:text-5xl">
                Bring someone with you
              </h3>
              <p className="lede mt-4">Share our Sunday and Monday flyer with a friend or family member, or save it to your phone.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button type="button" onClick={share} className="btn btn-primary">
                  <Share2 className="h-4 w-4" aria-hidden="true" />
                  Share the flyer
                </button>
                <a href={FLYER_SRC} download="new-wine-meetings.jpg" className="btn btn-secondary">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download
                </a>
              </div>
              <p role="status" className="mt-3 min-h-6 text-sm text-fg">
                {status === 'copied' && 'Invitation and link copied.'}
                {status === 'error' && 'Sharing is not available here. Use Download instead.'}
              </p>
            </div>
          </aside>
        </Reveal>

        {/* Special gatherings (src/data/events.ts): the year as a calendar, the featured one, then every other */}
        <SpecialGatherings />
      </div>
    </section>
  );
}
