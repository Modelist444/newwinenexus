import { useState } from 'react';
import { CalendarPlus, Download, MapPin, Share2 } from 'lucide-react';
import { SITE, formatTime } from '../../data/site';
import { SPECIAL_GATHERINGS } from '../../data/gatherings';
import { meetingIcsHref } from '../../lib/calendar';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const FLYER_SRC = encodeURI(SITE.downloads.meetingsFlyer);
// Lighter WebP copies of that flyer for display only; Download and Share use the original above.
// If the flyer JPG is replaced, regenerate these two (400 and 640 px wide) or the old flyer will show.
const FLYER_WEBP = '/images/flyer/sunday-and-monday-flyer-400.webp 400w, /images/flyer/sunday-and-monday-flyer-640.webp 640w';
const FLYER_ALT =
  "Meetings flyer: Supernatural Quantum Leap with Babs Adewunmi. New Wine Nexus Centre, Little Rayfield, opposite the new Governor's Office Complex, Jos, Plateau State. Sunday 9:30 AM, Monday 4:30 PM.";

function useShareFlyer() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const share = async () => {
    const [sunday, monday] = SITE.meetings;
    const text = `Join us at ${SITE.name}: ${sunday.day}s ${formatTime(sunday.time)} and ${monday.day}s ${formatTime(monday.time)} (${SITE.timezoneLabel}), ${SITE.venue.short}.`;
    const url = `${SITE.url}/#gatherings`;
    try {
      if (navigator.share) {
        // Share the flyer image itself where the device supports sharing files
        try {
          const blob = await (await fetch(FLYER_SRC)).blob();
          const file = new File([blob], 'new-wine-meetings.jpg', { type: blob.type || 'image/jpeg' });
          if (navigator.canShare?.({ files: [file] })) {
            await navigator.share({ files: [file], title: SITE.name, text });
            return;
          }
        } catch {
          /* fall through to sharing the link */
        }
        await navigator.share({ title: SITE.name, text, url });
        return;
      }
      await navigator.clipboard.writeText(`${text} ${url}`);
      setStatus('copied');
      window.setTimeout(() => setStatus('idle'), 2500);
    } catch (err) {
      // The visitor closing the share sheet is not an error
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setStatus('error');
      window.setTimeout(() => setStatus('idle'), 2500);
    }
  };

  return { share, status };
}

export function Gatherings() {
  const { share, status } = useShareFlyer();

  return (
    <section id="gatherings" aria-labelledby="gatherings-title" className="theme-paper section-y scroll-mt-16">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            split
            id="gatherings-title"
            eyebrow="Gatherings"
            title={
              <>
                Meet with us <em>every</em> week
              </>
            }
          >
            <p>Two weekly meetings at {SITE.venue.name}. Everyone is welcome. All times are West Africa Time.</p>
          </SectionHeading>
        </Reveal>

        {/* Weekly meetings: giant numerals and rules instead of boxes */}
        <ul className="mt-14 grid border-t rule md:grid-cols-2">
          {SITE.meetings.map((meeting, i) => {
            const [time, ampm] = formatTime(meeting.time).split(' ');
            return (
              <li key={meeting.id} className={`border-b rule py-10 md:py-14 ${i === 0 ? 'md:border-r md:pr-12' : 'md:pl-12'}`}>
                <Reveal delay={i * 0.1}>
                  <article aria-labelledby={`${meeting.id}-title`}>
                    <p className="eyebrow">Every {meeting.day}</p>
                    <p className="mt-6 flex items-start gap-3">
                      <span className="numeral text-[clamp(4.5rem,15vw,9.5rem)]">{time}</span>
                      <span className="mt-1 flex flex-col text-base font-bold leading-tight sm:text-lg">
                        <span className="text-fg-strong">{ampm}</span>
                        <span className="text-fg-muted">{SITE.timezoneLabel}</span>
                      </span>
                    </p>
                    <h3 id={`${meeting.id}-title`} className="mt-7 text-3xl sm:text-4xl">
                      {meeting.name}
                    </h3>
                    <p className="mt-3 max-w-md text-fg-muted">{meeting.description}</p>
                    <p className="mt-4 flex items-start gap-2 text-sm text-fg">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      {SITE.venue.short}
                    </p>
                    <div className="mt-7 flex flex-wrap gap-3">
                      <a
                        href={meetingIcsHref(meeting)}
                        download={`${meeting.id}.ics`}
                        className="btn btn-primary"
                        aria-label={`Add ${meeting.name} to your calendar`}
                      >
                        <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                        Add to calendar
                      </a>
                      <a href={SITE.venue.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                        <MapPin className="h-4 w-4" aria-hidden="true" />
                        Directions
                      </a>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>

        {/* Flyer: the one elevated object in the section */}
        <Reveal className="mt-16 md:mt-24">
          <aside aria-labelledby="flyer-title" className="grid items-center gap-10 md:grid-cols-[minmax(0,19rem)_1fr] lg:gap-20">
            <a
              href={FLYER_SRC}
              target="_blank"
              rel="noopener noreferrer"
              className="mx-auto block w-full max-w-64 overflow-hidden rounded-card shadow-[var(--shadow-e3)] transition-transform duration-500 md:mx-0 md:max-w-none md:-rotate-2 [@media(hover:hover)]:hover:rotate-0"
            >
              <picture>
                <source type="image/webp" srcSet={FLYER_WEBP} sizes="(min-width: 768px) 19rem, 16rem" />
                <img src={FLYER_SRC} alt={FLYER_ALT} width={889} height={1280} loading="lazy" decoding="async" className="h-auto w-full" />
              </picture>
            </a>
            <div>
              <p className="eyebrow">This week's flyer</p>
              <h3 id="flyer-title" className="mt-4 text-4xl sm:text-5xl">
                Bring <em>someone</em> with you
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

        {/* Special gatherings: a ruled list instead of cards */}
        <div className="mt-20 md:mt-28">
          <Reveal>
            <h3 className="text-3xl sm:text-4xl">
              Special <em>gatherings</em>
            </h3>
            <p className="mt-2 text-fg-muted">Held at {SITE.venue.name}.</p>
          </Reveal>
          <ul className="mt-8 grid border-t rule md:grid-cols-3">
            {SPECIAL_GATHERINGS.map((g, i) => (
              <li key={g.id} className={`border-b rule py-7 md:py-9 ${i > 0 ? 'md:border-l md:pl-8' : ''} ${i < 2 ? 'md:pr-8' : ''}`}>
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-accent">{g.when}</p>
                <h4 className="mt-3 text-xl sm:text-2xl">{g.title}</h4>
                <p className="mt-2 text-fg-muted">{g.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
