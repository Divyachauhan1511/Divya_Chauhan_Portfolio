import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SelectedWorksSection } from './components/SelectedWorksSection';
import { PracticeAndJourneySection } from './components/PracticeAndJourneySection';
import { ContactSection } from './components/ContactSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { DeckReaderModal } from './components/DeckReaderModal';
import { DESIGNER_PROFILE } from './data/portfolio';

export default function App() {
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [deckOpen, setDeckOpen] = useState(false);
  const [deckStartPage, setDeckStartPage] = useState(1);
  const [portraitError, setPortraitError] = useState(false);

  const handleOpenDeck = (startPage = 1) => {
    setActiveProjectId(null);
    setDeckStartPage(startPage);
    setDeckOpen(true);
  };

  const handleInspectProject = (projectId: string) => {
    setDeckOpen(false);
    setActiveProjectId(projectId);
  };

  const handleInquireClick = () => {
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F9F7EC] text-[#443724]">
      <Navbar
        onOpenDeck={() => handleOpenDeck(1)}
        onInquireClick={handleInquireClick}
      />

      <main>
        <HeroSection
          onOpenDeck={handleOpenDeck}
          onInspectProject={handleInspectProject}
        />

        <SelectedWorksSection
          onInspectProject={handleInspectProject}
          onOpenDeck={handleOpenDeck}
        />

        <PracticeAndJourneySection />

        <ContactSection />
      </main>

      {/* Editorial Footer merging personal portrait with wordmark */}
      <footer className="border-t border-[#443724]/15 bg-[#F9F7EC]">
        <div className="mx-auto max-w-[1360px] px-5 pt-12 pb-8 md:px-10">
          <div className="flex flex-col gap-6 border-b border-[#443724]/15 pb-8 sm:flex-row sm:items-center sm:gap-8">
            <div className="w-24 shrink-0 overflow-hidden border border-[#443724]/15 bg-[#FDFCF7] p-1.5 sm:w-28">
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#F3F0E2]">
                {portraitError ? (
                  <div className="flex h-full w-full items-center justify-center p-2 text-center">
                    <span className="font-serif text-sm text-[#443724]">
                      {DESIGNER_PROFILE.name}
                    </span>
                  </div>
                ) : (
                  <img
                    src={DESIGNER_PROFILE.portraitPlateSrc}
                    alt="Portrait of Divya Chauhan"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="h-full w-full object-cover object-[20%_46%] scale-[1.85] origin-[16%_42%]"
                  />
                )}
              </div>
            </div>

            <div>
              <p className="font-serif text-4xl leading-none font-normal tracking-[-0.03em] text-[#443724] sm:text-6xl md:text-[5rem]">
                {DESIGNER_PROFILE.name}
              </p>
              <p className="mt-2.5 text-sm text-[#665B49]">
                {DESIGNER_PROFILE.title} Student · {DESIGNER_PROFILE.tagline}
              </p>
              <p className="mt-1.5 text-xs text-[#877C6A]">
                Based in {DESIGNER_PROFILE.basedIn} · Fluent in{' '}
                {DESIGNER_PROFILE.languages.join(' · ')}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#665B49]">
            <span>
              {DESIGNER_PROFILE.basedIn} · Portfolio {DESIGNER_PROFILE.year}
            </span>
            <div className="flex flex-wrap items-center gap-6">
              <a href="#works" className="hover:text-[#443724] transition-colors">
                Selected Works
              </a>
              <a href="#practice" className="hover:text-[#443724] transition-colors">
                About
              </a>
              <button
                type="button"
                onClick={() => handleOpenDeck(1)}
                className="cursor-pointer hover:text-[#443724] transition-colors"
              >
                25-Slide Deck
              </button>
              <a
                href={DESIGNER_PROFILE.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#443724] transition-colors"
              >
                Portfolio PDF
              </a>
            </div>
          </div>
        </div>
      </footer>

      <CaseStudyModal
        projectId={activeProjectId}
        onClose={() => setActiveProjectId(null)}
        onSelectProject={handleInspectProject}
      />

      <DeckReaderModal
        isOpen={deckOpen}
        initialPage={deckStartPage}
        onClose={() => setDeckOpen(false)}
        onJumpToProject={handleInspectProject}
      />
    </div>
  );
}
