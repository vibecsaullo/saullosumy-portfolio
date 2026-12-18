import { Link, useParams } from 'react-router-dom';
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
      <Navbar variant="dark" />

      <main>
        {/* Full-bleed Hero Image */}
        <section className="max-w-[1440px] mx-auto px-5 pt-4 md:pt-8">
          <div
            data-cursor="Rolar"
            className="w-full aspect-[16/9] max-h-[78vh] overflow-hidden rounded-[20px] bg-[#1b1a1a]"
          >
            <img
              src={project.coverImage}
              alt={project.title}
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        {/* Title + Overview */}
        <section className="max-w-[1440px] mx-auto px-5 py-14 md:py-24">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 flex flex-col gap-5">
              <span className="font-mono-dm text-[16px] md:text-[18px] text-[var(--muted)]">
                {project.year}
              </span>
              <h1 className="m-0 text-[44px] sm:text-[64px] lg:text-[76px] font-semibold leading-[0.98] tracking-[-0.035em] text-[var(--fg)]">
                {project.title}
              </h1>
              <div className="flex flex-wrap gap-2 pt-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-1.5 rounded-full border border-[var(--border)] text-[14px] font-medium text-[var(--fg)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-4">
              <h2
                className="m-0 font-mono-dm text-[18px] font-normal"
                style={{ color: 'var(--accent)' }}
              >
                // Visão Geral
              </h2>
              <p className="m-0 text-[18px] md:text-[22px] leading-[1.45] text-[var(--muted)]">
                {project.description}
              </p>
            </div>
          </Reveal>
        </section>

        {/* Gallery */}
        <section className="max-w-[1440px] mx-auto px-5 pb-20 md:pb-28 flex flex-col gap-6 md:gap-10">
          {project.gallery.map((imgUrl, idx) => (
            <Reveal
              key={`${project.slug}-img-${idx}`}
              className="w-full overflow-hidden rounded-[20px] bg-[var(--surface-subtle)]"
            >
              <img
                src={imgUrl}
                alt={`${project.title} — imagem ${idx + 1}`}
                loading="lazy"
                decoding="async"
                className="w-full h-auto max-h-[85vh] object-cover block"
              />
            </Reveal>
          ))}
        </section>

        {/* More Projects */}
        <section className="w-full pb-24 md:pb-32">
          <SectionHeader title="Mais Projetos" />

          <div className="max-w-[1440px] mx-auto px-5 pt-10 md:pt-14">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
