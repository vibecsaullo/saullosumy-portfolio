import { Link } from 'react-router-dom';
import type { ProjectItem } from '../data/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  variant?: 'large' | 'compact';
  darkSurface?: boolean;
  hideDescriptionOnMobile?: boolean;
}

export function ProjectCard({
  project,
  variant = 'large',
  darkSurface = false,
  hideDescriptionOnMobile = false,
}: ProjectCardProps) {
  if (variant === 'compact') {
    return (
      <Link
        to={`/projects/${project.slug}`}
        data-cursor="Ver"
        className="group block bg-[var(--card-bg)] border border-[var(--border)]/50 rounded-[16px] p-3 no-underline text-[var(--fg)] transition-transform duration-300 hover:-translate-y-1"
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
          <h3 className="text-[22px] md:text-[32px] font-semibold leading-tight tracking-[-0.03em] text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
            {project.title}
          </h3>
          <span className="font-mono-dm text-[14px] md:text-[16px] text-[var(--muted)] shrink-0">
            {project.year}
          </span>
        </div>
      </Link>
    );
  }

  const panelSurface = darkSurface
    ? 'bg-[#121111] border-[#333030] text-white'
    : 'bg-[var(--bg)] border-[var(--border)] text-[var(--fg)]';
  const mutedText = darkSurface ? 'text-[#a7a0a0]' : 'text-[var(--muted)]';
  const dividerBorder = darkSurface ? 'divide-[#333030]' : 'divide-[var(--border)]';

  return (
    <Link
      to={`/projects/${project.slug}`}
      data-cursor="Ver"
      className="group grid grid-cols-1 lg:grid-cols-12 gap-3 w-full no-underline lg:h-[calc(100vh-112px)] lg:max-h-[760px] lg:min-h-[540px]"
    >
      {/* Left / Top Panel: Separate Rounded Image Frame */}
      <div
        className={`lg:col-span-8 overflow-hidden rounded-[16px] border ${
          darkSurface ? 'border-[#333030] bg-[#181717]' : 'border-[var(--border)] bg-[var(--surface-subtle)]'
        } ${
          hideDescriptionOnMobile
            ? 'h-[43svh] sm:h-[48svh] lg:h-full'
            : 'aspect-[16/11] lg:aspect-auto lg:h-full'
        }`}
      >
        <img
          src={project.coverImage}
          alt={project.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>

      {/* Right / Bottom Panel: Separate Rounded Bordered Info Card */}
      <div
        className={`lg:col-span-4 rounded-[16px] border ${panelSurface} p-5 sm:p-7 lg:p-9 flex flex-col justify-between lg:h-full`}
      >
        <div className="flex flex-col">
          <p className={`m-0 font-mono-dm text-[15px] md:text-[16px] ${mutedText} mb-2 lg:mb-4`}>
            {project.year}
          </p>
          <h3 className="m-0 text-[28px] sm:text-[38px] xl:text-[56px] font-semibold leading-[1.04] tracking-[-0.035em] mb-4 lg:mb-6 group-hover:text-[var(--accent)] transition-colors">
            {project.title}
          </h3>
          <p
            className={`m-0 text-[15px] md:text-[17px] leading-[1.5] ${mutedText} ${
              hideDescriptionOnMobile ? 'hidden lg:block' : 'block'
            }`}
          >
            {project.description}
          </p>
        </div>

        <div className={`mt-2 lg:mt-8 flex flex-col divide-y ${dividerBorder}`}>
          {project.tags.map((tag) => (
            <div
              key={tag}
              className={`py-2.5 lg:py-3 first:pt-0 last:pb-0 text-[14px] md:text-[16px] font-normal ${mutedText}`}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    </Link>
  );
}
