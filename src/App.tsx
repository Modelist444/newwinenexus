import { useEffect, useRef, useState } from 'react';
import { BackgroundMedia } from './components/BackgroundMedia';
import { SiteHeader } from './components/layout/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import Gallery from './components/Gallery';
import { SectionHeading } from './components/ui/SectionHeading';
import { Reveal } from './components/ui/Reveal';
import { EventCard } from './components/EventCard';
import { SermonCard } from './components/SermonCard';
import { BankDetails } from './components/BankDetails';
import { ContactForm } from './components/ContactForm';
import { LocationMap } from './components/LocationMap';
import { CHURCH_EVENTS, SERMONS, BANK_ACCOUNTS } from './data/churchData';
import type { Sermon } from './types';

const sectionClass = 'scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28 lg:px-8';

export default function App() {
  const [selectedSermon, setSelectedSermon] = useState<Sermon | null>(null);
  const sermonCloseRef = useRef<HTMLButtonElement>(null);

  // Sermon player: Esc closes it, the page behind stops scrolling, focus moves to the
  // close button and returns to the button that opened the player.
  useEffect(() => {
    if (!selectedSermon) return;
    const opener = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    sermonCloseRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedSermon(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      root.style.overflow = previousOverflow;
      opener?.focus?.();
    };
  }, [selectedSermon]);

  const embedUrl = (url: string) => {
    const id = url.match(/(?:youtu\.be\/|watch\?v=|live\/)([\w-]{6,})/)?.[1];
    return id ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1` : url;
  };

  return (
    <div className="relative min-h-screen text-lilac-100 font-body overflow-x-clip">
      <BackgroundMedia />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] btn btn-primary">
        Skip to content
      </a>
      <SiteHeader />

      <main id="main">
        <Hero />

        <section id="gatherings" aria-labelledby="gatherings-title" className={`${sectionClass} bg-night-950/70`}>
          <div className="mx-auto max-w-7xl space-y-10">
            <Reveal>
              <SectionHeading id="gatherings-title" eyebrow="Gatherings" title="Meet with us" />
            </Reveal>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {CHURCH_EVENTS.map((evt) => (
                <EventCard key={evt.id} event={evt} />
              ))}
            </div>
          </div>
        </section>

        <About />

        <section id="watch" aria-labelledby="watch-title" className={`${sectionClass} bg-night-950/70`}>
          <div className="mx-auto max-w-7xl space-y-10">
            <Reveal>
              <SectionHeading id="watch-title" eyebrow="Watch" title="Teachings and services online" />
            </Reveal>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {SERMONS.map((sermon) => (
                <SermonCard key={sermon.id} sermon={sermon} onPlay={setSelectedSermon} />
              ))}
            </div>
          </div>
        </section>

        <Gallery />

        <section id="give" aria-labelledby="give-title" className={`${sectionClass} bg-night-950/70`}>
          <div className="mx-auto max-w-7xl space-y-10">
            <Reveal>
              <SectionHeading id="give-title" eyebrow="Give" title="Support the ministry" />
            </Reveal>
            <BankDetails accounts={BANK_ACCOUNTS} />
          </div>
        </section>

        <section id="visit" aria-labelledby="visit-title" className={sectionClass}>
          <div className="mx-auto max-w-7xl space-y-16">
            <Reveal>
              <SectionHeading id="visit-title" eyebrow="Visit and contact" title="Come and see us" />
            </Reveal>
            <LocationMap />
            <ContactForm />
          </div>
        </section>
      </main>

      <SiteFooter />

      {selectedSermon && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-2 sm:p-4">
          <div onClick={() => setSelectedSermon(null)} className="absolute inset-0 bg-night-950/95" />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="sermon-modal-title"
            className="relative z-10 w-full max-w-4xl space-y-4 rounded-card border border-lilac-300/10 bg-night-900 p-4 sm:p-6 md:p-8"
          >
            <button
              ref={sermonCloseRef}
              onClick={() => setSelectedSermon(null)}
              className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-lilac-200 text-night-950 hover:bg-lilac-100 sm:right-4 sm:top-4"
              aria-label="Close player"
            >
              ✕
            </button>
            <h3 id="sermon-modal-title" className="pr-14 font-heading text-2xl font-medium text-lilac-100 sm:text-3xl">
              {selectedSermon.title}
            </h3>
            <div className="relative aspect-video w-full overflow-hidden rounded-panel bg-night-950">
              <iframe
                src={embedUrl(selectedSermon.youtubeUrl)}
                title={selectedSermon.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
