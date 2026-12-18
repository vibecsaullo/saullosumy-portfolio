interface SectionHeaderProps {
  title: string;
  dark?: boolean;
}

export function SectionHeader({ title, dark = false }: SectionHeaderProps) {
  return (
    <div className="w-full">
      <div
        className="w-full h-px"
        style={{ backgroundColor: dark ? 'var(--border-dark)' : 'var(--border)' }}
      />
      <div className="max-w-[1440px] mx-auto px-5 py-3 flex items-center gap-3">
        <span
          className="font-mono-dm text-[16px] leading-none select-none"
          style={{ color: 'var(--accent)' }}
        >
          //
        </span>
        <h2
          className="text-[18px] font-semibold leading-[24px] tracking-normal"
          style={{ color: 'var(--accent)' }}
        >
          {title}
        </h2>
      </div>
    </div>
  );
}
