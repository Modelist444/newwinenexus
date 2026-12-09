import type { ReactNode } from 'react';

/**
 * Eyebrow + display h2 + optional lede. Colours come from the section theme
 * (theme-dark / theme-plum / theme-paper / theme-photo). Wrap emphasised words in <em>
 * to set them in the italic serif.
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  children,
  align = 'left',
  split = false,
  medium = false,
  className = '',
}: {
  id: string;
  /** Left out under a movement mark: the movement is then the section's label */
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  align?: 'left' | 'center';
  /** Large screens: heading on the left, lede on the right, aligned to the baseline */
  split?: boolean;
  /** The medium heading size, for ivory sections (dark chapter sections keep the large one) */
  medium?: boolean;
  className?: string;
}) {
  const centered = align === 'center';
  if (split) {
    return (
      <div className={`grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end lg:gap-16 ${className}`}>
        <div>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2 id={id} className={`h-display ${eyebrow ? 'mt-5' : ''} ${medium ? 'is-medium' : ''}`}>
            {title}
          </h2>
        </div>
        {children && <div className="lede lg:pb-2">{children}</div>}
      </div>
    );
  }
  return (
    <div className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className={`h-display ${eyebrow ? 'mt-5' : ''} ${medium ? 'is-medium' : ''}`}>
        {title}
      </h2>
      {children && <div className={`lede mt-6 ${centered ? 'mx-auto' : ''}`}>{children}</div>}
    </div>
  );
}
