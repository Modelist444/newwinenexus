import { useState } from 'react';
import { ArrowRight, Quote } from 'lucide-react';
import { SHOWN_TESTIMONIES, type Testimony } from '../../data/testimonies';
import { Modal } from '../ui/Modal';
import { Reveal } from '../ui/Reveal';

const paragraphs = (text: string) => text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
const formatDate = (iso?: string) =>
  iso ? new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '';

/**
 * "Testimonies": stories from src/data/testimonies.ts that have permission given. Each card shows the opening of a
 * story; the full story opens in a reader. With none to show the section is not rendered at all.
 */
export function Testimonies() {
  const [open, setOpen] = useState<Testimony | null>(null);
  if (SHOWN_TESTIMONIES.length === 0) return null;
  return (
    <section id="testimonies" aria-labelledby="testimonies-title" className="theme-plum section-y scroll-mt-16">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Testimonies</p>
          <h2 id="testimonies-title" className="h-display mt-5">
            What God has <em>done</em>
          </h2>
          <p className="lede mt-6">Stories shared by people in our church family, in their own words and with their permission.</p>
        </Reveal>

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SHOWN_TESTIMONIES.map((t, i) => (
            <Reveal as="li" key={t.id} delay={i * 0.06} className="h-full">
              <article aria-labelledby={`testimony-${t.id}`} className="surface-2 flex h-full flex-col p-7 sm:p-8">
                <Quote className="h-7 w-7 text-accent" aria-hidden="true" />
                <h3 id={`testimony-${t.id}`} className="mt-5 text-2xl">
                  {t.title}
                </h3>
                <p className="mt-4 line-clamp-5 text-fg">{paragraphs(t.story)[0]}</p>
                <p className="mt-6 text-sm font-bold text-fg-strong">
                  {t.name}
                  {t.date && <span className="font-normal text-fg-muted"> · {formatDate(t.date)}</span>}
                </p>
                <button type="button" onClick={() => setOpen(t)} className="link-quiet mt-auto inline-flex min-h-11 items-center gap-2 self-start pt-5">
                  Read the full story
                  <span className="sr-only">: {t.title}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>

      {/* The reader: the whole story, set for reading */}
      <Modal open={!!open} onClose={() => setOpen(null)} labelledBy="testimony-reader-title" className="!max-w-2xl">
        {open && (
          <article className="p-3 sm:p-6">
            <p className="eyebrow">Testimony</p>
            <h2 id="testimony-reader-title" className="mt-5 text-3xl sm:text-4xl">
              {open.title}
            </h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-fg">
              {paragraphs(open.story).map((p, k) => (
                <p key={k}>{p}</p>
              ))}
            </div>
            <p className="mt-8 border-t border-line pt-5 font-bold text-fg-strong">
              {open.name}
              {open.date && <span className="font-normal text-fg-muted"> · {formatDate(open.date)}</span>}
            </p>
          </article>
        )}
      </Modal>
    </section>
  );
}
