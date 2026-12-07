import { Facebook, Mail, MapPin, MessageCircle, Youtube } from 'lucide-react';
import { SITE, formatTime, whatsappLink } from '../../data/site';
import { onAnchorClick } from '../../lib/scroll';
import { LogoMark } from '../ui/Logo';

export function SiteFooter() {
  const whatsapp = whatsappLink();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-lilac-300/10 bg-night-950/90 px-4 pt-16 pb-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4 lg:col-span-1">
          <div className="flex items-center gap-3">
            <LogoMark size={44} />
            <p className="font-heading text-lg font-semibold leading-tight text-lilac-100">{SITE.name}</p>
          </div>
          <p className="eyebrow">{SITE.tagline}</p>
        </div>

        <div className="space-y-3">
          <h2 className="font-heading text-base font-medium text-lilac-100">Meeting times</h2>
          <ul className="space-y-2 text-sm text-mauve-300">
            {SITE.meetings.map((m) => (
              <li key={m.id}>
                <span className="text-lilac-200">{m.day}s, {formatTime(m.time)} {SITE.timezoneLabel}</span>
                <span className="block">{m.name}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h2 className="font-heading text-base font-medium text-lilac-100">Find us</h2>
          <address className="not-italic text-sm text-mauve-300 leading-relaxed">
            <span className="text-lilac-200">{SITE.venue.name}</span>
            <span className="block">{SITE.venue.address}</span>
          </address>
          <a href={SITE.venue.directionsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-lilac-200 hover:text-lilac-100">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Directions
          </a>
        </div>

        <div className="space-y-3">
          <h2 className="font-heading text-base font-medium text-lilac-100">Stay connected</h2>
          <ul className="text-sm">
            <li>
              <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-lilac-200 hover:text-lilac-100">
                <Youtube className="h-4 w-4" aria-hidden="true" />
                YouTube
              </a>
            </li>
            <li>
              <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-lilac-200 hover:text-lilac-100">
                <Facebook className="h-4 w-4" aria-hidden="true" />
                Facebook
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.emails.primary}`} className="inline-flex min-h-11 items-center gap-2 text-lilac-200 hover:text-lilac-100 break-all">
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                {SITE.emails.primary}
              </a>
            </li>
            {whatsapp && (
              <li>
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-lilac-200 hover:text-lilac-100">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </li>
            )}
          </ul>
          <a href="#give" onClick={onAnchorClick} className="btn btn-primary mt-2">
            Give
          </a>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-lilac-300/10 pt-6 text-sm text-mauve-400">
        <p>© {year} {SITE.name}. Jos, Plateau State, Nigeria.</p>
      </div>
    </footer>
  );
}
