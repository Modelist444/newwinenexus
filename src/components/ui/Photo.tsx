import type { CSSProperties } from 'react';
import { PHOTO_WIDTHS, type Photo as PhotoData } from '../../data/photos';

const srcset = (id: string, format: 'avif' | 'webp', extra: readonly number[] = []) =>
  [...PHOTO_WIDTHS[format], ...extra]
    .sort((a, b) => a - b)
    .map((w) => `/images/photos/${id}-${w}.${format} ${w}w`)
    .join(', ');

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
  /** Extra exported widths for this photo only (the hero has a 1200 px file for narrow phones) */
  extraWidths?: readonly number[];
}) {
  const [x, y] = focal ?? photo.focal;
  const id = photo.id;
  return (
    <picture>
      <source type="image/avif" srcSet={srcset(id, 'avif', extraWidths)} sizes={sizes} />
      <source type="image/webp" srcSet={srcset(id, 'webp', extraWidths)} sizes={sizes} />
      <img
        src={`/images/photos/${id}-800.webp`}
        alt={decorative ? '' : photo.alt}
        width={photo.width}
        height={photo.height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        className={className}
        style={{
          objectPosition: `${x}% ${y}%`,
          ...(priority ? null : { backgroundImage: `url(${photo.placeholder})`, backgroundSize: 'cover', backgroundPosition: `${x}% ${y}%` }),
          ...style,
        }}
      />
    </picture>
  );
}
