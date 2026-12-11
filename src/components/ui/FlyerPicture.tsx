import { FLYER_WIDTHS, type EventFlyer } from '../../data/events';

const set = (stem: string, kind: 'portrait' | 'landscape', ext: 'avif' | 'webp') =>
  FLYER_WIDTHS[kind].map((w) => `/images/events/${stem}-${kind}-${w}.${ext} ${w}w`).join(', ');

/**
 * An event flyer, art directed: the portrait flyer on phones, the landscape one from `wideFrom` up. The display copies
 * (AVIF, WebP; public/images/events/) carry their own width and height, so the space is held before they load.
 * Lazy: never part of the first paint.
 */
export function FlyerPicture({
  flyer,
  sizes,
  wideSizes,
  wideFrom = 768,
  decorative = false,
  className = '',
}: {
  flyer: EventFlyer;
  /** sizes for the portrait flyer (phones) */
  sizes: string;
  /** sizes for the landscape flyer (from wideFrom up) */
  wideSizes: string;
  wideFrom?: number;
  /** When the words beside it already say what it says */
  decorative?: boolean;
  className?: string;
}) {
  const wide = `(min-width: ${wideFrom}px)`;
  const p = flyer.portrait;
  const l = flyer.landscape;
  return (
    <picture>
      <source media={wide} type="image/avif" srcSet={set(flyer.stem, 'landscape', 'avif')} sizes={wideSizes} width={l.width} height={l.height} />
      <source media={wide} type="image/webp" srcSet={set(flyer.stem, 'landscape', 'webp')} sizes={wideSizes} width={l.width} height={l.height} />
      <source type="image/avif" srcSet={set(flyer.stem, 'portrait', 'avif')} sizes={sizes} width={p.width} height={p.height} />
      <img
        src={`/images/events/${flyer.stem}-portrait-${FLYER_WIDTHS.portrait[1]}.webp`}
        srcSet={set(flyer.stem, 'portrait', 'webp')}
        sizes={sizes}
        width={p.width}
        height={p.height}
        alt={decorative ? '' : flyer.alt}
        loading="lazy"
        decoding="async"
        className={className}
      />
    </picture>
  );
}
