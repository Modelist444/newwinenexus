import type { ReactNode } from 'react';

/** Eyebrow + h2 + optional intro, used at the top of every section. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  children,
  align = 'left',
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  align?: 'left' | 'center';
}) {
  const centered = align === 'center';
  return (
    <div className={centered ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="mt-3 font-heading font-medium text-3xl sm:text-4xl lg:text-5xl text-lilac-100 tracking-tight leading-[1.1] text-balance">
        {title}
      </h2>
      {children && <div className="mt-4 text-base sm:text-lg text-mauve-300 leading-relaxed">{children}</div>}
    </div>
  );
}
