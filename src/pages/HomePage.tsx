import { useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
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
  accent,
}: {
  char: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  accent: boolean;
}) {
  const start = (index / total) * 0.82;
  const end = Math.min(1, start + Math.max(0.04, 2 / total));
  const opacity = useTransform(progress, [start, end], [0.16, 1]);

  return (
    <motion.span
      style={{ opacity, color: accent ? 'var(--accent)' : 'var(--fg)' }}
      className="inline"
    >
      {char}
    </motion.span>
  );
}

export function HomePage() {
  const prefersReducedMotion = useReducedMotion();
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
  const leadChars = Array.from(currentTestimonial.quoteLead);
  const highlightChars = Array.from(currentTestimonial.quoteHighlight);
  const totalQuoteChars = leadChars.length + highlightChars.length;

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      {/* 1. HERO (100vh) */}
      <section className="relative w-full h-[100svh] min-h-[640px] bg-[#e3e3e3] overflow-hidden flex flex-col justify-center">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.92, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-0 left-0 right-0 z-40 mix-blend-exclusion"
        >
          <Navbar variant="light" />
        </motion.div>

        {/* Background Hero Image: Zoom-out stopping cleanly at 1.0 (never < 1) */}
        <motion.div
          initial={
            prefersReducedMotion
              ? false
              : { scale: 1.28, opacity: 0.35 }
          }
          animate={
            prefersReducedMotion
              ? { scale: 1, opacity: 1 }
              : { scale: [1.28, 1.0, 1.012, 1.0], opacity: [0.35, 1, 1, 1] }
          }
          transition={{
            duration: 1.05,
            times: [0, 0.72, 0.86, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute inset-0 pt-16 md:pt-0 z-0 pointer-events-none will-change-transform"
        >
          <img
            src={SITE.heroImage}
            alt="Saullo — Diretor de Arte e Web Designer"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-[52%_bottom] md:object-center"
          />
        </motion.div>

        {/* Giant Continuous Marquee with Exclusion Blend */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.78, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full pointer-events-none mix-blend-exclusion"
        >
          <InfiniteMarquee
            text={SITE.marqueeName}
            durationSeconds={42}
            className="text-marquee text-white"
          />
        </motion.div>

        {/* Social Links: Bottom-Right Icon-Only on Mobile, Bottom-Left with Labels on Desktop */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 1.02, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-7 md:bottom-12 right-5 md:right-auto md:left-5 z-20 flex flex-col items-end md:items-start gap-4 md:gap-3 mix-blend-exclusion"
        >
          {SITE.socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="inline-flex items-center gap-2.5 text-[15px] md:text-[16px] text-white no-underline hover:text-[var(--accent)] transition-colors"
            >
              <SocialIcon name={s.icon} className="w-5 h-5 md:w-4 md:h-4 shrink-0" />
              <span className="hidden md:inline">{s.label}</span>
            </a>
          ))}
        </motion.div>

        {/* Roles: Bottom-Left on Mobile, Bottom-Right on Desktop (exact Framer mobile layout) */}
        <div className="absolute bottom-7 md:bottom-12 left-5 md:left-auto md:right-7 z-20 flex flex-col items-start md:items-end text-left md:text-right mix-blend-exclusion">
          {SITE.roles.map((role, idx) => (
            <div key={role} className="overflow-hidden">
              <motion.h2
                initial={prefersReducedMotion ? false : { y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.7,
                  delay: 1.06 + idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="m-0 text-[30px] sm:text-[40px] lg:text-[64px] font-semibold leading-[1.06] md:leading-[1.02] tracking-[-0.033em] text-white"
              >
                {role}
              </motion.h2>
            </div>
          ))}
        </div>
      </section>

      {/* 2. INTRO */}
      <section className="w-full bg-[var(--bg)] pb-20 md:pb-32">
        <SectionHeader title={INTRO.label} />

        <div className="max-w-[1440px] mx-auto px-5 pt-12 md:pt-[120px] flex flex-col gap-10 md:gap-[60px]">
          <ScrollRevealText text={INTRO.lead} indent />

          <div className="w-full flex flex-col lg:flex-row lg:items-end gap-8">
            <div className="hidden lg:block lg:flex-1" aria-hidden="true" />
            <Reveal className="flex-1 flex flex-col items-start gap-8 md:gap-[60px]">
              <p className="m-0 max-w-[530px] text-left text-[15px] md:text-[18px] leading-[1.5] tracking-[0.01em] text-[var(--muted)]">
                {INTRO.body}
              </p>
              <PillButton label={INTRO.cta} href="#projetos" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. SERVICES */}
      <section className="w-full bg-[var(--bg)] pb-20 md:pb-36">
        <SectionHeader title="Serviços" />

        <div className="max-w-[1600px] mx-auto px-5 pt-10 md:pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Sticky Giant Outlined Counter (matches original full-column SVG scale) */}
            <div className="hidden lg:flex lg:col-span-5 lg:sticky lg:top-24 justify-start pr-4">
              <RollingNumeral
                items={SERVICES.map((s) => s.number)}
                activeIndex={activeServiceIdx}
              />
            </div>

            {/* Right Column: 4 Service Categories */}
            <div className="lg:col-span-7 flex flex-col gap-20 md:gap-48 lg:gap-56">
              {SERVICES.map((service, idx) => (
                <div
                  key={service.id}
                  ref={(el) => {
                    serviceRefs.current[idx] = el;
                  }}
                  data-service-num={service.number}
                  className="flex flex-col gap-8 md:gap-10"
                >
                  <Reveal className="flex flex-col gap-4 md:gap-5">
                    <h2 className="m-0 text-service-title text-[var(--fg)]">
                      {service.title}
                    </h2>
                    <p className="m-0 max-w-[640px] text-[15px] md:text-[18px] leading-[1.45] text-[var(--muted)]">
                      {service.description}
                    </p>
                  </Reveal>

                  <div className="flex flex-col border-b border-[var(--border)]">
                    {service.items.map((item) => (
                      <div
                        key={item.index}
                        className="wipe-row border-t border-[var(--border)] py-4 md:py-5 px-1 md:px-3 flex items-center justify-between gap-4"
                      >
                        <h4 className="m-0 text-[16px] md:text-[18px] font-semibold leading-[24px]">
                          {item.label}
                        </h4>
                        <span className="font-mono-dm text-[15px] md:text-[18px] leading-[26px] text-[var(--muted)] group-hover:text-white shrink-0">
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

      {/* 4. FEATURED PROJECTS (DARK SECTION — STICKY STACK ON ALL VIEWPORTS) */}
      <section
        id="projetos"
        className="w-full bg-[var(--bg-dark)] text-white pb-8 md:pb-16"
      >
        <SectionHeader title="Projetos" dark />

        <div className="max-w-[1600px] mx-auto px-4 md:px-5 pt-4 md:pt-8 flex flex-col">
          {featuredProjects.map((project, idx) => (
            <div
              key={project.slug}
              className="sticky top-0 h-[100svh] lg:h-screen overflow-hidden flex items-center py-4 lg:py-8 bg-[var(--bg-dark)]"
              style={{ zIndex: idx + 1 }}
            >
              <ProjectCard
                project={project}
                variant="large"
                darkSurface
                hideDescriptionOnMobile
              />
            </div>
          ))}
        </div>
      </section>

      {/* 5. TESTIMONIALS */}
      <section className="w-full bg-[var(--bg)] text-[var(--fg)] pb-20 md:pb-36">
        <SectionHeader title="Depoimentos" />

        <div
          ref={quoteContainerRef}
          className="relative max-w-[1440px] mx-auto px-5 pt-12 md:pt-28 pb-4 md:pb-8 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10 lg:gap-12"
        >
          {/* Centered Editorial Quote + Inline Counter + Author */}
          <div className="w-full lg:max-w-[920px] lg:mx-auto flex flex-col gap-8 md:gap-10">
            <div className="relative min-h-[190px] md:min-h-[300px]">
              {/* Inline Counter 01/03 sitting inside first-line indent */}
              <div className="absolute top-[7px] sm:top-[12px] lg:top-[16px] left-0 flex items-baseline font-mono-dm text-[14px] sm:text-[16px] md:text-[18px] leading-none">
                <span style={{ color: 'var(--accent)' }}>{currentTestimonial.index}</span>
                <span style={{ color: 'var(--muted)' }}>/0{TESTIMONIALS.length}</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.p
                  key={currentTestimonial.index}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="m-0 text-left font-display text-[28px] sm:text-[46px] lg:text-[68px] font-semibold leading-[1.12] sm:leading-[1.08] lg:leading-[72px] tracking-[-0.035em] indent-[70px] sm:indent-[140px] lg:indent-[180px]"
                >
                  {leadChars.map((char, idx) => (
                    <HighlightChar
                      key={`${currentTestimonial.index}-l-${idx}`}
                      char={char}
                      index={idx}
                      total={totalQuoteChars}
                      progress={quoteProgress}
                      accent={false}
                    />
                  ))}
                  {highlightChars.map((char, idx) => (
                    <HighlightChar
                      key={`${currentTestimonial.index}-h-${idx}`}
                      char={char}
                      index={leadChars.length + idx}
                      total={totalQuoteChars}
                      progress={quoteProgress}
                      accent={true}
                    />
                  ))}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Compact Author Block */}
            <Reveal className="flex flex-col gap-0.5 pt-2">
              <div className="flex items-center gap-2">
                <span className="font-mono-dm text-[16px] font-semibold text-[var(--fg)]">
                  //
                </span>
                <h3 className="m-0 text-[18px] font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  {currentTestimonial.author}
                </h3>
              </div>
              <p className="m-0 text-[16px] text-[var(--muted)] pl-6">
                {currentTestimonial.role}
              </p>
            </Reveal>
          </div>

          {/* Vertical Avatar Stack Aligned Vertically with Quote Text */}
          <div
            className="flex flex-row lg:flex-col items-center gap-3 lg:absolute lg:right-5 lg:top-1/2 lg:-translate-y-1/2"
            role="tablist"
            aria-label="Depoimentos de clientes"
          >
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
                  className={`relative w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden p-[2px] bg-transparent cursor-pointer transition-all duration-300 ${
                    isActive
                      ? 'ring-2 ring-[var(--accent)] scale-105 opacity-100'
                      : 'ring-1 ring-[var(--border)] grayscale opacity-70 hover:opacity-100 hover:grayscale-0'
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
        </div>
      </section>

      {/* 6. TRUST LOGO MARQUEE STRIP */}
      <TrustLogos />

      {/* 7. FOOTER */}
      <Footer />
    </div>
  );
}
