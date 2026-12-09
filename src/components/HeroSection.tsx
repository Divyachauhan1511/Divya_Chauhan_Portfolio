import { useState } from 'react';
import { ArrowRight, BookOpen, FileDown } from 'lucide-react';
import { DESIGNER_PROFILE, PORTFOLIO_PROJECTS } from '../data/portfolio';
import { getPortfolioStats } from '../utils/portfolioFilters';

interface HeroSectionProps {
  onOpenDeck: (startPage?: number) => void;
  onInspectProject: (projectId: string) => void;
}

const FEATURED_SLIDES = [
  {
    projectId: 'shilp-serene',
    label: '02 · Shilp Serene — Living & Dining',
    scope: 'Space Planning · 3D Renders · Mood Boards',
    src: '/assets/aistudio/Portfolio_page-10_2a8d2069.png',
    alt: 'Shilp Serene living and dining 3D visualization plate',
  },
  {
    projectId: 'aadhvan-shine',
    label: '01 · Aadhvan Shine — Bedroom Suite',
    scope: 'Space Planning · 3D Renders · Mood Board',
    src: '/assets/aistudio/Portfolio_page-07_5a272d12.png',
    alt: 'Aadhvan Shine bedroom 3D visualization plate',
  },
  {
    projectId: 'arise-vibrant',
    label: '03 · Arise Vibrant — Bedroom 1',
    scope: 'Space Planning · 3D Renders · Mood Boards',
    src: '/assets/aistudio/Portfolio_page-18_34bfdc06.png',
    alt: 'Arise Vibrant bedroom 1 3D visualization plate',
  },
];

export function HeroSection({ onOpenDeck, onInspectProject }: HeroSectionProps) {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);
  const activeFeatured = FEATURED_SLIDES[featuredIndex];
  const stats = getPortfolioStats(PORTFOLIO_PROJECTS);

  return (
    <section id="top" className="mx-auto max-w-[1360px] px-5 pt-8 pb-12 md:px-10 md:pt-12 md:pb-16">
      {/* Top Editorial Header Row inspired by reference template */}
      <div className="flex flex-col justify-between gap-6 pb-7 lg:flex-row lg:items-end">
        <div>
          <p className="mb-3 text-xs font-medium tracking-[0.06em] text-[#665B49]">
            Portfolio {DESIGNER_PROFILE.year} · Interior Design Student · {DESIGNER_PROFILE.basedIn}
          </p>
          <h1 className="font-serif text-[2.65rem] leading-[0.98] font-normal tracking-[-0.03em] text-[#443724] [text-wrap:balance] sm:text-6xl xl:text-[4.5rem]">
            Designing spaces
            <br />
            that <span className="italic">hold stories.</span>
          </h1>
        </div>

        <div className="flex flex-col items-start gap-4 lg:max-w-[380px] lg:items-end lg:text-right">
          <p className="text-sm leading-relaxed text-[#665B49]">
            Mindful residential and commercial spatial design—bridging engineering structure with
            hands-on craft and 3D visualization.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="#works"
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-xs font-semibold tracking-[0.06em] text-[#443724] hover:opacity-70 transition-opacity"
            >
              <span>View My Work</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => onOpenDeck(1)}
              className="cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-xs font-medium tracking-[0.04em] text-[#665B49] hover:text-[#443724] transition-colors"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>25-Slide Deck</span>
            </button>
            <a
              href={DESIGNER_PROFILE.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-xs font-medium tracking-[0.04em] text-[#665B49] hover:text-[#443724] transition-colors"
            >
              <FileDown className="h-3.5 w-3.5" />
              <span>PDF</span>
            </a>
          </div>
        </div>
      </div>

      {/* Sweeping Full-Width Featured Render Showcase */}
      <div className="overflow-hidden border border-[#443724]/12 bg-[#FDFCF7]">
        <div className="aspect-[16/8.6] w-full overflow-hidden bg-[#F3F0E2]">
          {imageFailed ? (
            <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
              <span className="font-serif text-3xl text-[#443724]">{activeFeatured.label}</span>
              <span className="mt-1 text-xs text-[#665B49]">{activeFeatured.scope}</span>
            </div>
          ) : (
            <img
              src={activeFeatured.src}
              alt={activeFeatured.alt}
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover transition-opacity duration-200"
            />
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#443724]/12 bg-[#FDFCF7] px-5 py-3.5 md:px-7">
          <div>
            <p className="font-serif text-lg font-medium text-[#443724]">{activeFeatured.label}</p>
            <p className="text-xs text-[#665B49]">{activeFeatured.scope}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5" role="group" aria-label="Featured plate switcher">
              {FEATURED_SLIDES.map((slide, idx) => (
                <button
                  key={slide.projectId}
                  type="button"
                  onClick={() => {
                    setImageFailed(false);
                    setFeaturedIndex(idx);
                  }}
                  aria-label={`Show featured plate ${idx + 1}: ${slide.label}`}
                  aria-pressed={idx === featuredIndex}
                  className={`cursor-pointer h-8 rounded-full px-3 font-mono text-xs tabular-nums transition-colors ${
                    idx === featuredIndex
                      ? 'bg-[#443724] text-[#F9F7EC]'
                      : 'border border-[#443724]/20 bg-[#F9F7EC] text-[#665B49] hover:border-[#443724]'
                  }`}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onInspectProject(activeFeatured.projectId)}
              className="cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full border border-[#443724]/30 px-4 py-1.5 text-xs font-medium text-[#443724] hover:bg-[#443724] hover:text-[#F9F7EC] transition-colors"
            >
              <span>Inspect Case Study</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Centered Student Manifesto Band inspired by reference template */}
      <div className="mx-auto max-w-[740px] py-16 text-center md:py-20">
        <h2 className="font-serif text-4xl leading-[1.08] font-normal tracking-[-0.025em] text-[#443724] [text-wrap:balance] sm:text-5xl">
          From Structured Code
          <br />
          to Calm Composition
        </h2>
        <p className="mt-5 text-[15px] leading-[1.7] text-[#665B49]">
          After completing a B.Tech in Computer Science, I stepped into interior design at NIF
          Global Institute, Ahmedabad—combining analytical space planning with tactile warmth from
          wood carving, texture art, and clay modelling.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-6">
          <a
            href="#practice"
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.06em] text-[#443724] hover:opacity-70 transition-opacity"
          >
            <span>Explore My Practice</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={() => onOpenDeck(1)}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-[#443724] px-5 py-2.5 text-xs font-medium text-[#F9F7EC] hover:bg-[#2E2518] transition-colors"
          >
            <span>Open Full 25-Slide Deck</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Clean inline architectural counts */}
        <div className="mt-10 grid grid-cols-2 border-y border-[#443724]/15 py-4 sm:grid-cols-4">
          <div className="px-3 py-1">
            <p className="font-serif text-2xl tabular-nums text-[#443724]">0{stats.totalProjects}</p>
            <p className="mt-0.5 text-xs text-[#665B49]">Selected Projects</p>
          </div>
          <div className="border-l border-[#443724]/12 px-3 py-1">
            <p className="font-serif text-2xl tabular-nums text-[#443724]">
              0{stats.residentialCount} / 0{stats.commercialCount}
            </p>
            <p className="mt-0.5 text-xs text-[#665B49]">Residential &amp; Office</p>
          </div>
          <div className="border-t border-[#443724]/12 px-3 py-1 sm:border-t-0 sm:border-l">
            <p className="font-serif text-2xl tabular-nums text-[#443724]">
              0{stats.renderPlatesCount}
            </p>
            <p className="mt-0.5 text-xs text-[#665B49]">3D Render Sets</p>
          </div>
          <div className="border-t border-l border-[#443724]/12 px-3 py-1 sm:border-t-0">
            <p className="font-serif text-2xl tabular-nums text-[#443724]">
              0{stats.moodBoardCount}
            </p>
            <p className="mt-0.5 text-xs text-[#665B49]">Mood Boards</p>
          </div>
        </div>
      </div>
    </section>
  );
}
