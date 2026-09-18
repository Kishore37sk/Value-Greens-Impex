import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

/**
 * Page transition.
 *
 * Deliberately restrained: a short opacity and 12px lift, no overlay wipe and
 * no loading screen, so navigation feels instant rather than staged. The exit
 * is faster than the entrance, which is what makes a transition read as snappy
 * instead of sluggish.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{
        opacity: 1,
        y: 0,
        transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
      }}
      exit={{
        opacity: 0,
        y: -8,
        transition: { duration: 0.22, ease: [0.62, 0, 0.35, 1] },
      }}
    >
      {children}
    </motion.div>
  );
}
