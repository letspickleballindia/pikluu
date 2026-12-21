'use client';

import { motion } from 'motion/react';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { LPI_EASE } from '@/components/MotionPrimitives';

let hasCompletedInitialHydration = false;

/**
 * Smooth GPU-composited route entrance with zero layout shift (CLS = 0):
 * - Initial SSR + hydration render ALWAYS paints at opacity: 1 (zero LCP delay, zero hydration mismatch).
 * - After initial mount completes (tracked safely in useEffect), every client-side <Link> navigation
 *   plays a crisp 320ms fade/slide entrance.
 */
export default function Template({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [shouldAnimate] = useState(() => hasCompletedInitialHydration);

  useEffect(() => {
    hasCompletedInitialHydration = true;
  }, []);

  if (!shouldAnimate) {
    return <div key={pathname}>{children}</div>;
  }

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: LPI_EASE }}
    >
      {children}
    </motion.div>
  );
}
