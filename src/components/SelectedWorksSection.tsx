import { useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '../data/portfolio';
import { filterProjects, type ProjectFilterKey } from '../utils/portfolioFilters';

interface SelectedWorksSectionProps {
  onInspectProject: (projectId: string) => void;
  onOpenDeck: (startPage?: number) => void;
}

const FILTER_OPTIONS: { key: ProjectFilterKey; label: string }[] = [
  { key: 'all', label: 'All Works (6)' },
  { key: 'residential', label: 'Residential (5)' },
  { key: 'commercial', label: 'Commercial (1)' },
  { key: 'renders-moodboards', label: '3D Renders & Mood Boards (3)' },
  { key: 'space-planning-only', label: 'Space Planning Only (3)' },
];

function ProjectGalleryItem({
  project,
  onInspect,
}: {
  project: PortfolioProject;
  onInspect: (id: string) => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group flex flex-col">
      {/* Uncluttered full-bleed project plate */}
      <div className="relative aspect-[16/9.5] w-full overflow-hidden border border-[#443724]/12 bg-[#F3F0E2]">
        {imgError ? (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <span className="font-serif text-2xl text-[#443724]">{project.title}</span>
            <span className="mt-1 text-xs text-[#665B49]">{project.scopeSummary}</span>
          </div>
        ) : (
          <img
            src={project.heroPlateSrc}
            alt={project.heroPlateAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
          />
        )}
      </div>

      {/* Editorial Caption Block underneath matching reference gallery rhythm */}
      <div className="mt-4 flex flex-col gap-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-serif text-2xl font-normal tracking-[-0.02em] text-[#443724] sm:text-[1.75rem]">
            {project.title}
          </h3>
          <span className="font-mono text-xs tabular-nums text-[#877C6A]">
            {project.indexLabel} · {project.pageRange} · {project.plates.length}{' '}
            {project.plates.length === 1 ? 'plate' : 'plates'}
          </span>
        </div>

        <p className="text-xs font-medium text-[#665B49]">
          {project.category} · {project.scopeSummary}
        </p>

        <p className="mt-1 text-sm leading-relaxed text-[#665B49]">{project.brief}</p>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#443724]/10 pt-3">
          <div className="flex items-center gap-1.5" aria-label="Project material palette swatches">
            {project.palette.slice(0, 5).map((swatch) => (
              <span
                key={swatch.name}
                title={`${swatch.name} — ${swatch.finish}`}
                className="h-3.5 w-3.5 rounded-full border border-[#443724]/25"
                style={{ backgroundColor: swatch.hex }}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => onInspect(project.id)}
            className="cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-xs font-semibold tracking-[0.04em] text-[#443724] hover:opacity-70 transition-opacity"
          >
            <span>Inspect {project.title}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function SelectedWorksSection({
  onInspectProject,
  onOpenDeck,
}: SelectedWorksSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterKey>('all');
  const visibleProjects = filterProjects(PORTFOLIO_PROJECTS, activeFilter);

  return (
    <section id="works" className="mx-auto max-w-[1360px] border-t border-[#443724]/20 px-5 py-16 md:px-10 md:py-20">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <h2 className="font-serif text-4xl leading-[1.04] font-normal tracking-[-0.025em] text-[#443724] sm:text-5xl">
            Selected Works
          </h2>
          <p className="mt-2 max-w-[46ch] text-sm text-[#665B49]">
            Academic and internship projects spanning CAD space planning, Enscape &amp; V-Ray
            renders, and curated material mood boards.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenDeck(5)}
          className="cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-xs font-semibold tracking-[0.06em] text-[#443724] hover:opacity-70 transition-opacity"
        >
          <span>View Index Slide</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Clean Rounded Filter Pills */}
      <div
        role="group"
        aria-label="Filter projects by scope or category"
        className="mt-8 flex flex-wrap items-center gap-2"
      >
        {FILTER_OPTIONS.map((opt) => {
          const isActive = activeFilter === opt.key;
          return (
            <button
              key={opt.key}
              type="button"
              onClick={() => setActiveFilter(opt.key)}
              aria-pressed={isActive}
              className={`cursor-pointer whitespace-nowrap shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                isActive
                  ? 'bg-[#443724] text-[#F9F7EC]'
                  : 'border border-[#443724]/20 bg-[#FDFCF7] text-[#665B49] hover:border-[#443724] hover:text-[#443724]'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* 2-Column Editorial Gallery */}
      {visibleProjects.length === 0 ? (
        <div className="mt-10 border border-[#443724]/15 bg-[#FDFCF7] p-12 text-center">
          <Layers className="mx-auto h-6 w-6 text-[#443724]" />
          <p className="mt-3 font-serif text-2xl text-[#443724]">No projects match this filter.</p>
          <button
            type="button"
            onClick={() => setActiveFilter('all')}
            className="mt-4 cursor-pointer rounded-full bg-[#443724] px-5 py-2 text-xs font-medium text-[#F9F7EC]"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <ProjectGalleryItem
              key={project.id}
              project={project}
              onInspect={onInspectProject}
            />
          ))}
        </div>
      )}
    </section>
  );
}
