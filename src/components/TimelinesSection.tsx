import React, { useState } from 'react';
import { ScrapbookContent, ScrapbookPhoto } from '../types';
import { PolaroidCard } from './PolaroidCard';
import { FourPointStar, RibbonBow } from './Decorations';

interface TimelinesSectionProps {
  content: ScrapbookContent;
  onSelectPhoto: (photo: ScrapbookPhoto) => void;
}

type TimelineView = 'both' | 'subham' | 'megha';

interface ChapterBlockProps {
  date: string;
  title: string;
  reflection: string;
  photos: ScrapbookPhoto[];
  onSelectPhoto: (photo: ScrapbookPhoto) => void;
  tapeTone: 'rose' | 'gold' | 'blush';
}

function ChapterBlock({
  date,
  title,
  reflection,
  photos,
  onSelectPhoto,
  tapeTone,
}: ChapterBlockProps) {
  return (
    <div className="relative pl-6 sm:pl-7 pb-9 last:pb-0">
      {/* Subtle 1px timeline thread */}
      <span
        aria-hidden="true"
        className="absolute left-[7px] top-3 bottom-0 w-px bg-[#E3C1CB]"
      />
      {/* Delicate four-point star node */}
      <FourPointStar
        className="absolute left-0 top-1.5 w-4 h-4 text-[#B8863B]"
      />

      <p className="text-xs sm:text-[13px] text-[#7A4E5E] mb-1 tabular-nums">{date}</p>
      <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#471024] leading-snug mb-2">
        {title}
      </h4>
      <p className="text-[15px] leading-relaxed text-[#3B232C] mb-5">{reflection}</p>

      {photos.length > 0 ? (
        <div
          className={`grid gap-4 ${
            photos.length === 1 ? 'grid-cols-1 max-w-[280px]' : 'grid-cols-1 sm:grid-cols-2'
          }`}
        >
          {photos.map((photo, idx) => (
            <PolaroidCard
              key={photo.id}
              photo={photo}
              onSelect={onSelectPhoto}
              compact={photos.length > 1}
              showDate={false}
              tapeTone={tapeTone}
              rotateClass={idx % 2 === 0 ? '-rotate-[0.8deg]' : 'rotate-[0.8deg]'}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function TimelinesSection({ content, onSelectPhoto }: TimelinesSectionProps) {
  const [view, setView] = useState<TimelineView>('both');

  const subhamPhotos = content.photos.filter((p) => p.owner === 'subham');
  const meghaPhotos = content.photos.filter((p) => p.owner === 'megha');

  const subhamChildhood = subhamPhotos.filter(
    (p) => p.era === 'baby' || p.era === 'childhood'
  );
  const subhamGrowing = subhamPhotos.filter((p) => p.era === 'growing');
  const subhamPresent = subhamPhotos.filter((p) => p.era === 'present');

  const meghaBabyChildhood = meghaPhotos.filter(
    (p) => p.era === 'baby' || p.era === 'childhood'
  );
  const meghaGrowingPresent = meghaPhotos.filter(
    (p) => p.era === 'growing' || p.era === 'present'
  );

  return (
    <section id="timelines" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 scroll-mt-16">
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center mb-12">
          <p className="font-hand text-2xl text-[#B8863B] mb-1">Chapter One</p>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#471024] tracking-tight text-balance mb-4">
            Before Our Paths Met
          </h2>
          <p className="text-[15px] sm:text-base leading-relaxed text-[#4F323D]">
            Before November 2026, we were simply growing up in the same town of Balasore
            (Baleshwar), Odisha — carrying two separate stories with one quiet coincidence.
          </p>
        </div>

        {/* Shared Birthday Highlight Card */}
        <div className="mx-auto max-w-4xl rounded-2xl bg-[#FFFDFB] border border-[#E8CBD3] shadow-[0_10px_30px_-16px_rgba(94,23,48,0.16)] p-6 sm:p-9 mb-14">
          <div className="text-center mb-7">
            <p className="text-xs sm:text-sm text-[#7A4E5E] mb-1.5">
              Same birthday · Same hometown · Balasore (Baleshwar), Odisha
            </p>
            <h3 className="font-serif italic text-2xl sm:text-3xl font-semibold text-[#5E1730] text-balance">
              Exactly one year and eight minutes apart
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-6 md:gap-8 text-center">
            <div className="py-3 px-4 rounded-xl bg-[#FDF7F2] border border-[#EFE0E5]">
              <p className="font-hand text-2xl text-[#5E1730] mb-0.5">Subham Acharya</p>
              <p className="font-serif text-xl sm:text-2xl font-semibold text-[#2E1A22] tabular-nums">
                21 August 2008
              </p>
              <p className="text-sm text-[#7A4E5E] mt-0.5 tabular-nums">7:29 PM</p>
            </div>

            <div className="flex flex-col items-center justify-center text-[#B8863B]">
              <FourPointStar className="w-5 h-5 mb-1" />
              <p className="font-hand text-xl text-[#5E1730] whitespace-nowrap">
                1 year · 8 minutes
              </p>
              <p className="text-xs text-[#7A4E5E]">apart</p>
            </div>

            <div className="py-3 px-4 rounded-xl bg-[#FBECEF]/75 border border-[#EFE0E5]">
              <p className="font-hand text-2xl text-[#5E1730] mb-0.5">Megha</p>
              <p className="font-serif text-xl sm:text-2xl font-semibold text-[#2E1A22] tabular-nums">
                21 August 2009
              </p>
              <p className="text-sm text-[#7A4E5E] mt-0.5 tabular-nums">7:37 PM</p>
            </div>
          </div>

          <p className="mt-7 text-center text-[15px] leading-relaxed text-[#4F323D] max-w-2xl mx-auto">
            {content.birthdayNote}
          </p>
        </div>

        {/* Mobile/Desktop View Switcher */}
        <div className="flex justify-center mb-10">
          <div
            role="tablist"
            aria-label="Choose timeline view"
            className="inline-flex items-center gap-1 rounded-xl bg-[#F5E4EA] p-1 border border-[#E8CBD3]"
          >
            {(
              [
                { id: 'both', label: 'Both Stories' },
                { id: 'subham', label: 'Subham' },
                { id: 'megha', label: 'Megha' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={view === tab.id}
                onClick={() => setView(tab.id)}
                className={`min-h-[40px] px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  view === tab.id
                    ? 'bg-[#5E1730] text-[#FDF7F2] shadow-xs'
                    : 'text-[#5E1730] hover:bg-[#FFFDFB]/60'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Two Clearly Separate Timelines */}
        <div
          className={`grid gap-10 lg:gap-12 ${
            view === 'both' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 max-w-2xl mx-auto'
          }`}
        >
          {/* Subham's Timeline */}
          {view === 'both' || view === 'subham' ? (
            <div className="rounded-2xl bg-[#FFFDFB] border border-[#E8CBD3] p-6 sm:p-8">
              <div className="pb-6 mb-7 border-b border-[#EFE0E5]">
                <p className="font-hand text-2xl text-[#B8863B]">Timeline A</p>
                <h3 className="font-serif text-3xl font-semibold text-[#471024] mt-0.5">
                  Subham’s Story
                </h3>
                <p className="text-sm text-[#7A4E5E] mt-1 tabular-nums">
                  Born 21 August 2008 · 7:29 PM · Balasore, Odisha
                </p>
              </div>

              <ChapterBlock
                date="21 August 2008 · 7:29 PM"
                title="A quiet evening in Balasore"
                reflection="Where your story began — an August evening in Balasore, carrying a warmth and strength that would quietly shape the person I feel lucky to know today."
                photos={[]}
                onSelectPhoto={onSelectPhoto}
                tapeTone="gold"
              />

              <ChapterBlock
                date="Childhood"
                title="Little Subham & childhood days"
                reflection="I was not there for your childhood years, so I will never try to guess or invent them. Looking at this old photograph just makes me smile and wonder about all the ordinary, innocent days that belonged to that little boy."
                photos={subhamChildhood}
                onSelectPhoto={onSelectPhoto}
                tapeTone="gold"
              />

              <ChapterBlock
                date="Growing Up"
                title="Becoming your own person"
                reflection="Years of learning, quiet responsibilities, and growing taller — slowly building the calm, grounded personality that shows up so naturally when you speak."
                photos={subhamGrowing}
                onSelectPhoto={onSelectPhoto}
                tapeTone="rose"
              />

              <ChapterBlock
                date="Today · 2026–2027"
                title="Present-day Subham"
                reflection="The Subham I finally met — thoughtful, respectful, hardworking toward his studies, and genuinely easy to feel comfortable around. Tum jaise ho, waise hi bahut acche lagte ho."
                photos={subhamPresent}
                onSelectPhoto={onSelectPhoto}
                tapeTone="gold"
              />
            </div>
          ) : null}

          {/* Megha's Timeline */}
          {view === 'both' || view === 'megha' ? (
            <div className="rounded-2xl bg-[#FFFDFB] border border-[#E8CBD3] p-6 sm:p-8">
              <div className="pb-6 mb-7 border-b border-[#EFE0E5]">
                <p className="font-hand text-2xl text-[#B8863B]">Timeline B</p>
                <h3 className="font-serif text-3xl font-semibold text-[#471024] mt-0.5">
                  Megha’s Story
                </h3>
                <p className="text-sm text-[#7A4E5E] mt-1 tabular-nums">
                  Born 21 August 2009 · 7:37 PM · Balasore, Odisha
                </p>
              </div>

              <ChapterBlock
                date="21 August 2009 · 7:37 PM"
                title="One year and eight minutes later"
                reflection="The same date on the calendar, the same hometown sky — just one year and eight minutes after you arrived. Main toh tab yeh bhi nahi jaanti thi ki kisi din yeh tareekh aur bhi khaas lagegi."
                photos={[]}
                onSelectPhoto={onSelectPhoto}
                tapeTone="rose"
              />

              <ChapterBlock
                date="Baby & Childhood"
                title="Little Megha"
                reflection="Two favourite childhood keepsakes from my own album — wide curious eyes in a warm blanket, and a happy yellow-dress wave. Always someone who loved noticing the little things."
                photos={meghaBabyChildhood}
                onSelectPhoto={onSelectPhoto}
                tapeTone="blush"
              />

              <ChapterBlock
                date="Growing Up & Today"
                title="Present-day Megha"
                reflection="Still someone who saves dates, keeps track of small thoughtful details, cares deeply about family, and gets quietly excited when preparing a handmade surprise like this one for you."
                photos={meghaGrowingPresent}
                onSelectPhoto={onSelectPhoto}
                tapeTone="rose"
              />
            </div>
          ) : null}
        </div>

        {/* Visual Convergence into Shared Story */}
        <div className="mt-14 flex flex-col items-center text-center">
          <svg
            viewBox="0 0 320 76"
            className="w-64 sm:w-80 h-16 sm:h-20 text-[#B8863B]"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M28 4 C28 48, 152 30, 160 72"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <path
              d="M292 4 C292 48, 168 30, 160 72"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
          </svg>
          <RibbonBow className="w-16 h-10 -mt-3 mb-2" color="#D4A559" />
          <p className="font-hand text-2xl sm:text-3xl text-[#5E1730]">
            And then our two timelines met on Snapchat…
          </p>
        </div>
      </div>
    </section>
  );
}
