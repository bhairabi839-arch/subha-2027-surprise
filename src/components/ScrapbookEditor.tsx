import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, RotateCcw, Upload, Trash2, Check } from 'lucide-react';
import { PhotoOwner, ScrapbookContent } from '../types';

interface ScrapbookEditorProps {
  isOpen: boolean;
  initialTab?: 'photos' | 'text' | 'wishes' | 'promises' | 'voice';
  content: ScrapbookContent;
  onChange: (next: ScrapbookContent) => void;
  onReset: () => void;
  onClose: () => void;
}

export function ScrapbookEditor({
  isOpen,
  initialTab = 'photos',
  content,
  onChange,
  onReset,
  onClose,
}: ScrapbookEditorProps) {
  const [tab, setTab] = useState<'photos' | 'text' | 'wishes' | 'promises' | 'voice'>(
    initialTab
  );
  const [savedFlash, setSavedFlash] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTab(initialTab);
      setConfirmReset(false);
      setAudioError(null);
    }
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const commit = (next: ScrapbookContent) => {
    onChange(next);
    setSavedFlash(true);
    window.setTimeout(() => setSavedFlash(false), 1400);
  };

  const updatePhoto = (
    id: string,
    patch: Partial<{ owner: PhotoOwner; caption: string; label: string; dateLabel: string }>
  ) => {
    commit({
      ...content,
      photos: content.photos.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    });
  };

  const handleVoiceUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAudioError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('audio/')) {
      setAudioError('Please choose an audio file (MP3, M4A, WAV, or OGG).');
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setAudioError('Please pick a clip under 4 MB so it saves smoothly in the browser.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        commit({
          ...content,
          voiceNoteEnabled: true,
          voiceNoteDataUrl: reader.result,
          voiceNoteCaption: 'Tap play whenever you would like to listen.',
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const sortedByIndex = [...content.photos].sort((a, b) => a.index - b.index);

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Edit scrapbook and verify photos"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-[#140711]/70 backdrop-blur-xs"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl h-full bg-[#FDF7F2] border-l border-[#E8CBD3] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 px-5 py-4 bg-[#FFFDFB] border-b border-[#EFE0E5] shrink-0">
              <div className="min-w-0">
                <h2 className="font-serif text-2xl font-semibold text-[#471024] truncate">
                  Edit Scrapbook
                </h2>
                <p className="text-xs text-[#7A4E5E] flex items-center gap-1.5">
                  <span>Changes save locally on this device</span>
                  {savedFlash ? (
                    <span className="inline-flex items-center gap-1 text-[#5E1730] font-medium">
                      · <Check className="w-3 h-3" /> Saved
                    </span>
                  ) : null}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close editor"
                className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-[#5E1730] hover:bg-[#FBECEF] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tabs */}
            <div className="px-4 py-2.5 bg-[#FFFDFB] border-b border-[#EFE0E5] overflow-x-auto shrink-0">
              <div className="inline-flex items-center gap-1 rounded-xl bg-[#F5E4EA] p-1">
                {(
                  [
                    { id: 'photos', label: 'Photos (14)' },
                    { id: 'text', label: 'Letter & Story' },
                    { id: 'wishes', label: 'Wishes (27)' },
                    { id: 'promises', label: 'Promises (21)' },
                    { id: 'voice', label: 'Voice Note' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      tab === item.id
                        ? 'bg-[#5E1730] text-[#FDF7F2]'
                        : 'text-[#5E1730] hover:bg-[#FFFDFB]/60'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {tab === 'photos' ? (
                <>
                  <p className="text-sm leading-relaxed text-[#4F323D]">
                    Here are all 14 uploaded original photographs numbered in order with their
                    visible descriptions. Reassign any photo or edit its caption below — only
                    assigned photos appear on the scrapbook.
                  </p>

                  <div className="space-y-4">
                    {sortedByIndex.map((photo) => (
                      <div
                        key={photo.id}
                        className="rounded-xl bg-[#FFFDFB] border border-[#E8CBD3] p-4 flex flex-col sm:flex-row gap-4"
                      >
                        <div className="w-24 h-28 rounded-lg overflow-hidden bg-[#F3E5E9] shrink-0">
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            className={`w-full h-full object-cover ${photo.objectPosition}`}
                          />
                        </div>
                        <div className="flex-1 min-w-0 space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#5E1730] tabular-nums">
                              Photo #{photo.index} · {photo.filename}
                            </span>
                            <select
                              aria-label={`Assign Photo ${photo.index}`}
                              value={photo.owner}
                              onChange={(e) =>
                                updatePhoto(photo.id, {
                                  owner: e.target.value as PhotoOwner,
                                })
                              }
                              className="min-h-[36px] rounded-lg border border-[#D9B1BE] bg-[#FDF7F2] px-2.5 text-xs font-medium text-[#2E1A22]"
                            >
                              <option value="shared">Together (Shared)</option>
                              <option value="subham">Subham</option>
                              <option value="megha">Megha</option>
                              <option value="hidden">Hide Photo</option>
                            </select>
                          </div>

                          <p className="text-xs leading-relaxed text-[#6B4251]">
                            {photo.visibleDescription}
                          </p>

                          {photo.confirmNote ? (
                            <p className="text-xs leading-relaxed text-[#5E1730] bg-[#FBECEF] rounded-lg px-3 py-2 border border-[#E8CBD3]">
                              Check: {photo.confirmNote}
                            </p>
                          ) : null}

                          <textarea
                            rows={2}
                            aria-label={`Caption for Photo ${photo.index}`}
                            value={photo.caption}
                            onChange={(e) =>
                              updatePhoto(photo.id, { caption: e.target.value })
                            }
                            className="w-full rounded-lg border border-[#E2C7D0] bg-[#FDF7F2] px-3 py-2 text-xs sm:text-sm text-[#2E1A22] resize-y"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              ) : null}

              {tab === 'text' ? (
                <div className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#5E1730] mb-1.5">
                      Welcome Headline
                    </label>
                    <input
                      type="text"
                      value={content.heroTitle}
                      onChange={(e) =>
                        commit({ ...content, heroTitle: e.target.value })
                      }
                      className="w-full min-h-[42px] rounded-lg border border-[#E2C7D0] bg-[#FFFDFB] px-3 text-sm text-[#2E1A22]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#5E1730] mb-1.5">
                      Welcome Note
                    </label>
                    <textarea
                      rows={3}
                      value={content.heroIntro}
                      onChange={(e) =>
                        commit({ ...content, heroIntro: e.target.value })
                      }
                      className="w-full rounded-lg border border-[#E2C7D0] bg-[#FFFDFB] px-3 py-2 text-sm text-[#2E1A22]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#5E1730] mb-1.5">
                      24 Dec Confession — Hinglish (one paragraph per blank line)
                    </label>
                    <textarea
                      rows={6}
                      value={content.confessionHinglish.join('\n\n')}
                      onChange={(e) =>
                        commit({
                          ...content,
                          confessionHinglish: e.target.value
                            .split(/\n{2,}/)
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      className="w-full rounded-lg border border-[#E2C7D0] bg-[#FFFDFB] px-3 py-2 text-sm text-[#2E1A22]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#5E1730] mb-1.5">
                      24 Dec Confession — English (one paragraph per blank line)
                    </label>
                    <textarea
                      rows={6}
                      value={content.confessionEnglish.join('\n\n')}
                      onChange={(e) =>
                        commit({
                          ...content,
                          confessionEnglish: e.target.value
                            .split(/\n{2,}/)
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      className="w-full rounded-lg border border-[#E2C7D0] bg-[#FFFDFB] px-3 py-2 text-sm text-[#2E1A22]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#5E1730] mb-1.5">
                      December & Faith Reflection (separate paragraphs with a blank line)
                    </label>
                    <textarea
                      rows={6}
                      value={content.decemberParagraphs.join('\n\n')}
                      onChange={(e) =>
                        commit({
                          ...content,
                          decemberParagraphs: e.target.value
                            .split(/\n{2,}/)
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      className="w-full rounded-lg border border-[#E2C7D0] bg-[#FFFDFB] px-3 py-2 text-sm text-[#2E1A22]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#5E1730] mb-1.5">
                      Handwritten Letter (separate paragraphs with a blank line)
                    </label>
                    <textarea
                      rows={10}
                      value={content.letterParagraphs.join('\n\n')}
                      onChange={(e) =>
                        commit({
                          ...content,
                          letterParagraphs: e.target.value
                            .split(/\n{2,}/)
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      className="w-full rounded-lg border border-[#E2C7D0] bg-[#FFFDFB] px-3 py-2 text-sm text-[#2E1A22]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#5E1730] mb-1.5">
                      Gift 07 Hidden Final Message (separate paragraphs with a blank line)
                    </label>
                    <textarea
                      rows={6}
                      value={content.giftHiddenBody.join('\n\n')}
                      onChange={(e) =>
                        commit({
                          ...content,
                          giftHiddenBody: e.target.value
                            .split(/\n{2,}/)
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      className="w-full rounded-lg border border-[#E2C7D0] bg-[#FFFDFB] px-3 py-2 text-sm text-[#2E1A22]"
                    />
                  </div>
                </div>
              ) : null}

              {tab === 'wishes' ? (
                <div className="space-y-3">
                  {content.wishes.map((wish) => (
                    <div
                      key={wish.id}
                      className="rounded-xl bg-[#FFFDFB] border border-[#E8CBD3] p-3.5"
                    >
                      <label className="block text-xs font-medium text-[#7A4E5E] mb-1 tabular-nums">
                        Wish {String(wish.id).padStart(2, '0')} · {wish.theme} ({wish.language})
                      </label>
                      <textarea
                        rows={2}
                        value={wish.text}
                        onChange={(e) =>
                          commit({
                            ...content,
                            wishes: content.wishes.map((w) =>
                              w.id === wish.id ? { ...w, text: e.target.value } : w
                            ),
                          })
                        }
                        className="w-full rounded-lg border border-[#E2C7D0] bg-[#FDF7F2] px-3 py-1.5 text-sm text-[#2E1A22]"
                      />
                    </div>
                  ))}
                </div>
              ) : null}

              {tab === 'promises' ? (
                <div className="space-y-3">
                  {content.promises.map((promise) => (
                    <div
                      key={promise.id}
                      className="rounded-xl bg-[#FFFDFB] border border-[#E8CBD3] p-3.5"
                    >
                      <label className="block text-xs font-medium text-[#7A4E5E] mb-1 tabular-nums">
                        Promise {String(promise.id).padStart(2, '0')} · {promise.title} (
                        {promise.language})
                      </label>
                      <textarea
                        rows={2}
                        value={promise.text}
                        onChange={(e) =>
                          commit({
                            ...content,
                            promises: content.promises.map((p) =>
                              p.id === promise.id ? { ...p, text: e.target.value } : p
                            ),
                          })
                        }
                        className="w-full rounded-lg border border-[#E2C7D0] bg-[#FDF7F2] px-3 py-1.5 text-sm text-[#2E1A22]"
                      />
                    </div>
                  ))}
                </div>
              ) : null}

              {tab === 'voice' ? (
                <div className="space-y-5">
                  <p className="text-sm leading-relaxed text-[#4F323D]">
                    Gift Box 06 is an optional voice note. Audio is never autoplayed. Upload a
                    short clip saved on this device, or hide the placeholder if you prefer not
                    to use it.
                  </p>

                  <label className="flex items-center justify-between gap-3 rounded-xl bg-[#FFFDFB] border border-[#E8CBD3] p-4 cursor-pointer">
                    <span className="text-sm font-medium text-[#2E1A22]">
                      Show voice-note placeholder inside Gift 06
                    </span>
                    <input
                      type="checkbox"
                      checked={content.voiceNoteEnabled}
                      onChange={(e) =>
                        commit({ ...content, voiceNoteEnabled: e.target.checked })
                      }
                      className="h-5 w-5 accent-[#5E1730]"
                    />
                  </label>

                  <div>
                    <label className="block text-xs font-semibold text-[#5E1730] mb-1.5">
                      Voice Note Title
                    </label>
                    <input
                      type="text"
                      value={content.voiceNoteTitle}
                      onChange={(e) =>
                        commit({ ...content, voiceNoteTitle: e.target.value })
                      }
                      className="w-full min-h-[42px] rounded-lg border border-[#E2C7D0] bg-[#FFFDFB] px-3 text-sm text-[#2E1A22]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#5E1730] mb-1.5">
                      Caption
                    </label>
                    <textarea
                      rows={2}
                      value={content.voiceNoteCaption}
                      onChange={(e) =>
                        commit({ ...content, voiceNoteCaption: e.target.value })
                      }
                      className="w-full rounded-lg border border-[#E2C7D0] bg-[#FFFDFB] px-3 py-2 text-sm text-[#2E1A22]"
                    />
                  </div>

                  <div className="rounded-xl bg-[#FFFDFB] border border-[#E8CBD3] p-4 space-y-3">
                    <label className="min-h-[44px] px-4 py-2.5 rounded-lg bg-[#5E1730] text-[#FDF7F2] text-sm font-medium inline-flex items-center gap-2 hover:bg-[#471024] transition-colors cursor-pointer">
                      <Upload className="w-4 h-4" />
                      <span>Upload Audio File (under 4 MB)</span>
                      <input
                        type="file"
                        accept="audio/*"
                        onChange={handleVoiceUpload}
                        className="sr-only"
                      />
                    </label>

                    {audioError ? (
                      <p className="text-xs text-[#8E1B3A]">{audioError}</p>
                    ) : null}

                    {content.voiceNoteDataUrl ? (
                      <div className="space-y-2 pt-2">
                        <audio controls preload="metadata" src={content.voiceNoteDataUrl} className="w-full" />
                        <button
                          type="button"
                          onClick={() =>
                            commit({
                              ...content,
                              voiceNoteDataUrl: null,
                              voiceNoteCaption:
                                'Optional keepsake slot — no audio is attached yet. Nothing ever plays automatically.',
                            })
                          }
                          className="min-h-[36px] text-xs font-medium text-[#8E1B3A] inline-flex items-center gap-1 hover:underline cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove voice note</span>
                        </button>
                      </div>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between gap-3 px-5 py-3.5 bg-[#FFFDFB] border-t border-[#EFE0E5] pb-safe shrink-0">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="min-h-[40px] text-xs font-medium text-[#7A4E5E] hover:text-[#5E1730] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset defaults</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onReset();
                      setConfirmReset(false);
                    }}
                    className="min-h-[38px] px-3 rounded-lg bg-[#8E1B3A] text-white text-xs font-medium cursor-pointer"
                  >
                    Confirm reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="min-h-[38px] px-3 rounded-lg border border-[#E2C7D0] text-xs text-[#5E1730] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] px-6 py-2 rounded-full bg-[#5E1730] text-[#FDF7F2] text-sm font-semibold hover:bg-[#471024] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
