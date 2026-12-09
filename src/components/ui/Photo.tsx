import type { CSSProperties } from 'react';
import { LIBRARY_WIDTHS, PHOTO_WIDTHS, type Photo as PhotoData } from '../../data/photos';

const list = (id: string, format: 'avif' | 'webp', widths: readonly number[], dir = 'photos') =>
  [...widths]
    .sort((a, b) => a - b)
    .map((w) => `/images/${dir}/${id}-${w}.${format} ${w}w`)
    .join(', ');
const srcset = (photo: PhotoData, format: 'avif' | 'webp', extra: readonly number[] = []) =>
  photo.dir === 'library' ? list(photo.id, format, LIBRARY_WIDTHS[format], 'library') : list(photo.id, format, [...PHOTO_WIDTHS[format], ...extra]);

/** Art direction: another crop of the same photo for some screens, exported as `${id}-${width}.avif` and `.webp` */
export interface PhotoCrop {
  id: string;
  widths: readonly number[];
  /** When to use it, e.g. "(max-width: 639px)" */
  media: string;
  sizes: string;
}

/**
 * A ministry photo from src/data/photos.ts: AVIF first (400 to 2400 px), WebP fallback (400 to 1600 px),
 * width and height for layout, the focal point as object-position, and the tiny blurred preview behind it
 * while it loads. `priority` is for the one photo that is part of the first paint (the hero). Photos are always
 * shown in their true colour: no tint, blend or opacity is ever put on them (see docs/brand.md).
 */
export function Photo({
  photo,
  sizes,
  className = '',
  style,
  priority = false,
  decorative = false,
  focal,
  extraWidths,
  crop,
  blur = true,
}: {
  photo: PhotoData;
  /** The sizes attribute: how wide the photo is shown, e.g. "(min-width: 1024px) 50vw, 100vw" */
  sizes: string;
  className?: string;
  style?: CSSProperties;
  priority?: boolean;
  /** Purely decorative here (the words beside it say the same thing): empty alt */
  decorative?: boolean;
  /** Override the stored focal point, in percent */
  focal?: readonly [number, number];
  /** Extra exported widths for this photo only (the hero has a 1200 px file) */
  extraWidths?: readonly number[];
  /** A different crop for small screens (the hero's phone crop) */
  crop?: PhotoCrop;
  /**
   * The blurred preview behind the photo while it loads. Off for photos far down the page: lazy loading fetches them
   * well before they are reached, and each preview adds a few hundred bytes the first screen has to wait for. They
   * load on a plain dark tone instead.
   */
  blur?: boolean;
}) {
  const [x, y] = focal ?? photo.focal;
  const id = photo.id;
  return (
    <picture>
      {crop && <source media={crop.media} type="image/avif" srcSet={list(crop.id, 'avif', crop.widths)} sizes={crop.sizes} />}
      {crop && <source media={crop.media} type="image/webp" srcSet={list(crop.id, 'webp', crop.widths)} sizes={crop.sizes} />}
      <source type="image/avif" srcSet={srcset(photo, 'avif', extraWidths)} sizes={sizes} />
      <source type="image/webp" srcSet={srcset(photo, 'webp', extraWidths)} sizes={sizes} />
      <img
        src={`/images/${photo.dir ?? 'photos'}/${id}-800.webp`}
        alt={decorative ? '' : photo.alt}
        width={photo.width}
        height={photo.height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        className={className}
        style={{
          objectPosition: `${x}% ${y}%`,
          ...(priority
            ? null
            : photo.tone
              ? { backgroundColor: photo.tone }
              : blur
              ? { backgroundImage: `url(${photo.placeholder})`, backgroundSize: 'cover', backgroundPosition: `${x}% ${y}%` }
              : { backgroundColor: 'var(--color-ink-800)' }),
          ...style,
        }}
      />
    </picture>
  );
}
