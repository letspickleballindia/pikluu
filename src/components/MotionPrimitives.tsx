'use client';

import { motion, type HTMLMotionProps } from 'motion/react';
import type { ReactNode } from 'react';

export const LPI_EASE = [0.22, 1, 0.36, 1] as const;

export const LPI_VIEWPORT = {
  once: true,
  amount: 0.15,
} as const;

interface RevealBlockProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
}

/** GPU-composited scroll reveal (content stays opacity:1 so SSR, Googlebot, and full-page screenshots never show blank bands). */
export function RevealBlock({
  children,
  delay = 0,
  y = 14,
  duration = 0.42,
  className,
  ...rest
}: RevealBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 1, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration, delay, ease: LPI_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface RevealStaggerProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  stagger?: number;
}

export function RevealStagger({
  children,
  stagger = 0.05,
  className,
  ...rest
}: RevealStaggerProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger } },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface RevealItemProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  y?: number;
  duration?: number;
}

export function RevealItem({
  children,
  y = 12,
  duration = 0.38,
  className,
  ...rest
}: RevealItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 1, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration, ease: LPI_EASE },
        },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Tactile hover/press lift wrapper for interactive cards. */
export function HoverCard({
  children,
  className,
  ...rest
}: HTMLMotionProps<'div'> & { children: ReactNode }) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.22, ease: LPI_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
