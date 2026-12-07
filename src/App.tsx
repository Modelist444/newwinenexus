import { SiteHeader } from './components/layout/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter';
import { Hero } from './components/sections/Hero';
import { PlanVisit } from './components/sections/PlanVisit';
import { MobileActionBar } from './components/layout/MobileActionBar';
import { Gatherings } from './components/sections/Gatherings';
import { About } from './components/sections/About';
import { Watch } from './components/sections/Watch';
import Gallery from './components/Gallery';
import { Give } from './components/sections/Give';
import { Visit } from './components/sections/Visit';

export default function App() {
  return (
    <div className="relative min-h-screen bg-ink-900 font-body text-lilac-100">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] btn btn-primary">
        Skip to content
      </a>
      <SiteHeader />

      <main id="main">
        <Hero />
        <PlanVisit />
        <Gatherings />
        <About />
        <Watch />
        <Gallery />

        <Give />

        <Visit />
      </main>

      <SiteFooter />
      <MobileActionBar />
    </div>
  );
}
