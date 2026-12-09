import { SHOWN_LEADERS } from '../../data/leadership';
import { Reveal } from '../ui/Reveal';

/**
 * "Our leadership": people from src/data/leadership.ts who have a bio or a photo. A name alone is never shown as a
 * card, and with nobody to show the section is not rendered at all.
 */
export function Leadership() {
  if (SHOWN_LEADERS.length === 0) return null;
  const single = SHOWN_LEADERS.length === 1;
  return (
    <section id="leadership" aria-labelledby="leadership-title" className="theme-paper section-y scroll-mt-16 border-t border-line">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Our leadership</p>
          <h2 id="leadership-title" className="h-display is-medium mt-5">
            The people who <em>serve</em> you
          </h2>
        </Reveal>
        <ul className={`mt-14 grid gap-x-10 gap-y-16 ${single ? '' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
          {SHOWN_LEADERS.map((l, i) => (
            <Reveal as="li" key={l.id} delay={i * 0.06}>
              <article
                aria-labelledby={`leader-${l.id}`}
                className={single && l.photo?.src ? 'grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-end md:gap-16' : ''}
              >
                {l.photo?.src && (
                  <div className="frame overflow-hidden rounded-card">
                    <img src={l.photo.src} alt={l.photo.alt} loading="lazy" decoding="async" width={800} height={1000} className="aspect-[4/5] h-auto w-full object-cover" />
                  </div>
                )}
                <div className={l.photo?.src && !single ? 'mt-6' : ''}>
                  {l.title && <p className="text-sm font-bold uppercase tracking-[0.16em] text-accent">{l.title}</p>}
                  <h3 id={`leader-${l.id}`} className="mt-3 text-3xl sm:text-4xl">
                    {l.name}
                  </h3>
                  {l.bio && (
                    <div className="mt-5 max-w-prose space-y-4 text-fg">
                      {l.bio.split(/\n\s*\n/).map((p, k) => (
                        <p key={k}>{p.trim()}</p>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
