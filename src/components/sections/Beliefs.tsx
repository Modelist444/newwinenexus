import { BELIEFS, BELIEFS_INTRO } from '../../data/beliefs';
import { Reveal } from '../ui/Reveal';

/**
 * "What we believe": the statement of faith from src/data/beliefs.ts, one numbered belief per row, in the ministry's
 * own words. With no entries the section is not rendered at all.
 */
export function Beliefs() {
  if (BELIEFS.length === 0) return null;
  return (
    <section id="beliefs" aria-labelledby="beliefs-title" className="theme-plum section-y scroll-mt-16">
      <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">Statement of faith</p>
          <h2 id="beliefs-title" className="h-display mt-5">
            What we <em>believe</em>
          </h2>
          {BELIEFS_INTRO && <p className="lede mt-6">{BELIEFS_INTRO}</p>}
        </Reveal>
        <ol className="border-t border-line-strong">
          {BELIEFS.map((b, i) => (
            <Reveal as="li" key={b.id} className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-4 border-b border-line-strong py-8 sm:grid-cols-[5rem_minmax(0,1fr)]">
              <span aria-hidden="true" className="numeral text-3xl text-accent sm:text-4xl">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-2xl sm:text-3xl">{b.title}</h3>
                <div className="mt-4 space-y-4 text-fg">
                  {b.statement.split(/\n\s*\n/).map((p, k) => (
                    <p key={k}>{p.trim()}</p>
                  ))}
                </div>
                {b.scriptures && b.scriptures.length > 0 && (
                  <p className="mt-4 text-sm font-bold text-accent">{b.scriptures.join(' · ')}</p>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
