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
      className="relative min-h-[620px] md:h-screen md:min-h-[680px]"
      style={{ clipPath: 'polygon(0% 0, 100% 0%, 100% 100%, 0 100%)' }}
    >
      <footer className="relative md:fixed md:bottom-0 md:left-0 md:right-0 w-full min-h-[620px] md:h-screen md:min-h-[680px] bg-black text-white overflow-hidden flex flex-col justify-between">
        {/* Full-bleed background portrait */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src={SITE.footerImage}
            alt="Retrato de Saullo"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/50" />
        </div>

        {/* Giant Top Marquee */}
        <div className="relative z-10 pt-20 md:pt-28">
          <InfiniteMarquee
            text={SITE.footerMarquee}
            durationSeconds={22}
            className="text-marquee text-white"
          />
        </div>

        {/* Contact Details + Socials + Back to Top */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 pb-10 pt-16 flex flex-col md:flex-row md:items-end justify-between gap-10 mix-blend-exclusion">
          <div className="flex flex-col gap-3 text-[16px] md:text-[18px] leading-[1.45]">
            <p className="m-0">
              <strong className="font-semibold text-white">Escritório: </strong>
              <span className="text-white/85">{SITE.office}</span>
            </p>
            <p className="m-0">
              <strong className="font-semibold text-white">E-mail: </strong>
              <a
                href={`mailto:${SITE.email}`}
                className="text-white/85 no-underline hover:text-[var(--accent)] transition-colors"
              >
                {SITE.email}
              </a>
            </p>
            <p className="m-0">
              <strong className="font-semibold text-white">Telefone: </strong>
              <a
                href={SITE.phoneHref}
                className="text-white/85 no-underline hover:text-[var(--accent)] transition-colors"
              >
                {SITE.phone}
              </a>
            </p>
          </div>

          <div className="flex items-end justify-between md:justify-end gap-12">
            <div className="flex flex-col gap-3">
              {SITE.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[16px] md:text-[18px] text-white no-underline hover:text-[var(--accent)] transition-colors"
                >
                  <SocialIcon name={s.icon} className="w-4 h-4 shrink-0" />
                  <span>{s.label}</span>
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Voltar ao topo"
              className="w-12 h-12 rounded-full bg-white text-[#151414] flex items-center justify-center border-0 cursor-pointer transition-transform duration-300 hover:scale-110 hover:bg-[var(--accent)] hover:text-white"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
