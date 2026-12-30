import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, ArrowRight } from 'lucide-react';
import { FourPointStar, RibbonBow, WaxSeal } from './Decorations';

interface OpeningEnvelopeProps {
  openingNote: string;
  revealHeadline: string;
  revealSubline: string;
  onEnterScrapbook: () => void;
}

const STAR_POSITIONS = [
  { top: '8%', left: '12%', size: 'w-3 h-3', delay: '0s' },
  { top: '14%', left: '84%', size: 'w-4 h-4', delay: '0.8s' },
  { top: '24%', left: '22%', size: 'w-2 h-2', delay: '1.6s' },
  { top: '20%', left: '70%', size: 'w-2.5 h-2.5', delay: '2.1s' },
  { top: '38%', left: '8%', size: 'w-2.5 h-2.5', delay: '1.2s' },
  { top: '42%', left: '91%', size: 'w-3 h-3', delay: '0.4s' },
  { top: '64%', left: '14%', size: 'w-3.5 h-3.5', delay: '1.9s' },
  { top: '72%', left: '82%', size: 'w-2.5 h-2.5', delay: '0.6s' },
  { top: '84%', left: '28%', size: 'w-2 h-2', delay: '2.4s' },
  { top: '86%', left: '68%', size: 'w-3.5 h-3.5', delay: '1.3s' },
  { top: '10%', left: '50%', size: 'w-2 h-2', delay: '2.8s' },
  { top: '54%', left: '88%', size: 'w-2 h-2', delay: '2.0s' },
];

const HEART_POSITIONS = [
  { top: '18%', left: '16%', size: 12, delay: '0.5s' },
  { top: '28%', left: '82%', size: 14, delay: '1.8s' },
  { top: '74%', left: '20%', size: 13, delay: '1.1s' },
  { top: '78%', left: '76%', size: 12, delay: '2.3s' },
];

export function OpeningEnvelope({
  openingNote,
  revealHeadline,
  revealSubline,
  onEnterScrapbook,
}: OpeningEnvelopeProps) {
  const [stage, setStage] = useState<'sealed' | 'opening' | 'revealed'>('sealed');
  const shouldReduceMotion = useReducedMotion();

  const fireCelebration = useCallback(() => {
    if (shouldReduceMotion) return;
    const colors = ['#E5C17B', '#F4A5BE', '#FDF7F2', '#B53864', '#F8DFAC'];

    confetti({
      particleCount: 55,
      spread: 68,
      origin: { y: 0.58 },
      colors,
      disableForReducedMotion: true,
      scalar: 0.9,
    });

    window.setTimeout(() => {
      confetti({
        particleCount: 35,
        angle: 60,
        spread: 52,
        origin: { x: 0.1, y: 0.65 },
        colors,
        disableForReducedMotion: true,
        scalar: 0.85,
      });
      confetti({
        particleCount: 35,
        angle: 120,
        spread: 52,
        origin: { x: 0.9, y: 0.65 },
        colors,
        disableForReducedMotion: true,
        scalar: 0.85,
      });
    }, 260);
  }, [shouldReduceMotion]);

  const handleOpen = () => {
    if (stage !== 'sealed') return;
    if (shouldReduceMotion) {
      setStage('revealed');
      return;
    }
    setStage('opening');
    window.setTimeout(() => {
      fireCelebration();
    }, 520);
    window.setTimeout(() => {
      setStage('revealed');
    }, 950);
  };

  return (
    <div className="invitation-backdrop relative min-h-[100dvh] w-full overflow-hidden flex flex-col items-center justify-center px-5 py-10 text-[#FDF6F0]">
      {/* Subtle golden double-frame border evoking a secret invitation */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 sm:inset-6 rounded-2xl border border-[#E5C17B]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-8 rounded-xl border border-[#F4A5BE]/10"
      />

      {/* Twinkling stars */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {STAR_POSITIONS.map((star, idx) => (
          <FourPointStar
            key={idx}
            color={idx % 3 === 0 ? '#F4A5BE' : '#E5C17B'}
            className={`absolute ${star.size} ${shouldReduceMotion ? 'opacity-65' : 'animate-twinkle'}`}
            style={{ top: star.top, left: star.left, animationDelay: star.delay }}
          />
        ))}
        {HEART_POSITIONS.map((heart, idx) => (
          <Heart
            key={idx}
            size={heart.size}
            className={`absolute text-[#F4A5BE]/45 fill-[#F4A5BE]/30 ${
              shouldReduceMotion ? '' : 'animate-gentle-float'
            }`}
            style={{ top: heart.top, left: heart.left, animationDelay: heart.delay }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {stage !== 'revealed' ? (
          <motion.div
            key="envelope-stage"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md flex flex-col items-center text-center"
          >
            {/* Quiet metadata line */}
            <p className="text-xs sm:text-sm tracking-wide text-[#E5C17B]/90 mb-5 flex items-center gap-2">
              <span>1 January 2027</span>
              <span aria-hidden="true">·</span>
              <span>Balasore, Odisha</span>
              <span aria-hidden="true">·</span>
              <span>#Subha</span>
            </p>

            {/* Sealed Envelope */}
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-[16/11] perspective-1000 mb-8">
              {/* Soft rose glow behind envelope */}
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-full bg-[#F4A5BE]/15 blur-2xl"
              />

              {/* Top ribbon bow */}
              <motion.div
                animate={
                  stage === 'opening'
                    ? { opacity: 0, y: -16, scale: 0.85 }
                    : { opacity: 1, y: 0, scale: 1 }
                }
                transition={{ duration: 0.35 }}
                className="absolute -top-5 left-1/2 -translate-x-1/2 z-30 pointer-events-none"
              >
                <RibbonBow className="w-16 h-10" color="#E5C17B" />
              </motion.div>

              {/* Inner card peeking upward on open */}
              <motion.div
                initial={{ y: 0 }}
                animate={stage === 'opening' ? { y: -74 } : { y: 0 }}
                transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-x-4 top-3 bottom-3 z-10 rounded-lg bg-[#FDF7F2] border border-[#E5C17B]/60 shadow-lg flex flex-col items-center justify-center px-5 text-[#471024]"
              >
                <FourPointStar className="w-4 h-4 text-[#B8863B] mb-1.5" />
                <p className="font-serif italic text-xl sm:text-2xl font-semibold leading-tight">
                  Happy New Year 2027
                </p>
                <p className="font-hand text-lg text-[#7A4E5E] mt-1">For Subham</p>
              </motion.div>

              {/* Envelope back body */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#4D1430] via-[#3A0E24] to-[#270818] border border-[#E5C17B]/45 shadow-[0_24px_54px_rgba(0,0,0,0.6)] overflow-hidden">
                {/* Satin vertical & horizontal ribbon lines */}
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] bg-[#E5C17B]/25"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] bg-[#E5C17B]/25"
                />

                {/* Envelope bottom/side pocket folds */}
                <svg
                  viewBox="0 0 380 260"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full z-20 pointer-events-none"
                  aria-hidden="true"
                >
                  <polygon points="0,0 190,145 0,260" fill="#431029" />
                  <polygon points="380,0 190,145 380,260" fill="#3E0F26" />
                  <polygon
                    points="0,260 190,126 380,260"
                    fill="#521633"
                    stroke="rgba(229,193,123,0.38)"
                    strokeWidth="1.2"
                  />
                </svg>

                {/* Front addressing */}
                <div className="absolute inset-x-0 bottom-4 sm:bottom-5 z-20 flex flex-col items-center pointer-events-none px-4">
                  <span className="font-hand text-base sm:text-lg text-[#F4A5BE]">
                    For
                  </span>
                  <span className="font-serif text-xl sm:text-2xl font-semibold tracking-wide text-[#FDF6F0] leading-tight">
                    Subham Acharya
                  </span>
                </div>
              </div>

              {/* Envelope top flap (3D rotate on open) */}
              <motion.div
                initial={{ rotateX: 0 }}
                animate={stage === 'opening' ? { rotateX: -172 } : { rotateX: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'top center' }}
                className="absolute inset-x-0 top-0 h-[58%] z-30 preserve-3d pointer-events-none"
              >
                <svg
                  viewBox="0 0 380 150"
                  preserveAspectRatio="none"
                  className="w-full h-full drop-shadow-[0_6px_12px_rgba(0,0,0,0.4)]"
                  aria-hidden="true"
                >
                  <polygon
                    points="0,0 380,0 190,146"
                    fill="#5E193A"
                    stroke="rgba(229,193,123,0.5)"
                    strokeWidth="1.4"
                  />
                </svg>
              </motion.div>

              {/* Center wax seal button */}
              <motion.button
                type="button"
                onClick={handleOpen}
                aria-label="Break the wax seal and open the envelope"
                animate={
                  stage === 'opening'
                    ? { scale: 1.25, opacity: 0 }
                    : { scale: 1, opacity: 1 }
                }
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.94 }}
                transition={{ duration: 0.28 }}
                className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 z-40 rounded-full cursor-pointer min-w-[60px] min-h-[60px] flex items-center justify-center"
              >
                <WaxSeal className="w-15 h-15 sm:w-16 sm:h-16" monogram="M&S" />
              </motion.button>
            </div>

            <p className="text-sm sm:text-[15px] leading-relaxed text-[#F5E4EC]/85 max-w-xs sm:max-w-sm mb-7 text-balance">
              {openingNote}
            </p>

            {/* Required exact button text */}
            <motion.button
              type="button"
              onClick={handleOpen}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={stage !== 'sealed'}
              className="w-full sm:w-auto min-h-[52px] px-7 py-3.5 rounded-full bg-gradient-to-r from-[#F4A5BE] via-[#F7BED0] to-[#E5C17B] text-[#2B0A1B] font-semibold text-sm sm:text-[15px] leading-snug shadow-[0_12px_30px_rgba(244,165,190,0.28)] hover:shadow-[0_14px_34px_rgba(229,193,123,0.38)] transition-shadow cursor-pointer disabled:opacity-75"
            >
              Open the surprise Megha imagined especially for you.
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="reveal-stage"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-xl text-center flex flex-col items-center px-2"
          >
            <div className="flex items-center gap-3 text-[#E5C17B] mb-5" aria-hidden="true">
              <FourPointStar className="w-4 h-4" />
              <RibbonBow className="w-16 h-10" color="#F4A5BE" />
              <FourPointStar className="w-4 h-4" />
            </div>

            <p className="font-hand text-2xl sm:text-3xl text-[#F4A5BE] mb-2">
              1 January 2027 · #Subha
            </p>

            <h1 className="font-serif text-4xl sm:text-6xl font-semibold tracking-tight text-[#FDF6F0] leading-[1.1] text-balance mb-5">
              {revealHeadline}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#F5E4EC]/90 max-w-md text-balance mb-9">
              {revealSubline}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
              <motion.button
                type="button"
                onClick={onEnterScrapbook}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto min-h-[50px] px-8 py-3 rounded-full bg-[#FDF7F2] text-[#3B0F26] font-semibold text-[15px] inline-flex items-center justify-center gap-2.5 shadow-[0_12px_30px_rgba(0,0,0,0.35)] hover:bg-[#FFFDFB] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Open Our Scrapbook</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <button
                type="button"
                onClick={() => fireCelebration()}
                className="min-h-[44px] px-5 py-2 text-sm text-[#E5C17B] hover:text-[#FDF6F0] transition-colors cursor-pointer whitespace-nowrap"
              >
                More confetti
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
