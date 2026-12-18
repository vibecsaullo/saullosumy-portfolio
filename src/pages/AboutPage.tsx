import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ABOUT_CONTENT, AWARDS, FACTS, SITE } from '../data/portfolio';
import { Navbar } from '../components/Navbar';
import { PillButton } from '../components/PillButton';
import { SectionHeader } from '../components/SectionHeader';
import { TrustLogos } from '../components/TrustLogos';
import { Reveal } from '../components/Reveal';
import { RollingNumeral } from '../components/RollingNumeral';
import { Footer } from '../components/Footer';

export function AboutPage() {
  const [activeFactIdx, setActiveFactIdx] = useState(0);
  const factRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const updateActive = () => {
      const triggerY = window.innerHeight * 0.48;
      let current = 0;
      factRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = idx;
        }
      });
      setActiveFactIdx(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <Navbar variant="dark" />

      <main>
        {/* Intro Editorial (inline portrait wrapping headline, matching original) */}
        <section className="max-w-[1440px] mx-auto px-5 pt-8 md:pt-16 pb-20 md:pb-28">
          <Reveal className="mb-12 md:mb-20">
            <div className="relative">
              <div className="float-left mr-5 mb-2 w-[78px] h-[96px] sm:w-[116px] sm:h-[140px] lg:w-[152px] lg:h-[180px] overflow-hidden rounded-[12px] bg-[#e3e3e3]">
                <img
                  src={SITE.aboutImage}
                  alt="Saullo em estúdio"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover object-center block"
                />
              </div>
              <h1 className="m-0 text-[28px] sm:text-[40px] lg:text-[56px] font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--fg)]">
                {ABOUT_CONTENT.headline}
              </h1>
              <div className="clear-both" />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <div className="hidden lg:block lg:col-span-5" aria-hidden="true" />
            <Reveal className="lg:col-span-7 flex flex-col gap-6" delay={0.08}>
              {ABOUT_CONTENT.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="m-0 text-[15px] md:text-[18px] leading-[1.55] text-[var(--muted)] max-w-[600px]"
                >
                  {p}
                </p>
              ))}
              <div className="pt-4">
                <PillButton label={ABOUT_CONTENT.cta} to="/contact" />
              </div>
            </Reveal>
          </div>
        </section>

        {/* Recognition & Awards */}
        <section className="w-full pb-20 md:pb-28">
          <SectionHeader title="Reconhecimentos e Prêmios" />

          <div className="max-w-[1440px] mx-auto px-5 pt-8">
            <div className="flex flex-col border-b border-[var(--border)]">
              {AWARDS.map((award) => (
                <a
                  key={award.index}
                  href={award.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wipe-row border-t border-[var(--border)] py-5 px-3 grid grid-cols-12 items-center gap-4 no-underline text-[var(--fg)]"
                >
                  <div className="col-span-5 sm:col-span-5">
                    <h3 className="m-0 text-[18px] md:text-[24px] font-semibold tracking-[-0.02em]">
                      {award.project}
                    </h3>
                  </div>
                  <div className="col-span-3 sm:col-span-3 text-[14px] md:text-[16px] opacity-85">
                    {award.recognition}
                  </div>
                  <div className="col-span-3 sm:col-span-3 text-[14px] md:text-[16px] opacity-85">
                    {award.platform}
                  </div>
                  <div className="col-span-1 flex items-center justify-end gap-2 font-mono-dm text-[14px] md:text-[16px]">
                    <span className="hidden sm:inline">{award.index}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </div>
                </a>
              ))}
            </div>

            <Reveal>
              <p className="m-0 pt-14 md:pt-20 text-lead text-[var(--fg)] max-w-[920px]">
                {ABOUT_CONTENT.pullQuote}
              </p>
            </Reveal>
          </div>
        </section>

        {/* Facts */}
        <section className="w-full pb-24 md:pb-32">
          <SectionHeader title="Fatos" />

          <div className="max-w-[1600px] mx-auto px-5 pt-12 md:pt-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="hidden lg:flex lg:col-span-5 lg:sticky lg:top-24 justify-start pr-4">
                <RollingNumeral
                  items={FACTS.map((f) => f.number)}
                  activeIndex={activeFactIdx}
                />
              </div>

              <div className="lg:col-span-7 flex flex-col gap-24 md:gap-36">
                {FACTS.map((fact, idx) => (
                  <div
                    key={fact.title}
                    ref={(el) => {
                      factRefs.current[idx] = el;
                    }}
                    data-fact-num={fact.number}
                  >
                    <Reveal scale={0.92} className="flex flex-col gap-4">
                      <div className="flex items-baseline gap-4">
                        <span className="lg:hidden font-mono-dm text-[20px] text-[var(--accent)]">
                          {fact.number}
                        </span>
                        <h3 className="m-0 text-service-title text-[var(--fg)]">
                          {fact.title}
                        </h3>
                      </div>
                      <p className="m-0 max-w-[640px] text-[16px] md:text-[18px] leading-[1.5] text-[var(--muted)]">
                        {fact.description}
                      </p>
                    </Reveal>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <TrustLogos />
      </main>

      <Footer />
    </div>
  );
}
