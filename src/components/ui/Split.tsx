import { Children, cloneElement, isValidElement, useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactElement, type ReactNode } from 'react';

/**
 * Splits a heading into words that rise out of a mask one after another (CSS in index.css: .split-word,
 * .split-inner, .split-play). Words stay real text, so screen readers and search engines read the heading
 * normally. Elements inside (an <em>, a <br>) are kept and count as one word each.
 *
 * play="load": plays on the first paint (prerendered HTML, no JavaScript needed), for the hero.
 * play="view": plays when it scrolls into view. Without JavaScript the text is simply shown.
 * Reduced motion: the global rule in index.css turns the animation off, so the words just appear.
 */
export function Split({
  as: Tag = 'span',
  children,
  className = '',
  play = 'view',
  delay = 0,
  id,
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  play?: 'load' | 'view';
  /** Start delay in milliseconds */
  delay?: number;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(play === 'load');

  useEffect(() => {
    if (play === 'load' || inView) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [play, inView]);

  let i = 0;
  const word = (content: ReactNode, key: string) => (
    <span key={key} className="split-word">
      <span className="split-inner" style={{ '--i': i++ } as CSSProperties}>
        {content}
      </span>
    </span>
  );

  const split = (node: ReactNode, path: string): ReactNode[] =>
    Children.toArray(node).flatMap((child, c) => {
      const key = `${path}.${c}`;
      if (typeof child === 'string' || typeof child === 'number') {
        return String(child)
          .split(/(\s+)/)
          .filter(Boolean)
          .map((part, w) => (/^\s+$/.test(part) ? ' ' : word(part, `${key}.${w}`)));
      }
      if (isValidElement(child)) {
        const el = child as ReactElement<{ children?: ReactNode }>;
        // A line break stays a line break; any other element rises as one word
        if (el.type === 'br') return [cloneElement(el, { key })];
        return [word(el, key)];
      }
      return [];
    });

  return (
    <Tag
      ref={ref}
      id={id}
      className={`${className} ${inView ? 'split-play' : 'split-wait'}`}
      style={{ '--d': `${delay}ms` } as CSSProperties}
    >
      {split(children, 's')}
    </Tag>
  );
}
