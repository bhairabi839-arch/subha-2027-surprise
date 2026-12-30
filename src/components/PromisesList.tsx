import React, { useState } from 'react';
import { PromiseItem } from '../types';

interface PromisesListProps {
  promises: PromiseItem[];
}

export function PromisesList({ promises }: PromisesListProps) {
  const [filter, setFilter] = useState<'All' | 'Hinglish' | 'English'>('All');

  const filtered =
    filter === 'All' ? promises : promises.filter((p) => p.language === filter);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <p className="text-sm text-[#7A4E5E] tabular-nums">
          {filtered.length} of {promises.length} honest promises · Zero pressure, full respect
        </p>

        <div
          role="tablist"
          aria-label="Filter promises by language"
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

      <ol className="space-y-3">
        {filtered.map((promise) => (
          <li
            key={promise.id}
            className="rounded-xl bg-[#FFFDFB] border border-[#E8CBD3] p-4 sm:p-5 flex items-start gap-4"
          >
            <span className="font-serif text-xl font-semibold text-[#5E1730] tabular-nums w-7 shrink-0 leading-snug">
              {String(promise.id).padStart(2, '0')}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                <h4 className="font-serif text-lg sm:text-xl font-semibold text-[#471024]">
                  {promise.title}
                </h4>
                <span className="text-xs text-[#7A4E5E]">{promise.language}</span>
              </div>
              <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-[#2E1A22]">
                {promise.text}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
