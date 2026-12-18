import { ArrowUpRight } from 'lucide-react';
import { OLD_PROJECTS, PROJECTS } from '../data/portfolio';
import { Navbar } from '../components/Navbar';
import { SectionHeader } from '../components/SectionHeader';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { Footer } from '../components/Footer';

export function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <Navbar variant="dark" />

      <main>
        {/* Title & Work Index */}
        <section className="max-w-[1440px] mx-auto px-5 pt-10 md:pt-16 pb-20 md:pb-28">
          <Reveal>
            <h1 className="m-0 text-[52px] sm:text-[84px] lg:text-[128px] font-semibold leading-[0.95] tracking-[-0.04em] text-[var(--fg)] mb-12 md:mb-16">
              Índice de Trabalhos
            </h1>
          </Reveal>

          <div className="flex flex-col gap-10 md:gap-14">
            {PROJECTS.map((project) => (
              <Reveal key={project.slug}>
                <ProjectCard project={project} variant="large" />
              </Reveal>
            ))}
          </div>
        </section>

        {/* Old Projects */}
        <section className="w-full pb-24 md:pb-32">
          <SectionHeader title="Projetos Anteriores" />

          <div className="max-w-[1440px] mx-auto px-5 pt-8">
            <div className="flex flex-col border-b border-[var(--border)]">
              {OLD_PROJECTS.map((item) => (
                <a
                  key={item.index}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wipe-row border-t border-[var(--border)] py-5 px-3 grid grid-cols-12 items-center gap-4 no-underline text-[var(--fg)]"
                >
                  <div className="col-span-5 sm:col-span-5">
                    <h3 className="m-0 text-[18px] md:text-[24px] font-semibold tracking-[-0.02em]">
                      {item.title}
                    </h3>
                  </div>
                  <div className="col-span-3 sm:col-span-3 font-mono-dm text-[14px] md:text-[16px] opacity-80">
                    {item.year}
                  </div>
                  <div className="col-span-3 sm:col-span-3 text-[14px] md:text-[16px] opacity-80">
                    {item.category}
                  </div>
                  <div className="col-span-1 flex items-center justify-end gap-2 font-mono-dm text-[14px] md:text-[16px]">
                    <span className="hidden sm:inline">{item.index}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
