import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  X,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Mic,
  Volume2,
  EyeOff,
} from 'lucide-react';
import { ScrapbookContent, ScrapbookPhoto } from '../types';
import { RibbonBow, FourPointStar, WaxSeal } from './Decorations';
import { HandwrittenLetter } from './HandwrittenLetter';
import { WishesList } from './WishesList';
import { PromisesList } from './PromisesList';
import { PhotoGallery } from './PhotoGallery';

interface GiftBoxesSectionProps {
  content: ScrapbookContent;
  onSelectPhoto: (photo: ScrapbookPhoto) => void;
  onOpenEditorVoice: () => void;
}

interface GiftMeta {
  id: number;
  number: string;
  title: string;
  subtitle: string;
  boxBg: string;
  lidBg: string;
  ribbon: string;
  textColor: string;
  animationKind:
    | 'lid-pop'
    | 'unfold'
    | 'flip'
    | 'bloom'
    | 'polaroid-fan'
    | 'ripple'
    | 'curtain';
}

const SEVEN_GIFTS: GiftMeta[] = [
  {
    id: 1,
    number: '01',
    title: 'New Year Wish',
    subtitle: 'For 1 January 2027',
    boxBg: 'bg-[#5E1730]',
    lidBg: 'bg-[#731D3B]',
    ribbon: '#E5C17B',
    textColor: 'text-[#FDF7F2]',
    animationKind: 'lid-pop',
  },
  {
    id: 2,
    number: '02',
    title: 'Megha’s Letter',
    subtitle: 'Handwritten-style note',
    boxBg: 'bg-[#8E2B4B]',
    lidBg: 'bg-[#A33659]',
    ribbon: '#F8DFAC',
    textColor: 'text-[#FDF7F2]',
    animationKind: 'unfold',
  },
  {
    id: 3,
    number: '03',
    title: '27 Wishes',
    subtitle: 'One for every hope',
    boxBg: 'bg-[#B9627B]',
    lidBg: 'bg-[#C9718A]',
    ribbon: '#FFFDFB',
    textColor: 'text-[#FFFDFB]',
    animationKind: 'flip',
  },
  {
    id: 4,
    number: '04',
    title: '21 Promises',
    subtitle: 'Honest & respectful',
    boxBg: 'bg-[#7A3B4E]',
    lidBg: 'bg-[#8D475C]',
    ribbon: '#F4C2D2',
    textColor: 'text-[#FDF7F2]',
    animationKind: 'bloom',
  },
  {
    id: 5,
    number: '05',
    title: 'Photo Memories',
    subtitle: 'All our real frames',
    boxBg: 'bg-[#A17134]',
    lidBg: 'bg-[#B6823F]',
    ribbon: '#FFFDFB',
    textColor: 'text-[#FFFDFB]',
    animationKind: 'polaroid-fan',
  },
  {
    id: 6,
    number: '06',
    title: 'Voice Note',
    subtitle: 'Optional keepsake',
    boxBg: 'bg-[#5D334A]',
    lidBg: 'bg-[#6F3E59]',
    ribbon: '#F4A5BE',
    textColor: 'text-[#FDF7F2]',
    animationKind: 'ripple',
  },
  {
    id: 7,
    number: '07',
    title: 'Hidden Message',
    subtitle: 'Save for last',
    boxBg: 'bg-[#2B0C1E]',
    lidBg: 'bg-[#3D122B]',
    ribbon: '#E5C17B',
    textColor: 'text-[#FDF7F2]',
    animationKind: 'curtain',
  },
];

function getModalVariants(kind: GiftMeta['animationKind'], reduced: boolean) {
  if (reduced) {
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1, transition: { duration: 0.15 } },
      exit: { opacity: 0, transition: { duration: 0.12 } },
    };
  }
  switch (kind) {
    case 'lid-pop':
      return {
        initial: { opacity: 0, scale: 0.78, y: 28 },
        animate: {
          opacity: 1,
          scale: 1,
          y: 0,
          transition: { type: 'spring' as const, stiffness: 290, damping: 22 },
        },
        exit: { opacity: 0, scale: 0.9, y: 16, transition: { duration: 0.18 } },
      };
    case 'unfold':
      return {
        initial: { opacity: 0, scaleY: 0.25, y: -12 },
        animate: {
          opacity: 1,
          scaleY: 1,
          y: 0,
          transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] as const },
        },
        exit: { opacity: 0, scaleY: 0.7, transition: { duration: 0.18 } },
      };
    case 'flip':
      return {
        initial: { opacity: 0, rotateY: -78, scale: 0.94 },
        animate: {
          opacity: 1,
          rotateY: 0,
          scale: 1,
          transition: { duration: 0.48, ease: [0.16, 1, 0.3, 1] as const },
        },
        exit: { opacity: 0, rotateY: 45, transition: { duration: 0.2 } },
      };
    case 'bloom':
      return {
        initial: { opacity: 0, scale: 0.86, y: 46 },
        animate: {
          opacity: 1,
          scale: 1,
          y: 0,
          transition: { type: 'spring' as const, stiffness: 220, damping: 24 },
        },
        exit: { opacity: 0, scale: 0.92, y: 24, transition: { duration: 0.18 } },
      };
    case 'polaroid-fan':
      return {
        initial: { opacity: 0, rotate: -5, x: -36, scale: 0.95 },
        animate: {
          opacity: 1,
          rotate: 0,
          x: 0,
          scale: 1,
          transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] as const },
        },
        exit: { opacity: 0, rotate: 3, x: 24, transition: { duration: 0.18 } },
      };
    case 'ripple':
      return {
        initial: { opacity: 0, scale: 0.9, filter: 'blur(5px)' },
        animate: {
          opacity: 1,
          scale: 1,
          filter: 'blur(0px)',
          transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const },
        },
        exit: { opacity: 0, scale: 0.94, transition: { duration: 0.18 } },
      };
    case 'curtain':
      return {
        initial: { opacity: 0, scale: 0.95 },
        animate: {
          opacity: 1,
          scale: 1,
          transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const },
        },
        exit: { opacity: 0, scale: 0.96, transition: { duration: 0.18 } },
      };
  }
}

export function GiftBoxesSection({
  content,
  onSelectPhoto,
  onOpenEditorVoice,
}: GiftBoxesSectionProps) {
  const [openedIds, setOpenedIds] = useState<number[]>([]);
  const [activeGiftId, setActiveGiftId] = useState<number | null>(null);
  const [openingId, setOpeningId] = useState<number | null>(null);
  const [replayNonce, setReplayNonce] = useState(0);
  const reduced = Boolean(useReducedMotion());

  const activeGift = SEVEN_GIFTS.find((g) => g.id === activeGiftId) ?? null;

  const openGift = useCallback(
    (gift: GiftMeta) => {
      if (openingId !== null) return;
      setOpenedIds((prev) => (prev.includes(gift.id) ? prev : [...prev, gift.id]));

      if (gift.id === 1 && !reduced) {
        confetti({
          particleCount: 40,
          spread: 60,
          origin: { y: 0.62 },
          colors: ['#E5C17B', '#F4A5BE', '#FDF7F2', '#5E1730'],
          disableForReducedMotion: true,
          scalar: 0.85,
        });
      }

      if (reduced) {
        setActiveGiftId(gift.id);
        return;
      }

      setOpeningId(gift.id);
      window.setTimeout(() => {
        setOpeningId(null);
        setActiveGiftId(gift.id);
        setReplayNonce((n) => n + 1);
      }, 280);
    },
    [openingId, reduced]
  );

  const navigateGift = useCallback((delta: number) => {
    setActiveGiftId((curr) => {
      if (curr === null) return null;
      const nextIndex = (curr - 1 + delta + SEVEN_GIFTS.length) % SEVEN_GIFTS.length;
      const nextId = SEVEN_GIFTS[nextIndex].id;
      setOpenedIds((prev) => (prev.includes(nextId) ? prev : [...prev, nextId]));
      setReplayNonce((n) => n + 1);
      return nextId;
    });
  }, []);

  useEffect(() => {
    if (activeGiftId === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveGiftId(null);
      if (e.key === 'ArrowRight') navigateGift(1);
      if (e.key === 'ArrowLeft') navigateGift(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeGiftId, navigateGift]);

  const handleWrapAll = () => {
    setOpenedIds([]);
    setActiveGiftId(null);
  };

  const renderGiftBody = (gift: GiftMeta) => {
    switch (gift.id) {
      case 1:
        return (
          <div className="py-4 sm:py-6 text-center max-w-xl mx-auto">
            <div className="flex justify-center text-[#B8863B] mb-3" aria-hidden="true">
              <FourPointStar className="w-6 h-6" />
            </div>
            <p className="font-hand text-2xl sm:text-3xl text-[#B8863B] mb-1">
              Gift 01 · 1 January 2027
            </p>
            <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#471024] mb-6 text-balance">
              {content.giftNewYearTitle}
            </h3>
            <div className="space-y-4">
              {content.giftNewYearBody.map((line, i) => (
                <p
                  key={i}
                  className="text-[15.5px] sm:text-base leading-relaxed text-[#2E1A22]"
                >
                  {line}
                </p>
              ))}
            </div>
          </div>
        );

      case 2:
        return <HandwrittenLetter content={content} inModal />;

      case 3:
        return <WishesList wishes={content.wishes} />;

      case 4:
        return <PromisesList promises={content.promises} />;

      case 5:
        return (
          <PhotoGallery
            photos={content.photos}
            onSelectPhoto={onSelectPhoto}
            compact
          />
        );

      case 6:
        if (!content.voiceNoteEnabled && !content.voiceNoteDataUrl) {
          return (
            <div className="py-10 text-center max-w-md mx-auto">
              <EyeOff className="w-8 h-8 text-[#9E6B7D] mx-auto mb-3" />
              <h3 className="font-serif text-2xl font-semibold text-[#471024] mb-2">
                Voice Note Hidden
              </h3>
              <p className="text-sm leading-relaxed text-[#5E3E4A] mb-5">
                Megha has hidden the optional voice-note slot for now. You can turn it back
                on or upload an audio recording anytime in Edit Scrapbook.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveGiftId(null);
                  onOpenEditorVoice();
                }}
                className="min-h-[44px] px-5 py-2.5 rounded-full border border-[#D9B1BE] text-sm font-medium text-[#5E1730] hover:bg-[#FBECEF] transition-colors cursor-pointer"
              >
                Manage in Edit Scrapbook
              </button>
            </div>
          );
        }

        return (
          <div className="py-6 sm:py-8 text-center max-w-lg mx-auto relative">
            {/* Subtle concentric soundwave rings */}
            <div className="relative mx-auto w-24 h-24 flex items-center justify-center mb-5">
              {!reduced ? (
                <>
                  <motion.span
                    initial={{ scale: 0.7, opacity: 0.65 }}
                    animate={{ scale: 1.55, opacity: 0 }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border border-[#D4A559]/60"
                  />
                  <motion.span
                    initial={{ scale: 0.7, opacity: 0.55 }}
                    animate={{ scale: 1.35, opacity: 0 }}
                    transition={{
                      duration: 1.8,
                      delay: 0.6,
                      repeat: Infinity,
                      ease: 'easeOut',
                    }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border border-[#B9627B]/50"
                  />
                </>
              ) : null}
              <div className="relative w-16 h-16 rounded-full bg-[#5E1730] text-[#FDF7F2] flex items-center justify-center shadow-md">
                {content.voiceNoteDataUrl ? (
                  <Volume2 className="w-7 h-7" />
                ) : (
                  <Mic className="w-7 h-7" />
                )}
              </div>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#471024] mb-2">
              {content.voiceNoteTitle}
            </h3>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#5E3E4A] mb-6">
              {content.voiceNoteCaption}
            </p>

            {content.voiceNoteDataUrl ? (
              <div className="rounded-xl bg-[#FFFDFB] border border-[#E8CBD3] p-4">
                <audio
                  controls
                  preload="metadata"
                  src={content.voiceNoteDataUrl}
                  className="w-full"
                >
                  Your browser does not support audio playback.
                </audio>
                <p className="mt-2 text-xs text-[#7A4E5E]">
                  Tap play whenever you are ready — audio never plays automatically.
                </p>
              </div>
            ) : (
              <div className="rounded-xl bg-[#FBECEF]/70 border border-dashed border-[#D4A5B5] p-5">
                <p className="text-sm text-[#471024] font-medium mb-1">
                  Editable placeholder — no voice note uploaded yet
                </p>
                <p className="text-xs leading-relaxed text-[#6B4251] mb-4">
                  For Megha: you can attach an MP3/M4A/WAV voice note (or hide this box’s
                  placeholder) inside Edit Scrapbook.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveGiftId(null);
                    onOpenEditorVoice();
                  }}
                  className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#5E1730] text-[#FDF7F2] text-sm font-medium hover:bg-[#471024] transition-colors cursor-pointer"
                >
                  Add Voice Note or Hide
                </button>
              </div>
            )}
          </div>
        );

      case 7:
        return (
          <div className="relative overflow-hidden rounded-xl bg-[#240919] text-[#FDF6F0] border border-[#E5C17B]/40 p-6 sm:p-10 text-center">
            {/* Parting velvet curtains */}
            {!reduced ? (
              <>
                <motion.div
                  key={`left-${replayNonce}`}
                  initial={{ x: '0%' }}
                  animate={{ x: '-102%' }}
                  transition={{ duration: 0.72, delay: 0.12, ease: [0.65, 0, 0.35, 1] }}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2 z-20 bg-gradient-to-r from-[#170610] to-[#3B0F26] border-r border-[#E5C17B]/45"
                />
                <motion.div
                  key={`right-${replayNonce}`}
                  initial={{ x: '0%' }}
                  animate={{ x: '102%' }}
                  transition={{ duration: 0.72, delay: 0.12, ease: [0.65, 0, 0.35, 1] }}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-1/2 z-20 bg-gradient-to-l from-[#170610] to-[#3B0F26] border-l border-[#E5C17B]/45"
                />
              </>
            ) : null}

            <div className="relative z-10 max-w-lg mx-auto">
              <div className="flex justify-center mb-4">
                <WaxSeal className="w-14 h-14" monogram="#S" />
              </div>
              <p className="font-hand text-2xl sm:text-3xl text-[#F4A5BE] mb-1">
                Gift 07 · Hidden Final Message
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FDF6F0] mb-6 text-balance">
                {content.giftHiddenTitle}
              </h3>
              <div className="space-y-4">
                {content.giftHiddenBody.map((line, i) => (
                  <p
                    key={i}
                    className="text-[15px] sm:text-base leading-relaxed text-[#F5E4EC]/92"
                  >
                    {line}
                  </p>
                ))}
              </div>
              <p className="mt-7 font-serif italic text-xl text-[#E5C17B]">#Subha</p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section
      id="gifts"
      className="blush-canvas py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-y border-[#E8CBD3] scroll-mt-16"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center mb-10">
          <p className="font-hand text-2xl text-[#B8863B] mb-1">Chapter Three</p>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#471024] tracking-tight text-balance mb-4">
            Seven Little Gift Boxes
          </h2>
          <p className="text-[15px] sm:text-base leading-relaxed text-[#4F323D]">
            Tap each wrapped box to open it with its own little surprise. You can open them
            in any order and replay them whenever you like.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-sm text-[#7A4E5E] tabular-nums">
            <span>{openedIds.length} of 7 opened</span>
            {openedIds.length > 0 ? (
              <>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={handleWrapAll}
                  className="min-h-[36px] inline-flex items-center gap-1.5 text-[#5E1730] font-medium hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Wrap all again</span>
                </button>
              </>
            ) : null}
          </div>
        </div>

        {/* Exactly 7 clickable gift boxes */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {SEVEN_GIFTS.map((gift) => {
            const isOpened = openedIds.includes(gift.id);
            const isOpening = openingId === gift.id;
            const isSeventh = gift.id === 7;

            return (
              <motion.button
                key={gift.id}
                type="button"
                onClick={() => openGift(gift)}
                whileHover={reduced ? undefined : { y: -4 }}
                whileTap={reduced ? undefined : { scale: 0.97 }}
                animate={
                  isOpening
                    ? {
                        scale: [1, 1.06, 0.97],
                        rotate: gift.id % 2 === 0 ? [0, -3, 3, 0] : [0, 3, -3, 0],
                      }
                    : { scale: 1, rotate: 0 }
                }
                transition={{ duration: 0.28 }}
                className={`group relative flex flex-col items-center text-center rounded-2xl p-4 sm:p-5 bg-[#FFFDFB] border border-[#E8CBD3] shadow-[0_8px_22px_-14px_rgba(94,23,48,0.22)] hover:border-[#D4A559] transition-colors cursor-pointer ${
                  isSeventh ? 'col-span-2 sm:col-span-1 lg:col-span-2' : ''
                }`}
                aria-label={`Gift ${gift.number}: ${gift.title}, ${
                  isOpened ? 'opened, tap to replay' : 'tap to open'
                }`}
              >
                {/* Illustrated wrapped gift box */}
                <div className="relative w-24 sm:w-28 pt-5 pb-1 mb-3.5">
                  {/* Ribbon bow on top */}
                  <motion.div
                    animate={
                      isOpening || isOpened
                        ? { y: -8, rotate: isOpening ? -10 : -4 }
                        : { y: 0, rotate: 0 }
                    }
                    transition={{ duration: 0.25 }}
                    className="absolute top-0 left-1/2 -translate-x-1/2 z-20"
                  >
                    <RibbonBow className="w-12 h-8" color={gift.ribbon} />
                  </motion.div>

                  {/* Lid */}
                  <motion.div
                    animate={
                      isOpening
                        ? { y: -14, rotate: gift.id % 2 === 0 ? -14 : 14 }
                        : isOpened
                        ? { y: -4, rotate: -3 }
                        : { y: 0, rotate: 0 }
                    }
                    transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                    className={`relative z-10 h-5 w-full rounded-[5px] ${gift.lidBg} shadow-xs overflow-hidden`}
                  >
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: gift.ribbon }}
                      className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-3 opacity-90"
                    />
                  </motion.div>

                  {/* Box base */}
                  <div
                    className={`relative mx-auto -mt-0.5 h-16 w-[90%] rounded-b-[7px] ${gift.boxBg} flex items-center justify-center overflow-hidden shadow-inner`}
                  >
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: gift.ribbon }}
                      className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-3 opacity-90"
                    />
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: gift.ribbon }}
                      className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-2.5 opacity-80"
                    />
                    <span className="relative z-10 w-8 h-8 rounded-full bg-[#FFFDFB] text-[#471024] font-serif font-bold text-sm flex items-center justify-center shadow-xs tabular-nums">
                      {gift.number}
                    </span>
                  </div>
                </div>

                <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#471024] leading-snug">
                  {gift.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#7A4E5E] mt-0.5">
                  {gift.subtitle}
                </p>
                <p className="mt-2.5 text-xs font-medium text-[#5E1730]">
                  {isOpened ? 'Opened · Tap to replay' : 'Tap to open'}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Gift Content Modal */}
      <AnimatePresence>
        {activeGift ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Gift ${activeGift.number}: ${activeGift.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveGiftId(null)}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#140711]/75 backdrop-blur-xs sm:p-6 perspective-1000"
          >
            <motion.div
              key={`${activeGift.id}-${replayNonce}`}
              variants={getModalVariants(activeGift.animationKind, reduced)}
              initial="initial"
              animate="animate"
              exit="exit"
              style={{
                transformOrigin:
                  activeGift.animationKind === 'unfold'
                    ? 'top center'
                    : activeGift.animationKind === 'bloom'
                    ? 'bottom center'
                    : 'center center',
              }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90dvh] flex flex-col rounded-t-3xl sm:rounded-2xl bg-[#FDF7F2] border border-[#E8CBD3] shadow-2xl overflow-hidden"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between gap-3 px-5 sm:px-6 py-3.5 bg-[#FFFDFB] border-b border-[#EFE0E5] shrink-0">
                <div className="min-w-0">
                  <p className="text-xs text-[#7A4E5E] tabular-nums">
                    Gift {activeGift.number} of 07 · {activeGift.subtitle}
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#471024] truncate">
                    {activeGift.title}
                  </h3>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => setReplayNonce((n) => n + 1)}
                    aria-label="Replay gift animation"
                    className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-[#5E1730] hover:bg-[#FBECEF] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveGiftId(null)}
                    aria-label="Close gift"
                    className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-[#5E1730] hover:bg-[#FBECEF] transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Scrollable Gift Body */}
              <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-6">
                {renderGiftBody(activeGift)}
              </div>

              {/* Bottom Prev/Next Navigation for effortless thumb use */}
              <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#FFFDFB] border-t border-[#EFE0E5] pb-safe shrink-0">
                <button
                  type="button"
                  onClick={() => navigateGift(-1)}
                  className="min-h-[44px] px-3.5 py-2 rounded-lg text-sm font-medium text-[#5E1730] hover:bg-[#FBECEF] inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
                <span className="text-xs text-[#7A4E5E] tabular-nums">
                  {activeGift.id} / 7
                </span>
                <button
                  type="button"
                  onClick={() => navigateGift(1)}
                  className="min-h-[44px] px-3.5 py-2 rounded-lg text-sm font-medium text-[#5E1730] hover:bg-[#FBECEF] inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Next Gift</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
