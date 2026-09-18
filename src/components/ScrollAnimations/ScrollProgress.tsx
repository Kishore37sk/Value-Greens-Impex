import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * A 2px gold hairline across the very top of the page. Deliberately quiet —
 * it reads as a progress cue, not as a feature.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-linear-to-r from-forest-700 via-leaf-500 to-gold-500"
    />
  );
}
