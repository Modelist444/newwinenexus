import { Facebook, Mail, MapPin, MessageCircle, Navigation, Phone, Youtube } from 'lucide-react';
import { SITE, formatTime, telHref, whatsappLink } from '../../data/site';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { PrayerForm } from './PrayerForm';

const MAP_EMBED = `https://www.google.com/maps?q=${SITE.venue.lat},${SITE.venue.lng}&z=16&output=embed`;

export function Visit() {
  const whatsapp = whatsappLink();
  return (
    <section id="visit" aria-labelledby="visit-title" className="scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading id="visit-title" eyebrow="Visit and contact" title="Come and see us">
            <p>We would love to welcome you in person. Here is how to find us and how to reach us.</p>
          </SectionHeading>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="card h-full space-y-6 p-6 sm:p-8">
              <div>
                <h3 className="flex items-center gap-2 font-heading text-xl font-medium text-lilac-100">
                  <MapPin className="h-5 w-5 text-lilac-300" aria-hidden="true" />
                  {SITE.venue.name}
                </h3>
                <address className="mt-2 not-italic text-mauve-300 leading-relaxed">{SITE.venue.address}</address>
                <ul className="mt-3 space-y-1 text-sm text-lilac-200">
                  {SITE.meetings.map((m) => (
                    <li key={m.id}>
                      {m.day}s {formatTime(m.time)} {SITE.timezoneLabel} · {m.name}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a href={SITE.venue.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    Get directions
                  </a>
                  <a href={SITE.venue.mapsLink} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                    Open in Google Maps
                  </a>
                </div>
              </div>

              <div className="border-t border-lilac-300/10 pt-6">
                <h3 className="font-heading text-xl font-medium text-lilac-100">Call or write</h3>
                <ul className="mt-3 divide-y divide-lilac-300/10">
                  {SITE.phones.map((p) => (
                    <li key={p.number}>
                      <a href={telHref(p.number)} className="flex min-h-11 flex-wrap items-center justify-between gap-x-4 py-1.5 text-lilac-100 hover:text-lilac-200">
                        <span className="text-sm text-mauve-300">{p.label}</span>
                        <span className="inline-flex items-center gap-2 font-bold tabular-nums">
                          <Phone className="h-4 w-4 text-lilac-300" aria-hidden="true" />
                          {p.number}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-3">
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
              </div>

              <div className="border-t border-lilac-300/10 pt-6">
                <h3 className="font-heading text-xl font-medium text-lilac-100">Follow us</h3>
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
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-3">
            <div className="card h-full min-h-80 overflow-hidden">
              <iframe
                src={MAP_EMBED}
                title={`Map showing ${SITE.venue.name}, Rayfield, Jos`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-80 w-full border-0"
              />
            </div>
          </Reveal>
        </div>

        <div id="prayer" className="mt-12 scroll-mt-24">
          <Reveal>
            <PrayerForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
