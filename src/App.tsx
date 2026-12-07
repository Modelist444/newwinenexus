import { BackgroundMedia } from './components/BackgroundMedia';
import { SiteHeader } from './components/layout/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter';
import { Hero } from './components/sections/Hero';
import { Gatherings } from './components/sections/Gatherings';
import { About } from './components/sections/About';
import { Watch } from './components/sections/Watch';
import Gallery from './components/Gallery';
import { SectionHeading } from './components/ui/SectionHeading';
import { Reveal } from './components/ui/Reveal';
import { Give } from './components/sections/Give';
import { ContactForm } from './components/ContactForm';
import { LocationMap } from './components/LocationMap';

const sectionClass = 'scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28 lg:px-8';

export default function App() {
  return (
    <div className="relative min-h-screen text-lilac-100 font-body overflow-x-clip">
      <BackgroundMedia />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] btn btn-primary">
        Skip to content
      </a>
      <SiteHeader />

      <main id="main">
        <Hero />
        <Gatherings />
        <About />
        <Watch />
        <Gallery />

        <Give />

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
    </div>
  );
}
