import { useState } from 'react';
import { CalendarPlus, Clock, Download, MapPin, Share2 } from 'lucide-react';
import { SITE, formatTime } from '../../data/site';
import { SPECIAL_GATHERINGS } from '../../data/gatherings';
import { meetingIcsHref } from '../../lib/calendar';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const FLYER_SRC = encodeURI(SITE.downloads.meetingsFlyer);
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
    <section id="gatherings" aria-labelledby="gatherings-title" className="scroll-mt-20 bg-night-950/70 px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading id="gatherings-title" eyebrow="Gatherings" title="Meet with us every week">
            <p>Everyone is welcome. All times are West Africa Time ({SITE.timezoneLabel}).</p>
          </SectionHeading>
        </Reveal>

        <div className="mt-10 grid gap-6">
          {/* Weekly meetings */}
          <ul className="grid gap-6 md:grid-cols-2">
            {SITE.meetings.map((meeting, i) => (
              <li key={meeting.id}>
                <Reveal delay={i * 0.08} className="h-full">
                  <article className="card flex h-full flex-col p-6 sm:p-8">
                    <p className="eyebrow">Every {meeting.day}</p>
                    <p className="mt-3 flex items-baseline gap-2 font-heading text-4xl font-medium text-lilac-100 sm:text-5xl">
                      {formatTime(meeting.time)}
                      <span className="font-body text-base font-bold text-mauve-300">{SITE.timezoneLabel}</span>
                    </p>
                    <h3 className="mt-4 font-heading text-2xl font-medium text-lilac-100">{meeting.name}</h3>
                    <p className="mt-2 text-mauve-300 leading-relaxed">{meeting.description}</p>
                    <p className="mt-5 flex items-start gap-2 text-sm text-lilac-200">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lilac-300" aria-hidden="true" />
                      {SITE.venue.short}
                    </p>
                    <div className="mt-auto flex flex-wrap gap-3 pt-6">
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
            ))}
          </ul>

          {/* Featured: the meetings flyer to download or share */}
          <Reveal delay={0.16}>
            <aside aria-labelledby="flyer-title" className="card flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
              <a href={FLYER_SRC} target="_blank" rel="noopener noreferrer" className="mx-auto block w-full max-w-60 shrink-0 overflow-hidden rounded-panel sm:mx-0 sm:w-48 lg:w-56">
                <img
                  src={FLYER_SRC}
                  alt={FLYER_ALT}
                  width={889}
                  height={1280}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full"
                />
              </a>
              <div className="flex flex-col">
                <p className="eyebrow">Our weekly flyer</p>
                <h3 id="flyer-title" className="mt-2 font-heading text-2xl font-medium text-lilac-100 sm:text-3xl">Invite someone</h3>
                <p className="mt-2 max-w-md text-mauve-300 leading-relaxed">Share our Sunday and Monday meetings flyer with a friend or family member, or save it to your phone.</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button type="button" onClick={share} className="btn btn-primary">
                    <Share2 className="h-4 w-4" aria-hidden="true" />
                    Share
                  </button>
                  <a href={FLYER_SRC} download="new-wine-meetings.jpg" className="btn btn-secondary">
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download
                  </a>
                </div>
                <p role="status" className="mt-2 min-h-5 text-sm text-lilac-200">
                  {status === 'copied' && 'Invitation and link copied.'}
                  {status === 'error' && 'Sharing is not available here. Use Download instead.'}
                </p>
              </div>
            </aside>
          </Reveal>
        </div>

        {/* Special gatherings */}
        <div className="mt-16">
          <Reveal>
            <h3 className="font-heading text-2xl font-medium text-lilac-100 sm:text-3xl">Special gatherings</h3>
            <p className="mt-2 text-mauve-300">Held at {SITE.venue.name}.</p>
          </Reveal>
          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {SPECIAL_GATHERINGS.map((g, i) => (
              <li key={g.id}>
                <Reveal delay={i * 0.08} className="h-full">
                  <article className="panel h-full p-6">
                    <p className="flex items-center gap-2 text-sm font-bold text-lilac-300">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                      {g.when}
                    </p>
                    <h4 className="mt-3 font-heading text-xl font-medium text-lilac-100">{g.title}</h4>
                    <p className="mt-2 text-sm text-mauve-300 leading-relaxed">{g.description}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
