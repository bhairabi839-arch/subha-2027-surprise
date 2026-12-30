import React from 'react';
import { ScrapbookContent } from '../types';
import { FourPointStar, SectionDivider } from './Decorations';

interface DecemberFaithSectionProps {
  content: ScrapbookContent;
}

export function DecemberFaithSection({ content }: DecemberFaithSectionProps) {
  return (
    <section id="december" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 scroll-mt-16">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-2xl bg-[#FFFDFB] border border-[#E8CBD3] p-7 sm:p-12 text-center shadow-[0_10px_28px_-18px_rgba(94,23,48,0.16)]">
          <div className="flex justify-center mb-3 text-[#B8863B]" aria-hidden="true">
            <FourPointStar className="w-5 h-5" />
          </div>
          <p className="font-hand text-2xl text-[#B8863B] mb-1">A Quiet Reflection</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#471024] text-balance mb-6">
            {content.decemberTitle}
          </h2>

          <div className="space-y-5 text-left sm:text-center max-w-2xl mx-auto">
            {content.decemberParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-[15px] sm:text-base leading-[1.78] text-[#3B232C]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <SectionDivider label="a personal feeling, never a promise of tomorrow" />

          <p className="font-hand text-2xl text-[#5E1730]">
            — Megha, holding onto gratitude for the brighter days 🤍
          </p>
        </div>
      </div>
    </section>
  );
}
