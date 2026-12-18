import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import { SITE } from '../data/portfolio';

interface NavbarProps {
  variant?: 'light' | 'dark';
}

const NAV_LINKS = [
  { label: 'Projetos', to: '/projects' },
  { label: 'Sobre', to: '/about' },
  { label: 'Contato', to: '/contact' },
];

export function Navbar({ variant = 'dark' }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isLight = variant === 'light';

  return (
    <>
      <header
        className={`w-full z-40 ${
          isLight
            ? 'absolute top-0 left-0 right-0 text-white'
            : 'relative text-[var(--fg)]'
        }`}
      >
        <div className="max-w-[1344px] mx-auto px-5 h-[72px] md:h-[92px] flex items-center justify-between">
          <Link
            to="/"
            className="nav-link-underline text-[15px] md:text-[18px] font-normal tracking-normal no-underline text-inherit"
          >
            {SITE.brand}
          </Link>

          <nav className="hidden md:flex items-center gap-8" aria-label="Navegação principal">
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.to ||
                (item.to === '/projects' && pathname.startsWith('/projects/'));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  data-active={active}
                  className="nav-link-underline text-[16px] md:text-[18px] font-normal tracking-normal no-underline text-inherit"
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            className="md:hidden inline-flex items-center justify-center p-2 text-inherit bg-transparent border-0 cursor-pointer"
          >
            {open ? (
              <X className="w-6 h-6" />
            ) : (
              <span className="flex flex-col gap-[6px] w-6" aria-hidden="true">
                <span className="block w-full h-[1.5px] bg-current" />
                <span className="block w-full h-[1.5px] bg-current" />
              </span>
            )}
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 bg-[var(--bg-dark)] text-white flex flex-col justify-between p-6 md:hidden">
          <div className="flex items-center justify-between h-[60px]">
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="text-[18px] font-normal text-white no-underline"
            >
              {SITE.brand}
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar menu"
              className="p-2 text-white bg-transparent border-0 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex flex-col gap-6" aria-label="Menu mobile">
            {NAV_LINKS.map((item, idx) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between border-b border-[var(--border-dark)] pb-4 text-[36px] font-semibold tracking-tight text-white no-underline hover:text-[var(--accent)] transition-colors"
              >
                <span>{item.label}</span>
                <span className="font-mono-dm text-[16px] text-[var(--accent)]">
                  0{idx + 1}
                </span>
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-2 text-[14px] text-[var(--muted-inverse)]">
            <a href={`mailto:${SITE.email}`} className="text-white no-underline">
              {SITE.email}
            </a>
            <span>{SITE.office}</span>
          </div>
        </div>
      )}
    </>
  );
}
