interface InfiniteMarqueeProps {
  text: string;
  durationSeconds?: number;
  className?: string;
}

export function InfiniteMarquee({
  text,
  durationSeconds = 24,
  className = '',
}: InfiniteMarqueeProps) {
  const items = Array.from({ length: 6 }, (_, i) => (
    <span key={i} className="inline-block pr-8 md:pr-14 select-none whitespace-nowrap">
      {text}
    </span>
  ));

  return (
    <div className={`w-full overflow-hidden ${className}`}>
      <div
        className="animate-marquee"
        style={{ '--marquee-duration': `${durationSeconds}s` } as React.CSSProperties}
      >
        <div className="flex shrink-0">{items}</div>
        <div className="flex shrink-0" aria-hidden="true">
          {items}
        </div>
      </div>
    </div>
  );
}
