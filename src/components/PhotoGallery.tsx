import React, { useState } from 'react';
import { ScrapbookPhoto } from '../types';
import { PolaroidCard } from './PolaroidCard';

interface PhotoGalleryProps {
  photos: ScrapbookPhoto[];
  onSelectPhoto: (photo: ScrapbookPhoto) => void;
  compact?: boolean;
}

type GalleryFilter = 'all' | 'shared' | 'subham' | 'megha';

export function PhotoGallery({
  photos,
  onSelectPhoto,
  compact = false,
}: PhotoGalleryProps) {
  const [filter, setFilter] = useState<GalleryFilter>('all');

  const visible = photos.filter((p) => p.owner !== 'hidden');
  const counts = {
    all: visible.length,
    shared: visible.filter((p) => p.owner === 'shared').length,
    subham: visible.filter((p) => p.owner === 'subham').length,
    megha: visible.filter((p) => p.owner === 'megha').length,
  };

  const filtered =
    filter === 'all' ? visible : visible.filter((p) => p.owner === filter);

  const rotations = [
    '-rotate-[0.9deg]',
    'rotate-[0.8deg]',
    '-rotate-[0.5deg]',
    'rotate-[1deg]',
    'rotate-[0.4deg]',
    '-rotate-[0.7deg]',
  ];
  const tapes: Array<'rose' | 'gold' | 'blush'> = ['gold', 'rose', 'blush'];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-1.5 mb-8">
        <div
          role="tablist"
          aria-label="Filter photos"
          className="inline-flex flex-wrap items-center justify-center gap-1 rounded-xl bg-[#F5E4EA] p-1 border border-[#E8CBD3]"
        >
          {(
            [
              { id: 'all', label: `All (${counts.all})` },
              { id: 'shared', label: `Together (${counts.shared})` },
              { id: 'subham', label: `Subham (${counts.subham})` },
              { id: 'megha', label: `Megha (${counts.megha})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => setFilter(tab.id)}
              className={`min-h-[40px] px-3.5 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                filter === tab.id
                  ? 'bg-[#5E1730] text-[#FDF7F2]'
                  : 'text-[#5E1730] hover:bg-[#FFFDFB]/60'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-sm text-[#7A4E5E] py-8">
          No photos are currently assigned to this group.
        </p>
      ) : (
        <div
          className={
            compact
              ? 'grid grid-cols-1 sm:grid-cols-2 gap-6 items-start'
              : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 items-start'
          }
        >
          {filtered.map((photo, idx) => (
            <PolaroidCard
              key={photo.id}
              photo={photo}
              onSelect={onSelectPhoto}
              rotateClass={rotations[idx % rotations.length]}
              tapeTone={tapes[idx % tapes.length]}
              compact={compact}
            />
          ))}
        </div>
      )}
    </div>
  );
}
