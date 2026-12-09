import { useState } from 'react';
import { Check, Copy, ExternalLink, FileDown } from 'lucide-react';
import { DESIGNER_PROFILE } from '../data/portfolio';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    }
  };

  return (
    <section id="contact" className="border-t border-[#443724]/20 bg-[#F9F7EC]">
      <div className="mx-auto max-w-[1360px] px-5 py-16 md:px-10 md:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          {/* Left: Editorial Closing */}
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.06em] text-[#665B49]">
              Page 25 · Contact &amp; Collaboration
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.06] font-normal tracking-[-0.025em] text-[#443724] [text-wrap:balance] sm:text-5xl">
              Thank you for viewing.{' '}
              <span className="block italic">Let&apos;s shape spaces together.</span>
            </h2>
            <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-[#665B49]">
              Open to interior design studio internships, junior designer roles, and residential
              or commercial visualization collaborations in Ahmedabad and beyond.
            </p>
          </div>

          {/* Right: Direct Contact Details & PDF Action */}
          <div className="space-y-5 border-t border-[#443724]/15 pt-6 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
            <div className="flex items-center justify-between gap-3 border-b border-[#443724]/12 pb-4">
              <div>
                <p className="text-[11px] font-medium tracking-[0.06em] text-[#877C6A]">Email</p>
                <a
                  href={`mailto:${DESIGNER_PROFILE.email}`}
                  className="mt-0.5 block text-sm font-medium text-[#443724] hover:opacity-75"
                >
                  {DESIGNER_PROFILE.email}
                </a>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('email', DESIGNER_PROFILE.email)}
                aria-label="Copy Divya's email"
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-[#443724]/20 bg-[#FDFCF7] px-3.5 py-1.5 text-xs font-medium text-[#443724] hover:border-[#443724] transition-colors"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 border-b border-[#443724]/12 pb-4">
              <div>
                <p className="text-[11px] font-medium tracking-[0.06em] text-[#877C6A]">Phone</p>
                <a
                  href={`tel:${DESIGNER_PROFILE.phone}`}
                  className="mt-0.5 block font-mono text-sm font-medium tabular-nums text-[#443724] hover:opacity-75"
                >
                  {DESIGNER_PROFILE.phone}
                </a>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('phone', DESIGNER_PROFILE.phone)}
                aria-label="Copy Divya's phone"
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-[#443724]/20 bg-[#FDFCF7] px-3.5 py-1.5 text-xs font-medium text-[#443724] hover:border-[#443724] transition-colors"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div>
                <p className="text-[11px] font-medium tracking-[0.06em] text-[#877C6A]">
                  LinkedIn
                </p>
                <a
                  href={DESIGNER_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-flex items-center gap-1 text-sm font-medium text-[#443724] hover:underline underline-offset-4"
                >
                  <span>{DESIGNER_PROFILE.linkedinHandle}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <a
                href={DESIGNER_PROFILE.pdfUrl}
                download="Divya_Chauhan_Portfolio_2026.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-[#443724] px-5 py-2.5 text-xs font-medium tracking-[0.04em] text-[#F9F7EC] hover:bg-[#2E2518] transition-colors"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>Download PDF Portfolio</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
