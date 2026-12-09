import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, FileDown, X, ZoomIn, ZoomOut } from 'lucide-react';
import { DECK_SLIDES, DESIGNER_PROFILE } from '../data/portfolio';

interface DeckReaderModalProps {
  isOpen: boolean;
  initialPage: number;
  onClose: () => void;
  onJumpToProject: (projectId: string) => void;
}

export function DeckReaderModal({
  isOpen,
  initialPage,
  onClose,
  onJumpToProject,
}: DeckReaderModalProps) {
  const [pageNumber, setPageNumber] = useState(initialPage);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setPageNumber(initialPage);
    setZoomed(false);
  }, [initialPage, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        setZoomed(false);
        setPageNumber((prev) => (prev >= DECK_SLIDES.length ? 1 : prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setZoomed(false);
        setPageNumber((prev) => (prev <= 1 ? DECK_SLIDES.length : prev - 1));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeSlide =
    DECK_SLIDES.find((s) => s.pageNumber === pageNumber) ?? DECK_SLIDES[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="deck-reader-title"
      className="fixed inset-0 z-50 flex flex-col bg-[#2E2518]/80 backdrop-blur-xs"
    >
      <div className="mx-auto flex h-full w-full max-w-[1360px] flex-col bg-[#F9F7EC] md:my-4 md:h-[calc(100%-2rem)] md:border md:border-[#443724]/20">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#443724]/15 bg-[#FDFCF7] px-5 py-3 md:px-7">
          <div>
            <p className="font-mono text-[11px] tabular-nums text-[#877C6A]">
              SLIDE {String(activeSlide.pageNumber).padStart(2, '0')} / {DECK_SLIDES.length} ·{' '}
              {activeSlide.section}
            </p>
            <h2 id="deck-reader-title" className="font-serif text-xl font-normal text-[#443724]">
              {activeSlide.label}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {activeSlide.projectId && (
              <button
                type="button"
                onClick={() => onJumpToProject(activeSlide.projectId!)}
                className="cursor-pointer inline-flex items-center gap-1 rounded-full border border-[#443724]/30 bg-[#FDFCF7] px-3.5 py-1.5 text-xs font-medium text-[#443724] hover:bg-[#443724] hover:text-[#F9F7EC] transition-colors"
              >
                <span>Open Case Study</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            )}

            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-[#443724]/20 bg-[#F9F7EC] px-3.5 py-1.5 text-xs font-medium text-[#443724] hover:border-[#443724]"
            >
              {zoomed ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
              <span>{zoomed ? 'Reset' : 'Zoom'}</span>
            </button>

            <a
              href={DESIGNER_PROFILE.pdfUrl}
              download="Divya_Chauhan_Portfolio_2026.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#443724]/20 bg-[#F9F7EC] px-3.5 py-1.5 text-xs font-medium text-[#443724] hover:border-[#443724]"
            >
              <FileDown className="h-3.5 w-3.5" />
              <span>PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close slide deck viewer"
              className="cursor-pointer ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#443724] text-[#F9F7EC] hover:bg-[#2E2518]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Main Slide Viewport */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="mx-auto max-w-[1120px]">
            <div className="border border-[#443724]/15 bg-[#FDFCF7] p-2 sm:p-3">
              <div
                className={`aspect-[16/9] w-full bg-[#F3F0E2] ${
                  zoomed ? 'overflow-auto' : 'overflow-hidden'
                }`}
              >
                <img
                  src={activeSlide.src}
                  alt={activeSlide.label}
                  referrerPolicy="no-referrer"
                  className={
                    zoomed ? 'w-[160%] max-w-none cursor-zoom-out' : 'h-full w-full object-contain'
                  }
                  onClick={() => setZoomed((z) => !z)}
                />
              </div>
            </div>

            {/* Slide Navigation Controls */}
            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setZoomed(false);
                  setPageNumber((p) => (p <= 1 ? DECK_SLIDES.length : p - 1));
                }}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-[#443724]/20 bg-[#FDFCF7] px-4 py-2 text-xs font-medium text-[#443724] hover:border-[#443724]"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous Slide</span>
              </button>

              <span className="font-mono text-xs tabular-nums text-[#665B49]">
                Page {String(activeSlide.pageNumber).padStart(2, '0')} of {DECK_SLIDES.length}
              </span>

              <button
                type="button"
                onClick={() => {
                  setZoomed(false);
                  setPageNumber((p) => (p >= DECK_SLIDES.length ? 1 : p + 1));
                }}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-[#443724] px-4 py-2 text-xs font-medium text-[#F9F7EC] hover:bg-[#2E2518]"
              >
                <span>Next Slide</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {/* 25-Slide Strip */}
            <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
              {DECK_SLIDES.map((slide) => {
                const isCurrent = slide.pageNumber === activeSlide.pageNumber;
                return (
                  <button
                    key={slide.pageNumber}
                    type="button"
                    onClick={() => {
                      setZoomed(false);
                      setPageNumber(slide.pageNumber);
                    }}
                    aria-label={`Go to slide ${slide.pageNumber}: ${slide.label}`}
                    className={`cursor-pointer w-28 shrink-0 border p-1 text-left transition-colors ${
                      isCurrent
                        ? 'border-[#443724] bg-[#FDFCF7]'
                        : 'border-[#443724]/15 bg-[#FDFCF7]/60 hover:border-[#443724]/45'
                    }`}
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden bg-[#F3F0E2]">
                      <img
                        src={slide.src}
                        alt={`Slide ${slide.pageNumber}`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="mt-1 truncate font-mono text-[10px] tabular-nums text-[#665B49]">
                      {String(slide.pageNumber).padStart(2, '0')} · {slide.section}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
