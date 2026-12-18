import { motion } from 'framer-motion';

interface RollingNumeralProps {
  items: string[];
  activeIndex: number;
  className?: string;
}

export function RollingNumeral({
  items,
  activeIndex,
  className = '',
}: RollingNumeralProps) {
  const safeIndex = Math.max(0, Math.min(activeIndex, items.length - 1));

  return (
    <div
      aria-live="polite"
      className={`relative overflow-hidden select-none text-stroke-numeral h-[1.05em] leading-[1.05em] ${className}`}
    >
      <motion.div
        animate={{ y: `-${safeIndex * 100}%` }}
        transition={{
          type: 'spring',
          stiffness: 170,
          damping: 24,
          mass: 0.9,
        }}
        className="flex flex-col will-change-transform"
      >
        {items.map((num, idx) => {
          const isActive = idx === safeIndex;
          return (
            <motion.span
              key={num}
              animate={{
                opacity: isActive ? 1 : 0.25,
                scale: isActive ? 1 : 0.9,
              }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="block h-[1.05em] leading-[1.05em] origin-left"
            >
              {num}
            </motion.span>
          );
        })}
      </motion.div>
    </div>
  );
}
