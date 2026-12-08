import { MotionConfig } from 'framer-motion';
import { PlanVisit } from './components/sections/PlanVisit';
import { Gatherings } from './components/sections/Gatherings';
import { Story } from './components/sections/Story';
import { Statement } from './components/sections/Statement';
import { Watch } from './components/sections/Watch';
import { Gallery } from './components/sections/Gallery';
import { Give } from './components/sections/Give';
import { Visit } from './components/sections/Visit';
import { PhotoBand } from './components/sections/PhotoBand';
import { Pour } from './components/ui/Pour';

/**
 * Every section after the hero, loaded as its own chunk (App.tsx lazy-loads it) so the first script is only
 * React, the header and the hero. framer-motion lives here too: nothing above the fold uses it.
 */
export default function BelowFold() {
  return (
    // Follow the visitor's "reduce motion" setting for every framer-motion animation
    <MotionConfig reducedMotion="user">
      <Story />
      <Statement />
      <Gatherings />
      <PlanVisit />
      <Watch />
      <Gallery />
      <Give />
      <PhotoBand />
      <Visit />
      <Pour />
    </MotionConfig>
  );
}
