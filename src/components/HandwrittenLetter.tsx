import React, { useState } from 'react';
import { ScrapbookContent } from '../types';
import { WaxSeal, WashiTape } from './Decorations';

interface HandwrittenLetterProps {
  content: ScrapbookContent;
  inModal?: boolean;
}

export function HandwrittenLetter({ content, inModal = false }: HandwrittenLetterProps) {
  const [easyRead, setEasyRead] = useState(false);

  return (
    <div
      className={`letter-paper relative rounded-xl border border-[#E5C17B]/55 ${
        inModal
          ? 'p-5 sm:p-8'
          : 'p-6 sm:p-11 md:p-14 shadow-[0_14px_38px_-18px_rgba(94,23,48,0.22)]'
      }`}
    >
      {!inModal ? (
        <>
          <WashiTape
            tone="gold"
            className="absolute -top-2.5 left-8 -rotate-6"
          />
          <WashiTape
            tone="rose"
            className="absolute -top-2.5 right-8 rotate-6"
          />
        </>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-[#E8D2B0]/70">
        <p className="text-xs sm:text-sm text-[#7A4E5E] tabular-nums">
          {content.letterDate}
        </p>
        <button
          type="button"
          onClick={() => setEasyRead((v) => !v)}
          className="min-h-[36px] px-3 py-1 rounded-lg border border-[#E2C7D0] bg-[#FFFDFB] text-xs font-medium text-[#5E1730] hover:bg-[#FBECEF] transition-colors cursor-pointer whitespace-nowrap"
        >
          {easyRead ? 'Handwritten view' : 'Easy-read font'}
        </button>
      </div>

      <p
        className={`mb-5 text-[#471024] ${
          easyRead
            ? 'font-serif text-2xl font-semibold'
            : 'font-hand text-3xl sm:text-4xl font-semibold'
        }`}
      >
        {content.letterSalutation}
      </p>

      <div className={easyRead ? 'space-y-4' : 'space-y-5'}>
        {content.letterParagraphs.map((paragraph, idx) => (
          <p
            key={idx}
            className={
              easyRead
                ? 'font-sans text-[15px] sm:text-base leading-[1.78] text-[#2E1A22]'
                : 'font-hand text-[23px] sm:text-[26px] leading-[1.42] text-[#2E1A22]'
            }
          >
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mt-9 pt-6 border-t border-[#E8D2B0]/70 flex items-end justify-between gap-4">
        <div>
          <p
            className={
              easyRead
                ? 'text-sm text-[#7A4E5E]'
                : 'font-hand text-2xl text-[#7A4E5E]'
            }
          >
            {content.letterSignOff}
          </p>
          <p className="font-hand text-4xl sm:text-5xl font-bold text-[#5E1730] mt-1">
            {content.letterSignature}
          </p>
          {content.letterPostscript ? (
            <p className="mt-3 text-xs sm:text-sm text-[#6B4251] italic max-w-md">
              {content.letterPostscript}
            </p>
          ) : null}
        </div>
        <WaxSeal className="w-14 h-14 sm:w-16 sm:h-16 shrink-0" monogram="M" />
      </div>
    </div>
  );
}
