import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { ScrapbookPhoto } from '../types';

interface PhotoLightboxProps {
  photos: ScrapbookPhoto[];
  activePhoto: ScrapbookPhoto | null;
  onClose: () => void;
  onChangePhoto: (photo: ScrapbookPhoto) => void;
}

export function PhotoLightbox({
  photos,
  activePhoto,
  onClose,
  onChangePhoto,
}: PhotoLightboxProps) {
  const visiblePhotos = photos.filter((p) => p.owner !== 'hidden');
  const currentIndex = activePhoto
    ? visiblePhotos.findIndex((p) => p.id === activePhoto.id)
    : -1;

  useEffect(() => {
    if (!activePhoto) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && visiblePhotos.length > 1) {
        onChangePhoto(visiblePhotos[(currentIndex + 1) % visiblePhotos.length]);
      }
      if (e.key === 'ArrowLeft' && visiblePhotos.length > 1) {
        onChangePhoto(
          visiblePhotos[(currentIndex - 1 + visiblePhotos.length) % visiblePhotos.length]
        );
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activePhoto, currentIndex, onChangePhoto, onClose, visiblePhotos]);

  return (
    <AnimatePresence>
      {activePhoto ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.label}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#140711]/92 backdrop-blur-sm p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[92dvh] flex flex-col rounded-xl bg-[#FFFDFB] p-3 sm:p-4 shadow-2xl border border-[#E8CBD3]"
          >
            <div className="flex items-center justify-between gap-3 pb-2.5 px-1">
              <div className="min-w-0">
                <p className="font-serif font-semibold text-lg text-[#471024] truncate">
                  {activePhoto.label}
                </p>
                <p className="text-xs text-[#7A4E5E] truncate">
                  {activePhoto.dateLabel} · {currentIndex + 1} of {visiblePhotos.length}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close photo viewer"
                className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-[#471024] hover:bg-[#FBECEF] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative flex-1 min-h-0 flex items-center justify-center bg-[#1F0B18] rounded-lg overflow-hidden">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className={`max-h-[60dvh] w-auto max-w-full object-contain ${activePhoto.enhanceClass}`}
              />
            </div>

            <div className="pt-3.5 px-1 flex flex-col gap-3">
              <p className="font-hand text-xl sm:text-2xl text-[#2E1A22] leading-snug text-center">
                {activePhoto.caption}
              </p>

              {visiblePhotos.length > 1 ? (
                <div className="flex items-center justify-between gap-3 pt-1 border-t border-[#F0DCE2]">
                  <button
                    type="button"
                    onClick={() =>
                      onChangePhoto(
                        visiblePhotos[
                          (currentIndex - 1 + visiblePhotos.length) % visiblePhotos.length
                        ]
                      )
                    }
                    className="min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium text-[#5E1730] hover:bg-[#FBECEF] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChangePhoto(visiblePhotos[(currentIndex + 1) % visiblePhotos.length])
                    }
                    className="min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium text-[#5E1730] hover:bg-[#FBECEF] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
