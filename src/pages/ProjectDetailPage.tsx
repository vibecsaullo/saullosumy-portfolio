import { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PROJECTS } from '../data/portfolio';
import { Navbar } from '../components/Navbar';
import { SectionHeader } from '../components/SectionHeader';
import { ProjectCard } from '../components/ProjectCard';
import { PillButton } from '../components/PillButton';
import { Reveal } from '../components/Reveal';
import { Footer } from '../components/Footer';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);
  const overviewRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: overviewRef,
    offset: ['start 95%', 'start 30%'],
  });

  const bgOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.18]);
  const scrimOpacity = useTransform(scrollYProgress, [0, 1], [0, 0.72]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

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
      {/* 1. FULL-BLEED STICKY HERO + SCROLL-REVEAL OVERVIEW OVER DARKENED COVER */}
      <div className="relative bg-[#121111] text-white">
        {/* Sticky Full-Bleed Cover Image */}
        <div
          data-cursor="Rolar"
          className="sticky top-0 h-[100svh] w-full overflow-hidden z-0"
        >
          <div className="absolute top-0 left-0 right-0 z-40 mix-blend-exclusion">
            <Navbar variant="light" />
          </div>

          <motion.img
            src={project.coverImage}
            alt={project.title}
            fetchPriority="high"
            decoding="async"
            style={{ opacity: bgOpacity, scale: bgScale }}
            className="w-full h-full object-cover object-center will-change-transform"
          />

          <motion.div
            aria-hidden="true"
            style={{ opacity: scrimOpacity }}
            className="absolute inset-0 bg-[#121111] pointer-events-none"
          />
        </div>

        {/* Gliding Title + // Visão Geral Over Darkened Sticky Image */}
        <div
          ref={overviewRef}
          className="relative z-10 w-full bg-gradient-to-b from-transparent via-[#121111]/60 to-[#121111] -mt-[12svh]"
        >
          <div className="max-w-[1600px] mx-auto px-5 pt-24 pb-32 md:pt-36 md:pb-44">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <Reveal className="lg:col-span-6 flex flex-col gap-5">
              <h1 className="m-0 text-[48px] sm:text-[68px] lg:text-[96px] font-semibold leading-[0.95] tracking-[-0.04em] text-white">
                {project.title}
              </h1>
              <div className="flex flex-wrap items-center gap-2 pt-2">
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
              <p className="m-0 text-[22px] sm:text-[28px] lg:text-[36px] font-medium leading-[1.22] tracking-[-0.025em] text-white">
                {project.description}
              </p>
            </Reveal>
          </div>
          </div>
        </div>
      </div>

      {/* 2. EDITORIAL GALLERY */}
      <main className="relative z-20 bg-[var(--bg)]">
        <section className="max-w-[1600px] mx-auto px-4 md:px-5 pt-10 md:pt-16 pb-20 md:pb-28 flex flex-col gap-5 md:gap-8">
          {project.gallery.map((imgUrl, idx) => (
            <Reveal
              key={`${project.slug}-img-${idx}`}
              scale={0.96}
              className="w-full overflow-hidden rounded-[16px] md:rounded-[20px] bg-[var(--surface-subtle)]"
            >
              <img
                src={imgUrl}
                alt={`${project.title} — imagem ${idx + 1}`}
                loading="lazy"
                decoding="async"
                className="w-full h-auto max-h-[88vh] object-cover block"
              />
            </Reveal>
          ))}
        </section>

        {/* 3. MORE PROJECTS */}
        <section className="w-full pb-24 md:pb-32">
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
