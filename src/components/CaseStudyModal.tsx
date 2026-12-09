import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '../data/portfolio';
import {
  filterProjectPlates,
  getAdjacentProjectId,
  type PlateFilterKey,
} from '../utils/portfolioFilters';

interface CaseStudyModalProps {
  projectId: string | null;
  onClose: () => void;
  onSelectProject: (projectId: string) => void;
}

const PLATE_FILTERS: { key: PlateFilterKey; label: string }[] = [
  { key: 'all', label: 'All Plates' },
  { key: 'space-plan', label: 'Space Plan' },
  { key: '3d-render', label: '3D Renders' },
  { key: 'mood-board', label: 'Mood Boards' },
];

export function CaseStudyModal({
  projectId,
  onClose,
  onSelectProject,
}: CaseStudyModalProps) {
  const project: PortfolioProject | undefined = PORTFOLIO_PROJECTS.find(
    (p) => p.id === projectId
  );

  const [plateFilter, setPlateFilter] = useState<PlateFilterKey>('all');
  const [selectedPlateId, setSelectedPlateId] = useState<string | null>(null);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setPlateFilter('all');
    setSelectedPlateId(null);
    setZoomed(false);
  }, [projectId]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const filteredPlates = filterProjectPlates(project.plates, plateFilter);
  const activePlate =
    filteredPlates.find((pl) => pl.id === selectedPlateId) ??
    filteredPlates[0] ??
    project.plates[0];

  const activePlateIndex = filteredPlates.findIndex((pl) => pl.id === activePlate?.id);

  const handleStepPlate = (dir: 'prev' | 'next') => {
    if (filteredPlates.length <= 1) return;
    const nextIdx =
      dir === 'next'
        ? (activePlateIndex + 1) % filteredPlates.length
        : (activePlateIndex - 1 + filteredPlates.length) % filteredPlates.length;
    setSelectedPlateId(filteredPlates[nextIdx].id);
    setZoomed(false);
  };

  const prevProjectId = getAdjacentProjectId(PORTFOLIO_PROJECTS, project.id, 'prev');
  const nextProjectId = getAdjacentProjectId(PORTFOLIO_PROJECTS, project.id, 'next');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex flex-col bg-[#2E2518]/75 backdrop-blur-xs"
    >
      <div className="mx-auto flex h-full w-full max-w-[1400px] flex-col bg-[#F9F7EC] shadow-2xl md:my-4 md:h-[calc(100%-2rem)] md:border md:border-[#443724]/20">
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#443724]/15 bg-[#FDFCF7] px-5 py-3.5 md:px-8">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs tabular-nums text-[#877C6A]">
              PROJECT {project.indexLabel} · {project.pageRange}
            </span>
            <h2
              id="case-study-title"
              className="font-serif text-2xl font-normal tracking-tight text-[#443724] sm:text-3xl"
            >
              {project.title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {prevProjectId && (
              <button
                type="button"
                onClick={() => onSelectProject(prevProjectId)}
                aria-label="Previous project"
                className="cursor-pointer inline-flex items-center gap-1 rounded-full border border-[#443724]/20 bg-[#F9F7EC] px-3.5 py-1.5 text-xs font-medium text-[#443724] hover:border-[#443724]"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Prev Project</span>
              </button>
            )}
            {nextProjectId && (
              <button
                type="button"
                onClick={() => onSelectProject(nextProjectId)}
                aria-label="Next project"
                className="cursor-pointer inline-flex items-center gap-1 rounded-full border border-[#443724]/20 bg-[#F9F7EC] px-3.5 py-1.5 text-xs font-medium text-[#443724] hover:border-[#443724]"
              >
                <span className="hidden sm:inline">Next Project</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="cursor-pointer ml-2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#443724] text-[#F9F7EC] hover:bg-[#2E2518] transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Case Study Body */}
        <div className="flex-1 overflow-y-auto p-5 md:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left 8 Columns: Plate Viewer & Thumbnails */}
            <div className="lg:col-span-8">
              {/* Plate Kind Tabs + Zoom Control */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter project plates">
                  {PLATE_FILTERS.map((f) => {
                    const count =
                      f.key === 'all'
                        ? project.plates.length
                        : project.plates.filter((p) => p.kind === f.key).length;
                    if (f.key !== 'all' && count === 0) return null;
                    const active = plateFilter === f.key;
                    return (
                      <button
                        key={f.key}
                        type="button"
                        onClick={() => {
                          setPlateFilter(f.key);
                          setSelectedPlateId(null);
                          setZoomed(false);
                        }}
                        aria-pressed={active}
                        className={`cursor-pointer whitespace-nowrap shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium ${
                          active
                            ? 'bg-[#443724] text-[#F9F7EC]'
                            : 'border border-[#443724]/20 bg-[#FDFCF7] text-[#665B49] hover:border-[#443724]'
                        }`}
                      >
                        {f.label} ({count})
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-[#443724]/20 bg-[#FDFCF7] px-3.5 py-1.5 text-xs font-medium text-[#443724] hover:border-[#443724]"
                  >
                    {zoomed ? (
                      <>
                        <ZoomOut className="h-3.5 w-3.5" />
                        <span>Reset Zoom</span>
                      </>
                    ) : (
                      <>
                        <ZoomIn className="h-3.5 w-3.5" />
                        <span>Inspect 1.6×</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Active Plate Frame */}
              {activePlate && (
                <div className="border border-[#443724]/15 bg-[#FDFCF7] p-3">
                  <div
                    className={`relative aspect-[16/9] w-full bg-[#F3F0E2] ${
                      zoomed ? 'overflow-auto' : 'overflow-hidden'
                    }`}
                  >
                    <img
                      src={activePlate.src}
                      alt={`${project.title} — ${activePlate.title}`}
                      referrerPolicy="no-referrer"
                      className={`transition-transform duration-200 ${
                        zoomed
                          ? 'w-[160%] max-w-none cursor-zoom-out'
                          : 'h-full w-full object-contain'
                      }`}
                      onClick={() => setZoomed((z) => !z)}
                    />
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#443724]/12 pt-3">
                    <div>
                      <p className="font-serif text-xl font-normal text-[#443724]">
                        {activePlate.title}
                        <span className="ml-2 font-mono text-xs tabular-nums text-[#877C6A]">
                          P. {String(activePlate.pageNumber).padStart(2, '0')}
                        </span>
                      </p>
                      <p className="mt-0.5 text-xs text-[#665B49]">{activePlate.caption}</p>
                    </div>

                    {filteredPlates.length > 1 && (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleStepPlate('prev')}
                          aria-label="Previous plate"
                          className="cursor-pointer inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#443724]/20 bg-[#F9F7EC] text-[#443724] hover:border-[#443724]"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <span className="px-2 font-mono text-xs tabular-nums text-[#665B49]">
                          {activePlateIndex + 1} / {filteredPlates.length}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleStepPlate('next')}
                          aria-label="Next plate"
                          className="cursor-pointer inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#443724]/20 bg-[#F9F7EC] text-[#443724] hover:border-[#443724]"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Thumbnail Strip */}
              {filteredPlates.length > 1 && (
                <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
                  {filteredPlates.map((plate) => {
                    const isCurrent = plate.id === activePlate?.id;
                    return (
                      <button
                        key={plate.id}
                        type="button"
                        onClick={() => {
                          setSelectedPlateId(plate.id);
                          setZoomed(false);
                        }}
                        className={`cursor-pointer border p-1.5 text-left transition-colors ${
                          isCurrent
                            ? 'border-[#443724] bg-[#FDFCF7]'
                            : 'border-[#443724]/15 bg-[#FDFCF7]/60 hover:border-[#443724]/45'
                        }`}
                      >
                        <div className="aspect-[16/9] w-full overflow-hidden bg-[#F3F0E2]">
                          <img
                            src={plate.src}
                            alt={plate.title}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <p className="mt-1.5 truncate text-[11px] font-medium text-[#443724]">
                          {plate.title}
                        </p>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right 4 Columns: Architectural Brief, Dimensions & Materials */}
            <div className="space-y-6 lg:col-span-4">
              <div className="border border-[#443724]/12 bg-[#FDFCF7] p-5">
                <p className="text-xs font-semibold tracking-[0.06em] text-[#443724]">
                  Design Concept
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#665B49]">
                  {project.designConcept}
                </p>

                <div className="mt-4 border-t border-[#443724]/12 pt-4">
                  <p className="text-xs font-semibold text-[#443724]">Scope</p>
                  <ul className="mt-2 space-y-1.5 text-xs text-[#665B49]">
                    {project.scopeItems.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span aria-hidden="true" className="h-1 w-1 rounded-full shrink-0 bg-[#443724]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Room Dimensions Table */}
              <div className="border border-[#443724]/12 bg-[#FDFCF7] p-5">
                <p className="text-xs font-semibold tracking-[0.06em] text-[#443724]">
                  Spatial Schedule
                </p>
                <div className="mt-3 divide-y divide-[#443724]/10">
                  {project.rooms.map((room) => (
                    <div key={room.name} className="py-2.5 first:pt-0 last:pb-0">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-xs font-medium text-[#443724]">{room.name}</span>
                        <span className="font-mono text-xs tabular-nums text-[#665B49]">
                          {room.dimensions}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#877C6A]">{room.notes}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Material & Color Palette */}
              <div className="border border-[#443724]/12 bg-[#FDFCF7] p-5">
                <p className="text-xs font-semibold tracking-[0.06em] text-[#443724]">
                  Material &amp; Color Palette
                </p>
                <div className="mt-3 space-y-2.5">
                  {project.palette.map((swatch) => (
                    <div key={swatch.name} className="flex items-center gap-3">
                      <span
                        className="h-6 w-6 rounded-full shrink-0 border border-[#443724]/25"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-[#443724]">{swatch.name}</p>
                        <p className="text-[11px] text-[#877C6A]">{swatch.finish}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 border-t border-[#443724]/10 pt-3">
                  <p className="text-[11px] font-medium text-[#877C6A]">
                    Key Elements:{' '}
                    <span className="text-[#443724]">{project.keyElements.join(' · ')}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
