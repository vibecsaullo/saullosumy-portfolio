import { ArrowUp } from 'lucide-react';
import { SITE } from '../data/portfolio';
import { InfiniteMarquee } from './InfiniteMarquee';
import { SocialIcon } from './SocialIcon';
import { useSmoothScroll } from './SmoothScroll';

export function Footer() {
  const { scrollTo } = useSmoothScroll();

  const handleBackToTop = () => {
    scrollTo(0, false);
  };

  return (
    <div
      className="relative h-[100svh] min-h-[680px] md:h-screen"
      style={{ clipPath: 'polygon(0% 0, 100% 0%, 100% 100%, 0 100%)' }}
    >
      <footer className="relative md:fixed md:bottom-0 md:left-0 md:right-0 w-full h-[100svh] min-h-[680px] md:h-screen bg-[#e3e3e3] overflow-hidden flex flex-col justify-center">
        {/* Full-bleed background portrait (framed cleanly on mobile & desktop) */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src={SITE.footerImage}
            alt="Retrato de Saullo"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-[35%_center] md:object-center"
          />
        </div>

        {/* Top-Right Back-to-Top Circular Button (Desktop only) */}
        <button
          type="button"
          onClick={handleBackToTop}
          aria-label="Voltar ao topo"
          className="hidden md:flex absolute top-6 right-5 z-20 w-12 h-12 rounded-full bg-white text-[#151414] items-center justify-center border-0 shadow-sm cursor-pointer transition-transform duration-300 hover:scale-110 hover:bg-[var(--accent)] hover:text-[#121111]"
        >
          <ArrowUp className="w-5 h-5" />
        </button>

        {/* Giant Centered Marquee with Exclusion Blend (same as Hero) */}
        <div className="relative z-10 w-full pointer-events-none mix-blend-exclusion">
          <InfiniteMarquee
            text={SITE.footerMarquee}
            durationSeconds={26}
            className="text-marquee text-white"
          />
        </div>

        {/* Bottom-Left Contact Details + Horizontal Socials Row */}
        <div className="absolute bottom-7 md:bottom-10 left-5 right-5 md:right-auto z-20 flex flex-col gap-7 md:gap-12 mix-blend-exclusion">
          <div className="flex flex-col gap-1.5 md:gap-2 text-[14px] md:text-[17px] leading-[1.45] text-white">
            <p className="m-0">
              <strong className="font-semibold">Escritório: </strong>
              <span>{SITE.office}</span>
            </p>
            <p className="m-0">
              <strong className="font-semibold">E-mail: </strong>
              <a
                href={`mailto:${SITE.email}`}
                className="text-white no-underline hover:text-[var(--accent)] transition-colors"
              >
                {SITE.email}
              </a>
            </p>
            <p className="m-0">
              <strong className="font-semibold">Telefone: </strong>
              <a
                href={SITE.phoneHref}
                className="text-white no-underline hover:text-[var(--accent)] transition-colors"
              >
                {SITE.phone}
              </a>
            </p>
          </div>

          <div className="flex flex-row flex-wrap items-center gap-6">
            {SITE.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[15px] md:text-[16px] text-white no-underline hover:text-[var(--accent)] transition-colors"
              >
                <SocialIcon name={s.icon} className="w-4 h-4 shrink-0" />
                <span>{s.label}</span>
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
