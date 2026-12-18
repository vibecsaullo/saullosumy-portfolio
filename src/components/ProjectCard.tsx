import { Link } from 'react-router-dom';
import type { ProjectItem } from '../data/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  variant?: 'large' | 'compact';
}

export function ProjectCard({ project, variant = 'large' }: ProjectCardProps) {
  if (variant === 'compact') {
    return (
      <Link
        to={`/projects/${project.slug}`}
        data-cursor="Ver"
        className="group block bg-[var(--card-bg)] border border-[var(--border)]/30 rounded-[20px] p-3 shadow-[var(--shadow-card)] no-underline text-[var(--fg)] transition-transform duration-300 hover:-translate-y-1"
      >
        <div className="aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-[#1b1a1a]">
          <img
            src={project.coverImage}
            alt={project.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>
        <div className="px-2 pt-4 pb-2 flex items-baseline justify-between gap-4">
          <h3 className="text-[24px] md:text-[32px] font-semibold leading-tight tracking-[-0.03em] text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
            {project.title}
          </h3>
          <span className="font-mono-dm text-[14px] md:text-[16px] text-[var(--muted)] shrink-0">
            {project.year}
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/projects/${project.slug}`}
      data-cursor="Ver"
      className="group block w-full bg-[var(--card-bg)] border border-[var(--border)]/30 rounded-[20px] p-3 shadow-[var(--shadow-card)] no-underline text-[var(--fg)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-stretch">
        <div className="lg:col-span-7 overflow-hidden rounded-[12px] bg-[#1b1a1a] aspect-[16/11] lg:aspect-auto lg:min-h-[460px] xl:min-h-[540px]">
          <img
            src={project.coverImage}
            alt={project.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between py-3 px-2 lg:py-6 lg:pr-5">
          <div>
            <p className="font-mono-dm text-[16px] md:text-[18px] text-[var(--muted)] mb-4">
              {project.year}
            </p>
            <h3 className="text-card-title text-[var(--fg)] mb-5 group-hover:text-[var(--accent)] transition-colors">
              {project.title}
            </h3>
            <p className="text-[16px] md:text-[18px] leading-[1.45] text-[var(--muted)]">
              {project.description}
            </p>
          </div>

          <div className="mt-8 pt-4 flex flex-col">
            {project.tags.map((tag) => (
              <div
                key={tag}
                className="border-t border-[var(--border)] py-3 text-[15px] md:text-[16px] font-medium text-[var(--fg)] flex items-center justify-between"
              >
                <span>{tag}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
