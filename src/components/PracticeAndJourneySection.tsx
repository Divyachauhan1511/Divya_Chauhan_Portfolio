import { useState } from 'react';
import { DESIGNER_PROFILE, JOURNEY_MILESTONES } from '../data/portfolio';

export function PracticeAndJourneySection() {
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string>(
    JOURNEY_MILESTONES[JOURNEY_MILESTONES.length - 1].id
  );

  const selectedMilestone =
    JOURNEY_MILESTONES.find((m) => m.id === selectedMilestoneId) ?? JOURNEY_MILESTONES[0];

  return (
    <>
      {/* Practice & About Section */}
      <section
        id="practice"
        className="border-t border-[#443724]/20 bg-[#F3F0E2]/55"
      >
        <div className="mx-auto max-w-[1360px] px-5 py-16 md:px-10 md:py-20">
          <div>
            <p className="text-xs font-medium tracking-[0.06em] text-[#665B49]">
              About the Student · Pages 02 – 03
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal tracking-[-0.025em] text-[#443724] sm:text-5xl">
              The practice, <span className="italic">at a glance</span>
            </h2>

            <p className="mt-5 max-w-[68ch] text-[15px] leading-[1.75] text-[#665B49]">
              {DESIGNER_PROFILE.bio}
            </p>

            {/* Clean 3-Column Hairline Matrix */}
            <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#443724]/15 pt-8 sm:grid-cols-3">
              <div>
                <h3 className="font-serif text-2xl font-normal text-[#443724]">Foundation</h3>
                <ul className="mt-4 space-y-4">
                  {DESIGNER_PROFILE.education.map((edu) => (
                    <li key={edu.degree}>
                      <p className="text-sm font-medium text-[#443724]">{edu.degree}</p>
                      <p className="mt-0.5 text-xs text-[#665B49]">{edu.institution}</p>
                      <p className="mt-1 font-mono text-xs tabular-nums text-[#877C6A]">
                        {edu.period}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-serif text-2xl font-normal text-[#443724]">
                  Tools I think with
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-[#665B49]">
                  {DESIGNER_PROFILE.tools.map((tool) => (
                    <li key={tool} className="flex items-center gap-2.5">
                      <span aria-hidden="true" className="h-1 w-1 rounded-full shrink-0 bg-[#443724]" />
                      <span>{tool}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-serif text-2xl font-normal text-[#443724]">
                  Beyond the blueprints
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-[#665B49]">
                  {DESIGNER_PROFILE.craft.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span aria-hidden="true" className="h-1 w-1 rounded-full shrink-0 bg-[#443724]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Where theory met reality */}
            <div className="mt-8 border-t border-[#443724]/15 pt-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-2xl font-normal text-[#443724]">
                  Where theory met reality
                </h3>
                <span className="text-xs italic text-[#877C6A]">Most recent first</span>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-3">
                {DESIGNER_PROFILE.internships.map((item) => (
                  <div key={item.company} className="border-t border-[#443724]/12 pt-3">
                    <p className="text-sm font-medium text-[#443724]">{item.company}</p>
                    <p className="mt-0.5 text-xs text-[#665B49]">{item.role}</p>
                    <p className="mt-1 font-mono text-xs tabular-nums text-[#877C6A]">
                      {item.period}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journey Map Section */}
      <section id="journey" className="border-t border-[#443724]/20 bg-[#F9F7EC]">
        <div className="mx-auto max-w-[1360px] px-5 py-16 md:px-10 md:py-20">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.06em] text-[#665B49]">
                Page 04 · The Journey Map
              </p>
              <h2 className="mt-2 font-serif text-4xl font-normal tracking-[-0.025em] text-[#443724] sm:text-5xl">
                From code to <span className="italic">composition</span>
              </h2>
            </div>
            <p className="text-xs text-[#877C6A]">
              Select any milestone to inspect its role in the practice
            </p>
          </div>

          <div className="relative mt-10">
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-5 left-0 right-0 border-t border-dashed border-[#443724]/30"
            />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
              {JOURNEY_MILESTONES.map((milestone) => {
                const isSelected = milestone.id === selectedMilestone.id;
                return (
                  <button
                    key={milestone.id}
                    type="button"
                    onClick={() => setSelectedMilestoneId(milestone.id)}
                    aria-pressed={isSelected}
                    className={`cursor-pointer group relative flex flex-col items-start border p-4 text-left transition-colors ${
                      isSelected
                        ? 'border-[#443724] bg-[#FDFCF7]'
                        : 'border-[#443724]/15 bg-[#FDFCF7]/60 hover:border-[#443724]/50'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`mb-3 inline-block h-2.5 w-2.5 rounded-full transition-colors ${
                        isSelected
                          ? 'bg-[#443724]'
                          : 'bg-[#443724]/40 group-hover:bg-[#443724]'
                      }`}
                    />
                    <span className="font-serif text-xl font-medium tabular-nums text-[#443724]">
                      {milestone.period}
                    </span>
                    <span className="mt-1 text-sm font-medium text-[#443724]">
                      {milestone.title}
                    </span>
                    <span className="mt-1 text-xs text-[#665B49]">{milestone.organization}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Milestone Detail */}
          <div className="mt-6 flex flex-col justify-between gap-4 border-t border-b border-[#443724]/15 bg-[#FDFCF7]/60 px-6 py-5 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-medium text-[#665B49]">
                {selectedMilestone.discipline} · {selectedMilestone.period}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-normal text-[#443724]">
                {selectedMilestone.title} — {selectedMilestone.organization}
              </h3>
              <p className="mt-2 max-w-[70ch] text-sm leading-relaxed text-[#665B49]">
                {selectedMilestone.summary}
              </p>
            </div>
            <span className="font-mono text-xs tabular-nums text-[#877C6A] shrink-0">
              Milestone 0{JOURNEY_MILESTONES.findIndex((m) => m.id === selectedMilestone.id) + 1} / 0
              {JOURNEY_MILESTONES.length}
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
