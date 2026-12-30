import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrapbookContent, ScrapbookPhoto } from '../types';
import { PolaroidCard } from './PolaroidCard';
import { FourPointStar, WaxSeal } from './Decorations';

interface OurStorySectionProps {
  content: ScrapbookContent;
  onSelectPhoto: (photo: ScrapbookPhoto) => void;
  onOpenGifts: () => void;
}

export function OurStorySection({
  content,
  onSelectPhoto,
  onOpenGifts,
}: OurStorySectionProps) {
  const [confessionLang, setConfessionLang] = useState<'hinglish' | 'english'>('hinglish');

  const morningPhotos = content.photos.filter(
    (p) => p.owner === 'shared' && p.era === 'morning'
  );
  const eveningPhotos = content.photos.filter(
    (p) => p.owner === 'shared' && p.era === 'evening'
  );

  const confessionLines =
    confessionLang === 'hinglish'
      ? content.confessionHinglish
      : content.confessionEnglish;

  return (
    <section
      id="our-story"
      className="blush-canvas py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-y border-[#E8CBD3] scroll-mt-16"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mx-auto max-w-2xl text-center mb-14">
          <p className="font-hand text-2xl text-[#B8863B] mb-1">Chapter Two</p>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#471024] tracking-tight text-balance mb-4">
            How Our Story Began
          </h2>
          <p className="text-[15px] sm:text-base leading-relaxed text-[#4F323D]">
            Every real date from the moment one Snapchat request was accepted to welcoming
            2027 together.
          </p>
        </div>

        <div className="relative space-y-10 sm:space-y-12">
          {/* Vertical hairline timeline guide */}
          <span
            aria-hidden="true"
            className="hidden sm:block absolute left-[19px] top-4 bottom-8 w-px bg-[#D9B1BE]"
          />

          {/* 1. 29 November 2026 */}
          <article className="relative sm:pl-14">
            <FourPointStar className="hidden sm:block absolute left-2 top-6 w-6 h-6 text-[#B8863B] bg-[#FBECEF] p-0.5" />
            <div className="rounded-2xl bg-[#FFFDFB] border border-[#E8CBD3] p-6 sm:p-8">
              <p className="text-xs sm:text-sm text-[#7A4E5E] mb-1.5 tabular-nums">
                29 November 2026 · Snapchat
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#471024] mb-3">
                The Request Was Accepted
              </h3>
              <p className="text-[15px] sm:text-base leading-relaxed text-[#3B232C]">
                Ek chhota sa click on Snapchat — the request was accepted on 29 November
                2026. Neither of us could have guessed that a quiet Sunday evening tap would
                turn into our favourite part of December.
              </p>
            </div>
          </article>

          {/* 2. Conversations, numbers & calls */}
          <article className="relative sm:pl-14">
            <FourPointStar className="hidden sm:block absolute left-2 top-6 w-6 h-6 text-[#B8863B] bg-[#FBECEF] p-0.5" />
            <div className="rounded-2xl bg-[#FFFDFB] border border-[#E8CBD3] p-6 sm:p-8">
              <p className="text-xs sm:text-sm text-[#7A4E5E] mb-1.5">
                Early December 2026 · Getting to Know Each Other
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#471024] mb-3">
                From Chats to Numbers & Calls
              </h3>
              <p className="text-[15px] sm:text-base leading-relaxed text-[#3B232C]">
                Dheere-dheere baatein shuru huin — light messages, easy replies, exchanging
                numbers, and moving on to real calls. There was no awkward pretending; just
                two people slowly realising how comfortable it felt to talk.
              </p>
            </div>
          </article>

          {/* 3. 24 December 2026 — The Photograph Confession (Two distinct versions) */}
          <article className="relative sm:pl-14">
            <FourPointStar className="hidden sm:block absolute left-2 top-7 w-6 h-6 text-[#5E1730] bg-[#FBECEF] p-0.5" />
            <div className="rounded-2xl bg-[#FFFDF9] border border-[#D9B1BE] shadow-[0_12px_32px_-16px_rgba(94,23,48,0.2)] p-6 sm:p-9">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 mb-6 border-b border-[#EFE0E5]">
                <div>
                  <p className="text-xs sm:text-sm text-[#7A4E5E] mb-1 tabular-nums">
                    24 December 2026 · Spoke ~1 hour later
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#471024]">
                    The Photograph Confession
                  </h3>
                </div>

                {/* Toggle between distinct Hinglish & English versions */}
                <div
                  role="tablist"
                  aria-label="Confession language version"
                  className="inline-flex self-start sm:self-auto items-center gap-1 rounded-xl bg-[#F5E4EA] p-1 border border-[#E8CBD3]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={confessionLang === 'hinglish'}
                    onClick={() => setConfessionLang('hinglish')}
                    className={`min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      confessionLang === 'hinglish'
                        ? 'bg-[#5E1730] text-[#FDF7F2]'
                        : 'text-[#5E1730] hover:bg-[#FFFDFB]/60'
                    }`}
                  >
                    Hinglish
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={confessionLang === 'english'}
                    onClick={() => setConfessionLang('english')}
                    className={`min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      confessionLang === 'english'
                        ? 'bg-[#5E1730] text-[#FDF7F2]'
                        : 'text-[#5E1730] hover:bg-[#FFFDFB]/60'
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={confessionLang}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-4"
                >
                  {confessionLines.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-[15px] sm:text-base leading-relaxed text-[#2E1A22]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </motion.div>
              </AnimatePresence>

              <p className="mt-5 pt-4 border-t border-[#F2E3E8] text-xs text-[#7A4E5E]">
                Switch above to read both Megha’s Hinglish and English tellings of that day.
              </p>
            </div>
          </article>

          {/* 4. 29 December 2026 — Morning Meeting */}
          <article className="relative sm:pl-14">
            <FourPointStar className="hidden sm:block absolute left-2 top-6 w-6 h-6 text-[#B8863B] bg-[#FBECEF] p-0.5" />
            <div className="rounded-2xl bg-[#FFFDFB] border border-[#E8CBD3] p-6 sm:p-8">
              <p className="text-xs sm:text-sm text-[#7A4E5E] mb-1.5 tabular-nums">
                29 December 2026 · Morning · First Time In Person
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#471024] mb-3">
                The Morning Meeting
              </h3>
              <p className="text-[15px] sm:text-base leading-relaxed text-[#3B232C] mb-6">
                Exactly one month after 29 November — we finally met face to face for the
                first time in the morning. Soft winter light, thodi si shyness, and the quiet
                relief of seeing that you were just as warm and genuine in person.
              </p>

              {morningPhotos.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl">
                  {morningPhotos.map((photo, idx) => (
                    <PolaroidCard
                      key={photo.id}
                      photo={photo}
                      onSelect={onSelectPhoto}
                      tapeTone={idx === 0 ? 'gold' : 'rose'}
                      rotateClass={idx === 0 ? '-rotate-[1deg]' : 'rotate-[1deg]'}
                    />
                  ))}
                </div>
              ) : null}
            </div>
          </article>

          {/* 5. 29 December 2026 — Evening Meeting */}
          <article className="relative sm:pl-14">
            <FourPointStar className="hidden sm:block absolute left-2 top-6 w-6 h-6 text-[#B8863B] bg-[#FBECEF] p-0.5" />
            <div className="rounded-2xl bg-[#FFFDFB] border border-[#E8CBD3] p-6 sm:p-8">
              <p className="text-xs sm:text-sm text-[#7A4E5E] mb-1.5 tabular-nums">
                29 December 2026 · Evening · Meeting Again
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#471024] mb-3">
                The Evening Meeting
              </h3>
              <p className="text-[15px] sm:text-base leading-relaxed text-[#3B232C] mb-6">
                And because once in a day wasn’t quite enough — we met again the very same
                evening. White bunny earmuffs, crisp December air, and two nighttime selfies
                I keep looking back at with the biggest smile.
              </p>

              {eveningPhotos.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {eveningPhotos.map((photo, idx) => (
                    <PolaroidCard
                      key={photo.id}
                      photo={photo}
                      onSelect={onSelectPhoto}
                      tapeTone={idx === 0 ? 'blush' : 'gold'}
                      rotateClass={idx === 0 ? 'rotate-[0.9deg]' : '-rotate-[0.9deg]'}
                    />
                  ))}
                </div>
              ) : null}
            </div>
          </article>

          {/* 6. 1 January 2027 — This Surprise */}
          <article className="relative sm:pl-14">
            <FourPointStar className="hidden sm:block absolute left-2 top-6 w-6 h-6 text-[#5E1730] bg-[#FBECEF] p-0.5" />
            <div className="rounded-2xl bg-[#3B0F26] text-[#FDF6F0] border border-[#E5C17B]/40 p-6 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <p className="text-xs sm:text-sm text-[#E5C17B] mb-1.5 tabular-nums">
                  1 January 2027 · Today · #Subha
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold mb-2">
                  This New Year Surprise
                </h3>
                <p className="text-[15px] leading-relaxed text-[#F5E4EC]/90 max-w-lg">
                  Every page ahead holds seven little gift boxes, 27 wishes, 21 promises, and
                  a letter written especially for you to open at the start of 2027.
                </p>
                <button
                  type="button"
                  onClick={onOpenGifts}
                  className="mt-5 min-h-[44px] px-6 py-2.5 rounded-full bg-[#FDF7F2] text-[#3B0F26] font-semibold text-sm hover:bg-[#F7BED0] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Jump to Your 7 Gifts
                </button>
              </div>
              <WaxSeal className="w-16 h-16 shrink-0 hidden sm:flex" monogram="2027" />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
