import { useEffect, useRef, useState } from 'react';
import { Facebook, Mail, MapPin, MessageCircle, Navigation, Phone, Youtube } from 'lucide-react';
import { SITE, formatTime, telHref, whatsappLink } from '../../data/site';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { PrayerForm } from './PrayerForm';

const MAP_EMBED = `https://www.google.com/maps?q=${SITE.venue.lat},${SITE.venue.lng}&z=16&output=embed`;

/**
 * The Google map (about 700 KB of scripts) is created only when the visitor scrolls near it.
 * The page is prerendered, and browsers load a lazy iframe in the HTML far too early on fast screens,
 * where it competes with the hero. Without JavaScript the "Open in Google Maps" link still works.
 */
function DeferredMap() {
  const box = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let near = false;
    // Offline (a saved copy of the page), the frame would only show the browser's error page over the address:
    // keep the pin and the address, and bring the map in once the connection is back.
    const tryShow = () => {
      if (near && navigator.onLine) setShow(true);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          near = true;
          io.disconnect();
          tryShow();
        }
      },
      { rootMargin: '600px 0px' },
    );
    io.observe(el);
    window.addEventListener('online', tryShow);
    return () => {
      io.disconnect();
      window.removeEventListener('online', tryShow);
    };
  }, []);
  return (
    <div ref={box} className="relative h-80 w-full overflow-hidden bg-ink-900 lg:h-full lg:min-h-[28rem]">
      {/* Shown until the map has loaded (or if it never does): the pin and the address, never an empty box */}
      <div className="absolute inset-0 grid place-items-center p-8 text-center">
        <div>
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-champagne-300/70 text-accent shadow-[0_0_18px_rgb(254_218_182/0.3)]">
            <MapPin className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="mt-4 font-heading text-xl font-medium text-fg-strong">{SITE.venue.name}</p>
          <p className="mt-1 text-sm text-fg-muted">{SITE.venue.address}</p>
        </div>
      </div>
      {show && (
        <iframe
          src={MAP_EMBED}
          title={`Map showing ${SITE.venue.name}, Rayfield, Jos`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          // The tiles draw just after the frame's load event (they cannot be watched across origins): wait a moment
          onLoad={() => window.setTimeout(() => setLoaded(true), 700)}
          className={`absolute inset-0 block h-full w-full border-0 transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  );
}

export function Visit() {
  const whatsapp = whatsappLink();
  return (
    <section id="visit" aria-labelledby="visit-title" className="theme-dark section-y scroll-mt-16 !pb-0">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            split
            id="visit-title"
            eyebrow="Visit and contact"
            title={
              <>
                Come and see us
              </>
            }
          >
            <p>We would love to welcome you in person. Here is how to find us, and how to reach us.</p>
          </SectionHeading>
        </Reveal>

        {/* Map card: address, times and directions beside the map */}
        <Reveal className="mt-14">
          <div className="surface-3 grid overflow-hidden lg:grid-cols-[1fr_1.4fr]">
            <div className="flex flex-col p-6 sm:p-10">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Our venue
              </p>
              <h3 className="mt-4 text-3xl sm:text-4xl">{SITE.venue.name}</h3>
              <address className="mt-3 text-lg not-italic text-fg">{SITE.venue.address}</address>
              <ul className="mt-6 space-y-2 border-t border-line pt-6">
                {SITE.meetings.map((m) => (
                  <li key={m.id} className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <span className="font-bold text-fg-strong">
                      {m.day}s {formatTime(m.time)} {SITE.timezoneLabel}
                    </span>
                    <span className="text-fg-muted">{m.name}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-8">
                <a href={SITE.venue.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  Get directions
                </a>
                <a href={SITE.venue.mapsLink} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  Open in Google Maps
                </a>
              </div>
            </div>
            <DeferredMap />
          </div>
        </Reveal>

        {/* Tap to call: big numbers, full-width rows */}
        <div className="mt-20 grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <Reveal>
            <h3 className="text-3xl sm:text-4xl">
              Call or write
            </h3>
            <p className="mt-3 text-fg-muted">Tap a number to call, or write to us.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={`mailto:${SITE.emails.primary}`} className="btn btn-secondary">
                <Mail className="h-4 w-4" aria-hidden="true" />
                {SITE.emails.primary}
              </a>
              {whatsapp && (
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp us
                </a>
              )}
            </div>
            <p className="mt-10 text-xs font-bold uppercase tracking-[0.16em] text-accent">Follow us</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                <Youtube className="h-4 w-4" aria-hidden="true" />
                YouTube
              </a>
              <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                <Facebook className="h-4 w-4" aria-hidden="true" />
                Facebook
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <ul className="border-t border-line">
              {SITE.phones.map((p) => (
                <li key={p.number} className="border-b border-line">
                  <a
                    href={telHref(p.number)}
                    className="group flex min-h-16 flex-col items-start gap-1 py-4 transition-colors sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-6"
                  >
                    <span className="text-sm font-bold uppercase tracking-[0.12em] text-fg-muted">{p.label}</span>
                    <span className="inline-flex items-center gap-3 font-heading text-2xl font-medium tabular-nums tracking-[-0.01em] text-fg-strong sm:text-3xl">
                      <Phone className="h-5 w-5 text-accent transition-transform [@media(hover:hover)]:group-hover:-rotate-12" aria-hidden="true" />
                      {p.number}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

      </div>

      {/* Prayer form on an ivory band, edge to edge: a calm, light place to write, and a clear end before the footer */}
      <div id="prayer" className="theme-paper mt-20 scroll-mt-16 py-16 md:mt-28 md:py-24">
        <div className="container-x">
          <Reveal>
            <PrayerForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
