import { whiteBanners } from '../../data/photos';
import { Photo } from '../ui/Photo';

/**
 * A full-bleed photograph between Give and Visit: a breath of the real gathering before the contact details,
 * shown clean (no scrim, no words). Decorative; the gallery carries the same photo with its description.
 */
export function PhotoBand() {
  return (
    <div aria-hidden="true" className="relative h-[60svh] overflow-hidden bg-ink-900 lg:h-[78svh]">
      <Photo
        photo={whiteBanners}
        sizes="(orientation: portrait) 90svh, 100vw"
        decorative
        className="absolute inset-0 h-full w-full object-cover"
      />
      <span className="light-rule absolute inset-x-0 top-0" />
      <span className="light-rule absolute inset-x-0 bottom-0" />
    </div>
  );
}
