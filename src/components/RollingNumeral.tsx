import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, type Variants } from 'framer-motion';

interface RollingNumeralProps {
  items: string[];
  activeIndex: number;
  className?: string;
}

const flipVariants: Variants = {
  enter: (dir: number) => ({
    rotateY: dir > 0 ? 90 : -90,
    opacity: 0,
    scale: 0.96,
  }),
  center: {
    rotateY: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (dir: number) => ({
    rotateY: dir > 0 ? -90 : 90,
    opacity: 0,
    scale: 0.96,
  }),
};

export function RollingNumeral({
  items,
  activeIndex,
  className = '',
}: RollingNumeralProps) {
  const safeIndex = Math.max(0, Math.min(activeIndex, items.length - 1));
  const prevIndexRef = useRef(safeIndex);
  const direction = safeIndex >= prevIndexRef.current ? 1 : -1;

  useEffect(() => {
    prevIndexRef.current = safeIndex;
  }, [safeIndex]);

  const current = items[safeIndex] ?? items[0];

  return (
    <div
      aria-live="polite"
      className={`relative w-full select-none ${className}`}
      style={{ perspective: 1200 }}
    >
      <AnimatePresence mode="wait" initial={false} custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          variants={flipVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            duration: 0.42,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            transformStyle: 'preserve-3d',
            backfaceVisibility: 'hidden',
          }}
          className="w-full will-change-transform"
        >
          <svg
            viewBox="0 0 297 220"
            className="w-full h-auto block overflow-visible"
            role="img"
            aria-label={current}
          >
            <text
              x="0"
              y="196"
              fill="none"
              stroke="var(--fg)"
              strokeWidth="1.25"
              vectorEffect="non-scaling-stroke"
              style={{
                fontFamily: '"DM Mono", monospace',
                fontSize: '246px',
                fontWeight: 300,
                letterSpacing: '-0.04em',
              }}
            >
              {current}
            </text>
          </svg>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
