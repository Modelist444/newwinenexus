import { Facebook, Mail, MapPin, MessageCircle, Youtube } from 'lucide-react';
import { SITE, formatTime, whatsappLink } from '../../data/site';
import { onAnchorClick } from '../../lib/scroll';
import { LogoMark } from '../ui/Logo';

const linkClass = 'inline-flex min-h-11 items-center gap-2 text-fg transition-colors hover:text-fg-strong';

export function SiteFooter() {
  const whatsapp = whatsappLink();
  const year = new Date().getFullYear();

  return (
    <footer className="theme-dark relative overflow-hidden !bg-ink-950 pb-28 pt-20 lg:pb-12">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-champagne-300/40 to-transparent" />
      <div className="container-x">
        {/* Large wordmark */}
        <div className="flex flex-col gap-8 border-b border-line pb-14 lg:flex-row lg:items-end lg:justify-between">
          <p className="font-heading text-[clamp(2.75rem,8vw,6.5rem)] font-medium leading-[0.92] tracking-[-0.03em] text-fg-strong [word-spacing:0.08em]">
            New Wine
            <br />
            School of the <em className="font-serif font-normal italic tracking-[-0.01em] text-champagne-300">Spirit</em>
          </p>
          <div className="flex items-center gap-4">
            <span className="rounded-full shadow-[0_0_40px_6px_rgb(254_218_182/0.18)]">
              <LogoMark size={96} />
            </span>
            <p className="eyebrow whitespace-nowrap">{SITE.tagline}</p>
          </div>
        </div>

        <div className="grid gap-10 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="text-lg">Meeting times</h2>
            <ul className="mt-4 space-y-4">
              {SITE.meetings.map((m) => (
                <li key={m.id}>
                  <span className="block font-bold text-fg-strong">
                    {m.day}s, {formatTime(m.time)} {SITE.timezoneLabel}
                  </span>
                  <span className="text-fg-muted">{m.name}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-lg">Find us</h2>
            <address className="mt-4 not-italic">
              <span className="block font-bold text-fg-strong">{SITE.venue.name}</span>
              <span className="text-fg-muted">{SITE.venue.address}</span>
            </address>
            <a href={SITE.venue.directionsUrl} target="_blank" rel="noopener noreferrer" className={`${linkClass} mt-2 font-bold`}>
              <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
              Directions
            </a>
          </div>

          <div>
            <h2 className="text-lg">Stay connected</h2>
            <ul className="mt-3">
              <li>
                <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <Youtube className="h-4 w-4 text-accent" aria-hidden="true" />
                  YouTube
                </a>
              </li>
              <li>
                <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <Facebook className="h-4 w-4 text-accent" aria-hidden="true" />
                  Facebook
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.emails.primary}`} className={`${linkClass} break-all`}>
                  <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  {SITE.emails.primary}
                </a>
              </li>
              {whatsapp && (
                <li>
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    <MessageCircle className="h-4 w-4 text-accent" aria-hidden="true" />
                    WhatsApp
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h2 className="text-lg">Give</h2>
            <p className="mt-4 text-fg-muted">Support the work of the ministry in Jos and beyond.</p>
            <a href="#give" onClick={onAnchorClick} className="btn btn-accent mt-5">
              Ways to give
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-line pt-6 text-sm text-fg-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <span suppressHydrationWarning>{year}</span> {SITE.name}. Jos, Plateau State, Nigeria.
          </p>
          <a href="#top" onClick={onAnchorClick} className="inline-flex min-h-11 items-center self-start font-bold text-fg hover:text-fg-strong">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
