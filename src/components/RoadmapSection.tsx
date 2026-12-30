import React from 'react';
import { RotateCcw, Pencil } from 'lucide-react';
import { ScrapbookContent } from '../types';
import { FourPointStar, RibbonBow } from './Decorations';

interface RoadmapSectionProps {
  content: ScrapbookContent;
  onReplayEnvelope: () => void;
  onOpenEditor: () => void;
}

export function RoadmapSection({
  content,
  onReplayEnvelope,
  onOpenEditor,
}: RoadmapSectionProps) {
  return (
    <section
      id="roadmap"
      className="blush-canvas pt-16 sm:pt-24 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 border-t border-[#E8CBD3] scroll-mt-16"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center mb-12 sm:mb-14">
          <p className="font-hand text-2xl text-[#B8863B] mb-1">Looking Ahead</p>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#471024] tracking-tight text-balance mb-4">
            Our Gentle 2027 Roadmap
          </h2>
          <p className="text-[15px] sm:text-base leading-relaxed text-[#4F323D]">
            Not a list of strict rules — just six steady, caring reminders for how to make
            2027 peaceful, focused, and respectful for both of us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {content.roadmap.map((step) => (
            <div
              key={step.id}
              className="rounded-2xl bg-[#FFFDFB] border border-[#E8CBD3] p-6 flex flex-col"
            >
              <div className="flex items-baseline justify-between gap-2 mb-3">
                <span className="font-serif text-3xl font-semibold text-[#B8863B] tabular-nums leading-none">
                  {step.number}
                </span>
                <span className="text-xs text-[#7A4E5E]">{step.season}</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#471024] leading-snug mb-2">
                {step.title}
              </h3>
              <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-[#3B232C]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Closing Keepsake Sign-off */}
        <footer className="mt-16 sm:mt-20 pt-12 border-t border-[#E0C2CC] text-center flex flex-col items-center">
          <RibbonBow className="w-16 h-10 mb-3" color="#D4A559" />
          <p className="font-serif italic text-4xl sm:text-5xl font-semibold text-[#471024] mb-3">
            #Subha
          </p>
          <p className="font-hand text-2xl sm:text-3xl text-[#5E1730] max-w-md text-balance mb-2">
            Happy New Year 2027, Subham Acharya.
          </p>
          <p className="text-sm text-[#7A4E5E] mb-8">
            Imagined especially by Megha · 1 January 2027 · Balasore (Baleshwar), Odisha
          </p>

          <button
            type="button"
            onClick={onReplayEnvelope}
            className="min-h-[48px] px-7 py-3 rounded-full bg-[#5E1730] text-[#FDF7F2] font-semibold text-sm sm:text-[15px] inline-flex items-center gap-2 hover:bg-[#471024] transition-colors shadow-md cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Replay the Surprise</span>
          </button>

          <div className="mt-10 flex items-center gap-2 text-[#B8863B]" aria-hidden="true">
            <FourPointStar className="w-3 h-3" />
          </div>

          {/* Quiet honest privacy note & subtle editor trigger for Megha */}
          <div className="mt-5 max-w-lg text-xs leading-relaxed text-[#7A4E5E] space-y-2.5">
            <p>
              No login, comments, or analytics trackers are used on this page. Note that a
              published website’s visibility depends on your sharing settings — a link alone
              is never private merely because it is hard to guess.
            </p>
            <button
              type="button"
              onClick={onOpenEditor}
              className="min-h-[40px] px-3 py-1.5 inline-flex items-center gap-1.5 text-[#5E1730] font-medium hover:underline cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>For Megha: Edit Scrapbook & Check 14 Photos</span>
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
