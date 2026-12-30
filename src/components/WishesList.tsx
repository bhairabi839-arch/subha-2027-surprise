import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { WishItem } from '../types';

interface WishesListProps {
  wishes: WishItem[];
}

export function WishesList({ wishes }: WishesListProps) {
  const [filter, setFilter] = useState<'All' | 'Hinglish' | 'English'>('All');
  const [starred, setStarred] = useState<number[]>([]);

  const filtered =
    filter === 'All' ? wishes : wishes.filter((w) => w.language === filter);

  const toggleStar = (id: number) => {
    setStarred((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <p className="text-sm text-[#7A4E5E] tabular-nums">
          {filtered.length} of {wishes.length} wishes shown
          {starred.length > 0 ? ` · ${starred.length} saved` : ''}
        </p>

        <div
          role="tablist"
          aria-label="Filter wishes by language"
          className="inline-flex self-start sm:self-auto items-center gap-1 rounded-xl bg-[#F5E4EA] p-1 border border-[#E8CBD3]"
        >
          {(['All', 'Hinglish', 'English'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={filter === tab}
              onClick={() => setFilter(tab)}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                filter === tab
                  ? 'bg-[#5E1730] text-[#FDF7F2]'
                  : 'text-[#5E1730] hover:bg-[#FFFDFB]/60'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {filtered.map((wish) => {
          const isSaved = starred.includes(wish.id);
          return (
            <li
              key={wish.id}
              className="rounded-xl bg-[#FFFDFB] border border-[#E8CBD3] p-4 flex items-start gap-3.5"
            >
              <span className="font-serif text-xl font-semibold text-[#B8863B] tabular-nums w-7 shrink-0 leading-snug">
                {String(wish.id).padStart(2, '0')}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-[#7A4E5E] mb-1">
                  {wish.theme} · {wish.language}
                </p>
                <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-[#2E1A22]">
                  {wish.text}
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleStar(wish.id)}
                aria-label={isSaved ? `Remove wish ${wish.id} from favourites` : `Save wish ${wish.id}`}
                aria-pressed={isSaved}
                className="min-w-[36px] min-h-[36px] -mr-1 -mt-1 rounded-full flex items-center justify-center text-[#9E6B7D] hover:bg-[#FBECEF] transition-colors cursor-pointer shrink-0"
              >
                <Heart
                  className={`w-4 h-4 ${
                    isSaved ? 'fill-[#B53864] text-[#B53864]' : ''
                  }`}
                />
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
