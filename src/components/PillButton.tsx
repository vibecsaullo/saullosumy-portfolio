import { Link } from 'react-router-dom';

interface PillButtonProps {
  label: string;
  to?: string;
  href?: string;
  type?: 'button' | 'submit';
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}

export function PillButton({
  label,
  to,
  href,
  type = 'button',
  onClick,
  className = '',
  disabled = false,
}: PillButtonProps) {
  const inner = (
    <>
      <span className="pill-btn-circle" aria-hidden="true" />
      <span className="pill-btn-text-wrap text-[16px] md:text-[18px] font-normal tracking-normal">
        <span className="pill-btn-text-track">
          <span className="block h-[22px] leading-[22px]">{label}</span>
          <span className="block h-[22px] leading-[22px]" aria-hidden="true">
            {label}
          </span>
        </span>
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={`pill-btn ${className}`}>
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={`pill-btn ${className}`}>
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`pill-btn disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      {inner}
    </button>
  );
}
