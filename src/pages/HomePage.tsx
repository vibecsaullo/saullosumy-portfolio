import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { INTRO, PROJECTS, SERVICES, SITE, TESTIMONIALS } from '../data/portfolio';
import { Navbar } from '../components/Navbar';
import { InfiniteMarquee } from '../components/InfiniteMarquee';
import { SectionHeader } from '../components/SectionHeader';
import { PillButton } from '../components/PillButton';
import { ProjectCard } from '../components/ProjectCard';
import { TrustLogos } from '../components/TrustLogos';
import { SocialIcon } from '../components/SocialIcon';
import { Reveal } from '../components/Reveal';
import { ScrollRevealText } from '../components/ScrollRevealText';
import { RollingNumeral } from '../components/RollingNumeral';
import { Footer } from '../components/Footer';

function HighlightChar({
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
  const start = (index / total) * 0.82;
  const end = Math.min(1, start + Math.max(0.04, 2 / total));
  const opacity = useTransform(progress, [start, end], [0.16, 1]);

  return (
    <motion.span style={{ opacity, color: 'var(--fg)' }} className="inline">
      {char}
    </motion.span>
  );
}

export function HomePage() {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const serviceRefs = useRef<(HTMLDivElement | null)[]>([]);
  const quoteContainerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress: quoteProgress } = useScroll({
    target: quoteContainerRef,
    offset: ['start 85%', 'center 45%'],
  });

  useEffect(() => {
    const updateActive = () => {
      const triggerY = window.innerHeight * 0.48;
      let current = 0;
      serviceRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = idx;
        }
      });
      setActiveServiceIdx(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const currentTestimonial = TESTIMONIALS[activeTestimonial];
  const quoteChars = Array.from(currentTestimonial.quote);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      {/* 1. HERO (100vh) */}
      <section className="relative w-full h-screen min-h-[680px] bg-[var(--bg-dark)] overflow-hidden flex flex-col justify-center">
        <Navbar variant="light" />

        {/* Background Hero Image */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src={SITE.heroImage}
            alt="Saullo — Diretor de Arte e Web Designer"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Giant Continuous Marquee with Exclusion Blend */}
        <div className="relative z-10 w-full pointer-events-none mix-blend-exclusion">
          <InfiniteMarquee
            text={SITE.marqueeName}
            durationSeconds={42}
            className="text-marquee text-white"
          />
        </div>

        {/* Bottom-left Social Links */}
        <div className="absolute bottom-8 md:bottom-12 left-5 z-20 flex flex-col gap-3 mix-blend-exclusion">
          {SITE.socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-[15px] md:text-[16px] text-white no-underline hover:text-[var(--accent)] transition-colors"
            >
              <SocialIcon name={s.icon} className="w-4 h-4 shrink-0" />
              <span>{s.label}</span>
            </a>
          ))}
        </div>

        {/* Bottom-right Roles */}
        <div className="absolute bottom-8 md:bottom-12 right-5 md:right-7 z-20 flex flex-col items-end text-right mix-blend-exclusion">
          {SITE.roles.map((role) => (
            <h2
              key={role}
              className="m-0 text-[28px] sm:text-[40px] lg:text-[64px] font-semibold leading-[1.02] tracking-[-0.033em] text-white"
            >
              {role}
            </h2>
          ))}
        </div>
      </section>

      {/* 2. INTRO */}
      <section className="w-full bg-[var(--bg)] pb-24 md:pb-32">
        <SectionHeader title={INTRO.label} />

        <div className="max-w-[1440px] mx-auto px-5 pt-20 md:pt-[120px] flex flex-col gap-12 md:gap-[60px]">
          <ScrollRevealText text={INTRO.lead} indent />

          <div className="w-full flex flex-col lg:flex-row lg:items-end gap-8">
            <div className="hidden lg:block lg:flex-1" aria-hidden="true" />
            <Reveal className="flex-1 flex flex-col items-start gap-10 md:gap-[60px]">
              <p className="m-0 max-w-[530px] text-left text-[16px] md:text-[18px] leading-[1.45] tracking-[0.01em] text-[var(--muted)]">
                {INTRO.body}
              </p>
              <PillButton label={INTRO.cta} href="#projetos" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. SERVICES */}
      <section className="w-full bg-[var(--bg)] pb-24 md:pb-36">
        <SectionHeader title="Serviços" />

        <div className="max-w-[1440px] mx-auto px-5 pt-12 md:pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Sticky Giant Outlined Counter */}
            <div className="lg:col-span-4 lg:sticky lg:top-28 flex justify-start">
              <RollingNumeral
                items={SERVICES.map((s) => s.number)}
                activeIndex={activeServiceIdx}
              />
            </div>

            {/* Right Column: 4 Service Categories */}
            <div className="lg:col-span-8 flex flex-col gap-32 md:gap-48 lg:gap-56">
              {SERVICES.map((service, idx) => (
                <div
                  key={service.id}
                  ref={(el) => {
                    serviceRefs.current[idx] = el;
                  }}
                  data-service-num={service.number}
                  className="flex flex-col gap-10"
                >
                  <Reveal className="flex flex-col gap-5">
                    <div className="flex items-baseline gap-4">
                      <span className="lg:hidden font-mono-dm text-[18px] text-[var(--accent)]">
                        {service.number}
                      </span>
                      <h2 className="m-0 text-service-title text-[var(--fg)]">
                        {service.title}
                      </h2>
                    </div>
                    <p className="m-0 max-w-[640px] text-[16px] md:text-[18px] leading-[1.45] text-[var(--muted)]">
                      {service.description}
                    </p>
                  </Reveal>

                  <div className="flex flex-col border-b border-[var(--border)]">
                    {service.items.map((item) => (
                      <div
                        key={item.index}
                        className="wipe-row border-t border-[var(--border)] py-5 px-3 flex items-center justify-between gap-4"
                      >
                        <h4 className="m-0 text-[16px] md:text-[18px] font-semibold leading-[24px]">
                          {item.label}
                        </h4>
                        <span className="font-mono-dm text-[16px] md:text-[18px] leading-[26px] shrink-0">
                          {item.index}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED PROJECTS (DARK SECTION) */}
      <section
        id="projetos"
        className="w-full bg-[var(--bg-dark)] text-white pb-24 md:pb-32"
      >
        <SectionHeader title="Projetos" dark />

        <div className="max-w-[1440px] mx-auto px-5 pt-12 md:pt-16 flex flex-col gap-12 lg:gap-0">
          {featuredProjects.map((project, idx) => (
            <div
              key={project.slug}
              className="lg:sticky lg:top-0 lg:min-h-screen flex items-center py-4 lg:py-10"
              style={{ zIndex: idx + 1 }}
            >
              <ProjectCard project={project} variant="large" />
            </div>
          ))}

          <div className="pt-10 lg:pt-16 flex justify-center">
            <Link
              to="/projects"
              className="group inline-flex items-center gap-3 text-[18px] md:text-[20px] font-semibold text-white no-underline hover:text-[var(--accent)] transition-colors"
            >
              <span>Ver todos os projetos</span>
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS */}
      <section className="w-full bg-[var(--bg)] text-[var(--fg)] pb-20 md:pb-28">
        <SectionHeader title="Depoimentos" />

        <div
          ref={quoteContainerRef}
          className="max-w-[1440px] mx-auto px-5 pt-12 md:pt-20 flex flex-col gap-10 md:gap-14"
        >
          {/* Counter 01 /03 */}
          <div className="flex items-baseline font-mono-dm text-[18px] leading-[26px]">
            <span style={{ color: 'var(--accent)' }}>{currentTestimonial.index}</span>
            <span style={{ color: 'var(--border)' }}>/0{TESTIMONIALS.length}</span>
          </div>

          {/* Giant Editorial Quote */}
          <div className="min-h-[180px] md:min-h-[240px]">
            <AnimatePresence mode="wait">
              <motion.p
                key={currentTestimonial.index}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="m-0 text-left font-display text-[32px] sm:text-[48px] lg:text-[72px] font-semibold leading-[1.06] lg:leading-[74px] tracking-[-0.03em]"
              >
                {quoteChars.map((char, idx) => (
                  <HighlightChar
                    key={`${currentTestimonial.index}-${idx}`}
                    char={char}
                    index={idx}
                    total={quoteChars.length}
                    progress={quoteProgress}
                  />
                ))}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Author & Avatars Selector */}
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-8 pt-4">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span
                  className="font-mono-dm text-[22px] font-normal"
                  style={{ color: 'var(--accent)' }}
                >
                  //
                </span>
                <h3 className="m-0 text-[24px] md:text-[32px] font-semibold tracking-[-0.03em] text-[var(--fg)]">
                  {currentTestimonial.author}
                </h3>
              </div>
              <p className="m-0 text-[16px] md:text-[18px] text-[var(--muted)] pl-7">
                {currentTestimonial.role}
              </p>
            </div>

            <div className="flex items-center gap-3" role="tablist" aria-label="Depoimentos de clientes">
              {TESTIMONIALS.map((t, idx) => {
                const isActive = idx === activeTestimonial;
                return (
                  <button
                    key={t.index}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Depoimento de ${t.author}`}
                    onClick={() => setActiveTestimonial(idx)}
                    className={`relative w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden p-0.5 bg-transparent cursor-pointer transition-all duration-300 ${
                      isActive
                        ? 'ring-2 ring-[var(--accent)] scale-105 opacity-100'
                        : 'ring-1 ring-[var(--border)] opacity-55 hover:opacity-90'
                    }`}
                  >
                    <img
                      src={t.avatar}
                      alt={t.author}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover rounded-full"
                    />
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. TRUST LOGO MARQUEE STRIP */}
      <TrustLogos />

      {/* 7. FOOTER */}
      <Footer />
    </div>
  );
}
