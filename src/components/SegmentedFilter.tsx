'use client';

import { useId } from 'react';
import { motion } from 'motion/react';

interface SegmentedFilterProps<T extends string> {
  options: readonly T[];
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
  layoutId?: string;
}

/**
 * Responsive collision-free segmented filter:
 * - Mobile (< 768px): wraps cleanly into full-size pill chips so text never overlaps or clips
 *   without shrinking fonts below 17px.
 * - Tablet / Desktop (>= 768px): renders a sleek single-row editorial capsule with shared layoutId.
 */
export function SegmentedFilter<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  layoutId,
}: SegmentedFilterProps<T>) {
  const autoId = useId();
  const pillId = layoutId ?? `lpi-seg-pill-${autoId}`;

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="flex shrink-0 flex-wrap items-center gap-2 md:inline-flex md:flex-nowrap md:gap-0 md:rounded-full md:border md:border-[#111b16]/10 md:bg-[#eef3ec] md:p-1 dark:md:border-white/14 dark:md:bg-[#162a20]"
    >
      {options.map((item) => {
        const isSelected = value === item;
        return (
          <button
            key={item}
            type="button"
            className="lpi-seg__btn shrink-0 bg-[#eef3ec] dark:bg-[#162a20] md:bg-transparent dark:md:bg-transparent"
            aria-pressed={isSelected}
            onClick={() => onChange(item)}
          >
            {isSelected ? (
              <motion.span
                layoutId={pillId}
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-[#0f2119] dark:bg-[#d0f2bb]"
                transition={{ type: 'spring', stiffness: 460, damping: 36 }}
              />
            ) : null}
            <span className="relative z-10">{item}</span>
          </button>
        );
      })}
    </div>
  );
}
