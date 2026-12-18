import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { PROJECTS } from '../data/portfolio';
import { Navbar } from '../components/Navbar';
import { SectionHeader } from '../components/SectionHeader';
import { ProjectCard } from '../components/ProjectCard';
import { PillButton } from '../components/PillButton';
import { Reveal } from '../components/Reveal';
import { Footer } from '../components/Footer';

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isDesktop;
}

interface ParallaxGalleryFrameProps {
  src: string;
  alt: string;
  isDesktop: boolean;
  prefersReducedMotion: boolean | null;
}

function ParallaxGalleryFrame({
  src,
  alt,
  isDesktop,
  prefersReducedMotion,
}: ParallaxGalleryFrameProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const travel = prefersReducedMotion ? 0 : isDesktop ? -200 : -120;
  const y = useTransform(scrollYProgress, [0, 1], [travel, 0]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[80svh] lg:h-screen overflow-hidden bg-[#121111]"
    >
      <motion.div
        style={{ y }}
        className="absolute inset-x-0 top-0 -bottom-[120px] lg:-bottom-[200px] will-change-transform"
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center block"
        />
      </motion.div>
    </div>
  );
}

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);
  const overviewRef = useRef<HTMLDivElement | null>(null);
  const isDesktop = useIsDesktop();
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: overviewRef,
    offset: ['start 95%', 'start 25%'],
  });

  const bgOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const scrimOpacity = useTransform(scrollYProgress, [0, 1], [0, 0.85]);
  const bgScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, prefersReducedMotion ? 1 : 0.96]
  );

  if (!project) {
    return (
      <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] flex flex-col">
        <Navbar variant="dark" />
        <main className="flex-1 max-w-[1440px] w-full mx-auto px-5 py-24 flex flex-col items-start gap-6">
          <h1 className="m-0 text-service-title">Projeto não encontrado</h1>
          <p className="m-0 text-[18px] text-[var(--muted)]">
            O estudo de caso solicitado não está disponível ou foi movido.
          </p>
          <PillButton label="Ver todos os projetos" to="/projects" />
        </main>
        <Footer />
      </div>
    );
  }

  const related = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 6);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      {/* 1. STICKY HERO + OVERVIEW + FULL-BLEED PARALLAX GALLERY (EXACT FRAMER STRUCTURE) */}
      <div className="relative bg-[#121111] text-white">
        {/* Sticky Full-Bleed Cover Image that scales 1 -> 0.96 and fades 1 -> 0 */}
        <div
          data-cursor="Rolar"
          className="sticky top-0 h-[100svh] w-full overflow-hidden z-0 bg-[#121111]"
        >
          <div className="absolute top-0 left-0 right-0 z-40 mix-blend-exclusion">
            <Navbar variant="light" />
          </div>

          <motion.div
            style={{ opacity: bgOpacity, scale: bgScale }}
            className="absolute -inset-8 will-change-transform"
          >
            <img
              src={project.coverImage}
              alt={project.title}
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover object-center block"
            />
          </motion.div>

          <motion.div
            aria-hidden="true"
            style={{ opacity: scrimOpacity }}
            className="absolute inset-0 bg-[#121111] pointer-events-none"
          />
        </div>

        {/* Scrolling Content Stack: Overview + Full-Bleed Parallax Images with 20px dark gap */}
        <div className="relative z-10 flex flex-col gap-[20px] w-full">
          {/* Overview Block */}
          <div
            ref={overviewRef}
            className="w-full min-h-[72svh] lg:min-h-screen flex items-end bg-gradient-to-b from-transparent via-[#121111]/65 to-[#121111] -mt-[12svh]"
          >
            <div className="max-w-[1440px] w-full mx-auto px-4 md:px-5 pt-24 pb-24 lg:pb-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-start">
                <Reveal className="lg:col-span-6 flex flex-col gap-5">
                  <h1 className="m-0 text-[52px] sm:text-[68px] lg:text-[96px] font-semibold leading-[0.95] tracking-[-0.04em] text-white">
                    {project.title}
                  </h1>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="font-mono-dm text-[14px] md:text-[16px] text-white/70 mr-2">
                      {project.year}
                    </span>
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3.5 py-1 rounded-full border border-white/25 text-[13px] md:text-[14px] font-normal text-white/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Reveal>

                <Reveal className="lg:col-span-6 flex flex-col gap-4 md:gap-6" delay={0.08}>
                  <h2
                    className="m-0 font-mono-dm text-[16px] md:text-[18px] font-normal"
                    style={{ color: 'var(--accent)' }}
                  >
                    // Visão Geral
                  </h2>
                  <p className="m-0 text-[24px] sm:text-[30px] lg:text-[36px] font-medium leading-[1.22] tracking-[-0.025em] text-white">
                    {project.description}
                  </p>
                </Reveal>
              </div>
            </div>
          </div>

          {/* Full-Bleed Parallax Gallery Frames (80svh mobile, 100vh desktop, 20px gap) */}
          {project.gallery.map((imgUrl, idx) => (
            <ParallaxGalleryFrame
              key={`${project.slug}-img-${idx}`}
              src={imgUrl}
              alt={`${project.title} — imagem ${idx + 1}`}
              isDesktop={isDesktop}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>
      </div>

      {/* 2. MORE PROJECTS */}
      <main className="relative z-20 bg-[var(--bg)]">
        <section className="w-full pt-10 md:pt-16 pb-24 md:pb-32">
          <SectionHeader title="Mais Projetos" />

          <div className="max-w-[1600px] mx-auto px-4 md:px-5 pt-10 md:pt-14">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {related.map((item) => (
                <ProjectCard key={item.slug} project={item} variant="compact" />
              ))}
            </div>

            <div className="pt-12 flex justify-center">
              <Link
                to="/projects"
                className="text-[16px] md:text-[18px] font-semibold text-[var(--fg)] no-underline hover:text-[var(--accent)] transition-colors"
              >
                Ver índice completo de projetos →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
