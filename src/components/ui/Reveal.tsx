import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

/** Fade and lift content in once as it scrolls into view. MotionConfig turns this off for reduced motion. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.5, ease: 'easeOut', delay: Math.min(delay, 0.3) }}
    >
      {children}
    </motion.div>
  );
}
