import { lazy, useLayoutEffect } from 'react';
import { markSectionsReady } from './lib/scroll';
import { MotionConfig } from 'framer-motion';
import { PlanVisit } from './components/sections/PlanVisit';
import { Gatherings } from './components/sections/Gatherings';
import { Story } from './components/sections/Story';
import { Statement } from './components/sections/Statement';
import { Gallery } from './components/sections/Gallery';
import { Give } from './components/sections/Give';
import { Visit } from './components/sections/Visit';
import { PhotoBand } from './components/sections/PhotoBand';
import { Pour } from './components/ui/Pour';
// Sections that appear only once their content file has real entries (src/data/leadership.ts, beliefs.ts, faq.ts,
// testimonies.ts); each renders nothing until then
import { Leadership } from './components/sections/Leadership';
import { Beliefs } from './components/sections/Beliefs';
import { Faq } from './components/sections/Faq';
import { Testimonies } from './components/sections/Testimonies';

// Watch, with the whole video library, is a chunk of its own: App.tsx starts loading it alongside this one, and the
// sections appear together once both have arrived (nothing here has a Suspense boundary of its own)
const Watch = lazy(() => import('./components/sections/Watch').then((m) => ({ default: m.Watch })));

/**
 * Every section after the hero, loaded as its own chunk (App.tsx lazy-loads it) so the first script is only
 * React, the header and the hero. framer-motion lives here too: nothing above the fold uses it.
 */
export default function BelowFold() {
  // Everything here commits at once (Watch included), so the section a link asked for (/#give) is in place now.
  // Before the browser paints: a link to the next gathering, already on screen in the first HTML, would otherwise
  // be seen jumping as the sections arrive above it.
  useLayoutEffect(markSectionsReady, []);
  return (
    // Follow the visitor's "reduce motion" setting for every framer-motion animation
    <MotionConfig reducedMotion="user">
      <Story />
      <Leadership />
      <Beliefs />
      <Statement />
      <Gatherings />
      <PlanVisit />
      <Faq />
      <Watch />
      <Gallery />
      <Testimonies />
      <Give />
      <PhotoBand />
      <Visit />
      <Pour />
    </MotionConfig>
  );
}
