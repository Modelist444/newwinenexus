import { SITE, formatTime } from '../../data/site';
import { calendarYear, eventsOfYear, eventWhen } from '../../data/events';

/**
 * Build-time only (scripts/prerender.mjs puts it in a <noscript> after the page): the essentials for visitors
 * without JavaScript, who see the hero and the next gathering but not the sections after them. Everything comes
 * from src/data/site.ts. The ids match the menu's links, so they still go somewhere.
 */
export function NoscriptEssentials() {
  const tel = (n: string) => `tel:${n.replace(/[^\d+]/g, '')}`;
  // Special gatherings of the year as of the build (src/data/events.ts): names and dates or months only, no status
  const year = calendarYear(new Date());
  const specials = eventsOfYear(year);
  return (
    <div className="theme-paper section-y !pt-0">
      <div className="container-x grid gap-12 md:grid-cols-2">
        <section id="gatherings" aria-labelledby="ns-gatherings">
          <h2 id="ns-gatherings" className="font-heading text-step-3 font-medium text-fg-strong">
            Every Sunday, every Monday
          </h2>
          <ul className="mt-4 space-y-2 text-fg">
            {SITE.meetings.map((m) => (
              <li key={m.id}>
                <strong className="text-fg-strong">{m.name}</strong>: {m.day}s, {formatTime(m.time)} {SITE.timezoneLabel}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-fg-muted">All times are West Africa Time (UTC+1).</p>
        </section>
        <section id="special-gatherings" aria-labelledby="ns-special">
          <h2 id="ns-special" className="font-heading text-step-3 font-medium text-fg-strong">
            Special gatherings
          </h2>
          <ul className="mt-4 space-y-2 text-fg">
            {specials.map((e) => (
              <li key={e.id} id={e.id}>
                <strong className="text-fg-strong">{e.name}</strong>: {eventWhen(e)}
                {e.flyer && (
                  <>
                    {' '}
                    (
                    <a href={encodeURI(e.flyer.portrait.src)} className="link-quiet">
                      the flyer
                    </a>
                    )
                  </>
                )}
              </li>
            ))}
          </ul>
        </section>
        <section id="visit" aria-labelledby="ns-visit">
          <h2 id="ns-visit" className="font-heading text-step-3 font-medium text-fg-strong">
            Where to find us
          </h2>
          <p className="mt-4 text-fg">
            {SITE.venue.name}, {SITE.venue.address}
          </p>
          <p className="mt-3">
            <a href={SITE.venue.directionsUrl} className="link-quiet font-bold">
              Get directions
            </a>
          </p>
        </section>
        <section id="contact" aria-labelledby="ns-contact">
          <h2 id="ns-contact" className="font-heading text-step-3 font-medium text-fg-strong">
            Contact
          </h2>
          <p className="mt-4">
            <a href={`mailto:${SITE.emails.primary}`} className="link-quiet">
              {SITE.emails.primary}
            </a>
          </p>
          <ul className="mt-3 space-y-1 text-fg">
            {SITE.phones.map((p) => (
              <li key={p.label}>
                {p.label}:{' '}
                <a href={tel(p.number)} className="link-quiet">
                  {p.number}
                </a>
              </li>
            ))}
          </ul>
        </section>
        <div className="space-y-12">
          <section id="watch" aria-labelledby="ns-watch">
            <h2 id="ns-watch" className="font-heading text-step-3 font-medium text-fg-strong">
              Watch online
            </h2>
            <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              <a href={SITE.social.youtube} className="link-quiet font-bold">
                YouTube
              </a>
              <a href={SITE.social.facebook} className="link-quiet font-bold">
                Facebook
              </a>
            </p>
            {SITE.waystreamLiveUrl && (
              <p className="mt-3">
                <a href={SITE.waystreamLiveUrl} className="link-quiet font-bold">
                  Listen live on Waystream
                </a>{' '}
                <span className="text-sm text-fg-muted">(audio, opens Waystream)</span>
              </p>
            )}
          </section>
          <section id="give" aria-labelledby="ns-give">
            <h2 id="ns-give" className="font-heading text-step-3 font-medium text-fg-strong">
              Give
            </h2>
            <p className="mt-4">
              <a href={encodeURI(SITE.downloads.givingDetails)} className="link-quiet font-bold">
                The giving details (image)
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
