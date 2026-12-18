import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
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

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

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
            aria-expanded={open}
            className="md:hidden inline-flex items-center justify-center p-2 -mr-2 text-inherit bg-transparent border-0 cursor-pointer"
          >
            {open ? (
              <X className="w-6 h-6 stroke-[1.5]" />
            ) : (
              <span className="flex flex-col gap-[6px] w-6" aria-hidden="true">
                <span className="block w-full h-[1.5px] bg-current" />
                <span className="block w-full h-[1.5px] bg-current" />
              </span>
            )}
          </button>
        </div>
      </header>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {open && (
              <>
                <motion.div
                  key="mobile-menu-backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setOpen(false)}
                  className="fixed inset-0 z-[99] bg-black/25 md:hidden"
                  aria-hidden="true"
                />
                <motion.div
                  key="mobile-menu-panel"
                  initial={{ y: '-100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '-100%' }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="fixed top-0 left-0 right-0 z-[100] bg-[#121111] text-white md:hidden shadow-2xl"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Menu de navegação"
                >
                  <div className="px-5 h-[72px] flex items-center justify-between">
                    <Link
                      to="/"
                      onClick={() => setOpen(false)}
                      className="text-[16px] font-medium tracking-[-0.01em] text-white no-underline"
                    >
                      {SITE.brand}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      aria-label="Fechar menu"
                      className="inline-flex items-center justify-center p-2 -mr-2 text-white bg-transparent border-0 cursor-pointer"
                    >
                      <X className="w-6 h-6 stroke-[1.5]" />
                    </button>
                  </div>

                  <nav
                    className="px-5 pt-4 pb-8 flex flex-col gap-6"
                    aria-label="Menu mobile"
                  >
                    {NAV_LINKS.map((item) => {
                      const active =
                        pathname === item.to ||
                        (item.to === '/projects' && pathname.startsWith('/projects/'));
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={() => setOpen(false)}
                          className={`text-[17px] font-normal tracking-[-0.01em] no-underline transition-colors ${
                            active ? 'text-[var(--accent)]' : 'text-white hover:text-[var(--accent)]'
                          }`}
                        >
                          {item.label}
                        </Link>
                      );
                    })}
                  </nav>
                </motion.div>
              </>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
