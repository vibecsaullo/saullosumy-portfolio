import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

function ScrollChar({
  char,
  index,
  total,
  progress,
}: {
  char: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = (index / total) * 0.85;
  const end = Math.min(1, start + Math.max(0.03, 1.8 / total));
  const opacity = useTransform(progress, [start, end], [0.16, 1]);

  return (
    <motion.span style={{ opacity }} className="inline">
      {char}
    </motion.span>
  );
}

interface ScrollRevealTextProps {
  text: string;
  indent?: boolean;
  className?: string;
}

export function ScrollRevealText({
  text,
  indent = false,
  className = '',
}: ScrollRevealTextProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 85%', 'end 45%'],
  });

  const chars = Array.from(text);

  return (
    <div ref={containerRef} className={`w-full ${className}`}>
      <p
        className={`m-0 text-left font-display text-[30px] sm:text-[48px] lg:text-[72px] font-semibold leading-[1.1] sm:leading-[1.06] lg:leading-[74px] tracking-[-0.04em] text-[var(--fg)] ${
          indent ? 'indent-[48px] sm:indent-[110px] lg:indent-[240px] xl:indent-[320px]' : ''
        }`}
      >
        {chars.map((char, idx) => (
          <ScrollChar
            key={idx}
            char={char}
            index={idx}
            total={chars.length}
            progress={scrollYProgress}
          />
        ))}
      </p>
    </div>
  );
}
