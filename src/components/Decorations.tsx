import React from 'react';

export function FourPointStar({
  className = 'w-4 h-4',
  color = 'currentColor',
  style,
}: {
  className?: string;
  color?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={color}
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M12 1.5C12.7 7.6 16.4 11.3 22.5 12C16.4 12.7 12.7 16.4 12 22.5C11.3 16.4 7.6 12.7 1.5 12C7.6 11.3 11.3 7.6 12 1.5Z" />
    </svg>
  );
}

export function RibbonBow({
  className = 'w-14 h-9',
  color = '#E5C17B',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 80 50"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Left loop */}
      <path
        d="M39 24C30 10 12 7 9 18C6 28 24 31 39 25Z"
        fill={color}
        fillOpacity="0.92"
        stroke="rgba(46,26,34,0.18)"
        strokeWidth="1.2"
      />
      {/* Right loop */}
      <path
        d="M41 24C50 10 68 7 71 18C74 28 56 31 41 25Z"
        fill={color}
        fillOpacity="0.92"
        stroke="rgba(46,26,34,0.18)"
        strokeWidth="1.2"
      />
      {/* Left tail */}
      <path
        d="M37 26L21 44L29 41L32 47L40 28Z"
        fill={color}
        fillOpacity="0.86"
      />
      {/* Right tail */}
      <path
        d="M43 26L59 44L51 41L48 47L40 28Z"
        fill={color}
        fillOpacity="0.86"
      />
      {/* Center knot */}
      <rect
        x="35.5"
        y="20"
        width="9"
        height="9.5"
        rx="4"
        fill={color}
        stroke="rgba(46,26,34,0.22)"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function WashiTape({
  className = '',
  tone = 'rose',
}: {
  className?: string;
  tone?: 'rose' | 'gold' | 'blush';
}) {
  const fills = {
    rose: 'bg-[#E9B7C7]/70',
    gold: 'bg-[#E5C17B]/60',
    blush: 'bg-[#F3D1DC]/75',
  };
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none block h-5 w-16 rounded-[2px] shadow-xs backdrop-blur-[1px] ${fills[tone]} ${className}`}
    />
  );
}

export function SectionDivider({ label }: { label?: string }) {
  return (
    <div className="my-12 flex items-center justify-center gap-4 text-[#B8863B]" aria-hidden="true">
      <span className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent to-[#E5C17B]/80" />
      <FourPointStar className="w-3.5 h-3.5 shrink-0" />
      {label ? (
        <span className="font-hand text-lg text-[#7A4E5E] leading-none">{label}</span>
      ) : null}
      {label ? <FourPointStar className="w-3.5 h-3.5 shrink-0" /> : null}
      <span className="h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent to-[#E5C17B]/80" />
    </div>
  );
}

export function WaxSeal({
  className = 'w-16 h-16',
  monogram = 'M&S',
}: {
  className?: string;
  monogram?: string;
}) {
  return (
    <div
      className={`relative flex items-center justify-center rounded-full bg-gradient-to-br from-[#8D2448] via-[#5E1730] to-[#3B0F26] shadow-[0_6px_18px_rgba(27,11,23,0.55),inset_0_2px_4px_rgba(255,220,232,0.3)] border border-[#E5C17B]/55 ${className}`}
      aria-hidden="true"
    >
      <div className="flex h-[78%] w-[78%] items-center justify-center rounded-full border border-[#E5C17B]/45">
        <span className="font-serif italic font-semibold text-[#F8E2B4] text-sm tracking-wide">
          {monogram}
        </span>
      </div>
    </div>
  );
}
