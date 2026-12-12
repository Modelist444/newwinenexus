import { useEffect, useRef, useState } from 'react';
import { Facebook, Mail, MapPin, MessageCircle, Navigation, Phone, Youtube } from 'lucide-react';
import { SITE, telHref, whatsappLink } from '../../data/site';
import { hallFromBack } from '../../data/photos';
import { Photo } from '../ui/Photo';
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
    <div ref={box} className="relative h-80 w-full overflow-hidden bg-ink-900 lg:h-full lg:min-h-[20rem]">
      {/* Shown until the map has loaded (or if it never does): the pin and the place, never an empty box (the hall
          itself is in the arch above) */}
      <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-[radial-gradient(60%_60%_at_50%_45%,rgb(64_12_60/0.55),transparent_70%)]">
        <span className="grid place-items-center gap-3 px-6 text-center">
          <MapPin className="h-8 w-8 text-accent" />
          <span className="font-heading text-xl text-fg-strong">{SITE.venue.short}</span>
        </span>
      </span>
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
        {/* Coming home (docs/origin.md): the hall seen through a doorway, the logo's ring opened into an arch */}
        <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)] lg:gap-20">
          <Reveal>
            <SectionHeading
              id="visit-title"
              eyebrow="Visit and contact"
              title={
                <>
                  Come and <em>see</em> us
                </>
              }
            >
              <p>We would love to welcome you in person. Here is how to find us, and how to reach us.</p>
            </SectionHeading>
          </Reveal>
          <Reveal className="mx-auto w-full max-w-[17rem] sm:max-w-[22rem] lg:max-w-none">
            <div className="home-arch relative">
              <div className="home-arch-door relative aspect-[4/5] overflow-hidden">
                <Photo photo={hallFromBack} sizes="(min-width: 1024px) 32vw, 90vw" blur={false} className="absolute inset-0 h-full w-full object-cover" />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Map card: the address and directions beside the map (the times are in Plan your visit, just above) */}
        <Reveal className="mt-14">
          <div className="surface-3 grid overflow-hidden lg:grid-cols-[1fr_1.4fr]">
            <div className="flex flex-col p-6 sm:p-10">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Our venue
              </p>
              <h3 className="mt-4 text-3xl sm:text-4xl">{SITE.venue.name}</h3>
              <address className="mt-3 text-lg not-italic text-fg">{SITE.venue.address}</address>
              <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
                <a href={SITE.venue.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  Get directions
                </a>
                <a href={SITE.venue.mapsLink} target="_blank" rel="noopener noreferrer" className="link-quiet inline-flex min-h-11 items-center gap-2 self-center justify-self-start">
                  Open in Google Maps
                </a>
              </div>
            </div>
            <DeferredMap />
          </div>
        </Reveal>

        {/* Tap to call: big numbers, full-width rows. #contact, as in the no-JavaScript essentials, lands here. */}
        <div id="contact" className="mt-20 grid scroll-mt-16 gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <Reveal>
            <h3 className="text-3xl sm:text-4xl">
              Call or write
            </h3>
            <p className="mt-3 text-fg-muted">Call any of the numbers here, or write to us.</p>
            <p className="mt-7 text-sm font-bold text-fg-strong">Email, for questions, prayer and gift receipts</p>
            <div className="mt-3 flex flex-wrap gap-3">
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
