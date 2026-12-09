import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { DESIGNER_PROFILE } from '../data/portfolio';

interface NavbarProps {
  onOpenDeck: () => void;
  onInquireClick: () => void;
}

export function Navbar({ onOpenDeck, onInquireClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileNav = (callback?: () => void) => {
    setMobileMenuOpen(false);
    if (callback) callback();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#443724]/12 bg-[#F9F7EC]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-8 px-5 py-4 md:px-10">
        {/* Zone 1: Minimal Serif Brand Wordmark */}
        <a
          href="#top"
          className="font-serif text-xl font-medium tracking-tight text-[#443724] whitespace-nowrap shrink-0 hover:opacity-75 transition-opacity"
        >
          {DESIGNER_PROFILE.name}
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-xs font-medium tracking-[0.04em] text-[#665B49]"
        >
          <a
            href="#works"
            className="whitespace-nowrap shrink-0 hover:text-[#443724] hover:underline underline-offset-4 transition-colors"
          >
            Selected Works
          </a>
          <a
            href="#practice"
            className="whitespace-nowrap shrink-0 hover:text-[#443724] hover:underline underline-offset-4 transition-colors"
          >
            About
          </a>
          <a
            href="#journey"
            className="whitespace-nowrap shrink-0 hover:text-[#443724] hover:underline underline-offset-4 transition-colors"
          >
            Journey
          </a>
          <button
            type="button"
            onClick={onOpenDeck}
            className="cursor-pointer whitespace-nowrap shrink-0 hover:text-[#443724] hover:underline underline-offset-4 transition-colors"
          >
            Deck View
          </button>
          <a
            href="#contact"
            className="whitespace-nowrap shrink-0 hover:text-[#443724] hover:underline underline-offset-4 transition-colors"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Single Primary Pill Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onInquireClick}
            className="cursor-pointer inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-full bg-[#443724] px-5 py-2.5 text-xs font-medium tracking-[0.04em] text-[#F9F7EC] hover:bg-[#2E2518] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#443724] transition-colors"
          >
            <span>Get in Touch</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#443724]/20 text-[#443724] md:hidden hover:bg-[#F3F0E2] transition-colors"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#443724]/12 bg-[#F9F7EC] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            <a
              href="#works"
              onClick={() => handleMobileNav()}
              className="py-2.5 text-sm font-medium text-[#443724]"
            >
              Selected Works
            </a>
            <a
              href="#practice"
              onClick={() => handleMobileNav()}
              className="py-2.5 text-sm font-medium text-[#443724]"
            >
              About
            </a>
            <a
              href="#journey"
              onClick={() => handleMobileNav()}
              className="py-2.5 text-sm font-medium text-[#443724]"
            >
              Journey
            </a>
            <button
              type="button"
              onClick={() => handleMobileNav(onOpenDeck)}
              className="py-2.5 text-left text-sm font-medium text-[#443724]"
            >
              Deck View (25 Slides)
            </button>
            <a
              href="#contact"
              onClick={() => handleMobileNav()}
              className="py-2.5 text-sm font-medium text-[#443724]"
            >
              Contact
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
