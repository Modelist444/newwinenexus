import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

/**
 * Fade and lift content in once as it scrolls into view. MotionConfig turns this off for reduced motion.
 * `as="li"` keeps lists valid when each item reveals on its own.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as = 'div',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'li';
}) {
  const Tag = as === 'li' ? motion.li : motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: Math.min(delay, 0.3) }}
    >
      {children}
    </Tag>
  );
}
