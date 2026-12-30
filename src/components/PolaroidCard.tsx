import React, { useState } from 'react';
import { ScrapbookPhoto } from '../types';
import { WashiTape } from './Decorations';

interface PolaroidCardProps {
  photo: ScrapbookPhoto;
  onSelect?: (photo: ScrapbookPhoto) => void;
  rotateClass?: string;
  tapeTone?: 'rose' | 'gold' | 'blush';
  showTape?: boolean;
  compact?: boolean;
  showDate?: boolean;
  className?: string;
}

export function PolaroidCard({
  photo,
  onSelect,
  rotateClass = '',
  tapeTone = 'rose',
  showTape = true,
  compact = false,
  showDate = true,
  className = '',
}: PolaroidCardProps) {
  const [failed, setFailed] = useState(false);

  if (photo.owner === 'hidden') return null;

  return (
    <figure
      className={`polaroid-frame relative rounded-[6px] transition-transform duration-200 ease-out ${
        compact ? 'p-2.5 pb-4' : 'p-3 sm:p-3.5 pb-5 sm:pb-6'
      } ${onSelect ? 'cursor-pointer hover:-translate-y-1 hover:rotate-0' : ''} ${rotateClass} ${className}`}
    >
      {showTape ? (
        <WashiTape
          tone={tapeTone}
          className="absolute -top-2.5 left-1/2 -translate-x-1/2 -rotate-2 z-10"
        />
      ) : null}

      <button
        type="button"
        onClick={() => onSelect?.(photo)}
        disabled={!onSelect}
        className="block w-full text-left focus-visible:outline-2 focus-visible:outline-[#B8863B] disabled:cursor-default"
        aria-label={onSelect ? `View larger photo: ${photo.label}` : photo.label}
      >
        <div className={`relative w-full overflow-hidden rounded-[3px] bg-[#F3E5E9] ${photo.aspectClass}`}>
          {!failed ? (
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setFailed(true)}
              className={`h-full w-full object-cover transition-transform duration-300 ${photo.objectPosition} ${photo.enhanceClass} ${
                photo.thumbScaleClass ?? ''
              }`}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center text-[#7A4E5E]">
              <span className="font-serif italic text-base">{photo.label}</span>
              <span className="mt-1 text-xs opacity-80">Photo unavailable</span>
            </div>
          )}
        </div>

        <figcaption className={compact ? 'mt-2.5 px-0.5' : 'mt-3.5 px-1'}>
          {showDate ? (
            <p className="text-[11px] sm:text-xs text-[#7A4E5E] mb-1">
              {photo.dateLabel}
            </p>
          ) : null}
          <p
            className={`font-hand text-[#3B1726] leading-[1.22] ${
              compact ? 'text-[18px]' : 'text-[20px] sm:text-[22px]'
            }`}
          >
            {photo.caption}
          </p>
        </figcaption>
      </button>
    </figure>
  );
}
