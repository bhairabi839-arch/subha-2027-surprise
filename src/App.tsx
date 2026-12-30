import React, { useState, useEffect } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowDown, RotateCcw, Pencil } from 'lucide-react';
import { DEFAULT_CONTENT } from './data/defaultContent';
import { ScrapbookContent, ScrapbookPhoto } from './types';
import { OpeningEnvelope } from './components/OpeningEnvelope';
import { PolaroidCard } from './components/PolaroidCard';
import { TimelinesSection } from './components/TimelinesSection';
import { OurStorySection } from './components/OurStorySection';
import { DecemberFaithSection } from './components/DecemberFaithSection';
import { GiftBoxesSection } from './components/GiftBoxesSection';
import { PhotoGallery } from './components/PhotoGallery';
import { HandwrittenLetter } from './components/HandwrittenLetter';
import { RoadmapSection } from './components/RoadmapSection';
import { PhotoLightbox } from './components/PhotoLightbox';
import { ScrapbookEditor } from './components/ScrapbookEditor';
import { FourPointStar, SectionDivider } from './components/Decorations';

const STORAGE_KEY = 'subha_scrapbook_2027_v1';

function loadSavedContent(): ScrapbookContent {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONTENT;
    const parsed = JSON.parse(raw) as Partial<ScrapbookContent>;
    return {
      ...DEFAULT_CONTENT,
      ...parsed,
      photos:
        Array.isArray(parsed.photos) && parsed.photos.length === DEFAULT_CONTENT.photos.length
          ? parsed.photos
          : DEFAULT_CONTENT.photos,
      wishes:
        Array.isArray(parsed.wishes) && parsed.wishes.length === DEFAULT_CONTENT.wishes.length
          ? parsed.wishes
          : DEFAULT_CONTENT.wishes,
      promises:
        Array.isArray(parsed.promises) &&
        parsed.promises.length === DEFAULT_CONTENT.promises.length
          ? parsed.promises
          : DEFAULT_CONTENT.promises,
      roadmap:
        Array.isArray(parsed.roadmap) && parsed.roadmap.length === DEFAULT_CONTENT.roadmap.length
          ? parsed.roadmap
          : DEFAULT_CONTENT.roadmap,
    };
  } catch {
    return DEFAULT_CONTENT;
  }
}

const NAV_LINKS = [
  { href: '#timelines', label: 'Timelines' },
  { href: '#our-story', label: 'Our Story' },
  { href: '#gifts', label: '7 Gifts' },
  { href: '#photos', label: 'Photos' },
  { href: '#letter', label: 'Letter' },
];

export function App() {
  const [entered, setEntered] = useState(false);
  const [content, setContent] = useState<ScrapbookContent>(() => loadSavedContent());
  const [lightboxPhoto, setLightboxPhoto] = useState<ScrapbookPhoto | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editorTab, setEditorTab] = useState<
    'photos' | 'text' | 'wishes' | 'promises' | 'voice'
  >('photos');

  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', entered ? '#FDF7F2' : '#1B0B17');
    }
  }, [entered]);

  const handleUpdateContent = (next: ScrapbookContent) => {
    setContent(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors cleanly
    }
  };

  const handleResetContent = () => {
    setContent(DEFAULT_CONTENT);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors cleanly
    }
  };

  const handleEnterScrapbook = () => {
    setEntered(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleReplayEnvelope = () => {
    setMobileMenuOpen(false);
    setLightboxPhoto(null);
    setEditorOpen(false);
    setEntered(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openEditor = (tab: 'photos' | 'text' | 'wishes' | 'promises' | 'voice' = 'photos') => {
    setMobileMenuOpen(false);
    setEditorTab(tab);
    setEditorOpen(true);
  };

  const heroPhotoOne = content.photos.find(
    (p) => p.id === 'photo-10' && p.owner !== 'hidden'
  );
  const heroPhotoTwo = content.photos.find(
    (p) => p.id === 'photo-9' && p.owner !== 'hidden'
  );

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {!entered ? (
          <motion.div
            key="opening"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <OpeningEnvelope
              openingNote={content.openingNote}
              revealHeadline={content.revealHeadline}
              revealSubline={content.revealSubline}
              onEnterScrapbook={handleEnterScrapbook}
            />
          </motion.div>
        ) : (
          <motion.div
            key="scrapbook"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45 }}
            className="paper-canvas min-h-[100dvh] w-full overflow-x-clip text-[#2E1A22]"
          >
            {/* Slim 3-zone sticky top bar (<= 56px, well under 15% mobile sticky cap) */}
            <header className="sticky top-0 z-30 h-14 w-full bg-[#FDF7F2]/92 backdrop-blur-md border-b border-[#E8CBD3]/85">
              <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
                {/* Zone 1: Single-line wordmark */}
                <a
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="font-serif italic text-2xl font-semibold text-[#471024] whitespace-nowrap shrink-0"
                >
                  #Subha
                </a>

                {/* Zone 2: Desktop single-line nav links */}
                <nav
                  aria-label="Scrapbook chapters"
                  className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5E3846]"
                >
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }}
                      className="hover:text-[#471024] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>

                {/* Zone 3: Single primary action */}
                <div className="flex items-center shrink-0">
                  <button
                    type="button"
                    onClick={handleReplayEnvelope}
                    className="hidden md:inline-flex min-h-[38px] px-4 py-1.5 rounded-full border border-[#D9B1BE] bg-[#FFFDFB] text-xs font-semibold text-[#5E1730] hover:bg-[#FBECEF] transition-colors items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Replay</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen((v) => !v)}
                    aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={mobileMenuOpen}
                    className="md:hidden min-w-[44px] min-h-[44px] -mr-2 rounded-full flex items-center justify-center text-[#471024] hover:bg-[#FBECEF] transition-colors cursor-pointer"
                  >
                    {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            </header>

            {/* Mobile Chapter Drawer */}
            <AnimatePresence>
              {mobileMenuOpen ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="fixed inset-0 top-14 z-40 bg-[#140711]/55 backdrop-blur-xs md:hidden"
                >
                  <motion.nav
                    aria-label="Mobile chapter navigation"
                    initial={{ y: -16, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -12, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-[#FFFDFB] border-b border-[#E8CBD3] px-5 py-4 shadow-xl"
                  >
                    <ul className="space-y-1">
                      {[...NAV_LINKS, { href: '#roadmap', label: '2027 Roadmap' }].map(
                        (link) => (
                          <li key={link.href}>
                            <a
                              href={link.href}
                              onClick={(e) => {
                                e.preventDefault();
                                scrollToSection(link.href);
                              }}
                              className="flex min-h-[46px] items-center rounded-xl px-3 font-serif text-xl font-semibold text-[#471024] hover:bg-[#FBECEF] transition-colors"
                            >
                              {link.label}
                            </a>
                          </li>
                        )
                      )}
                    </ul>

                    <div className="mt-3 pt-3 border-t border-[#EFE0E5] flex flex-col gap-1">
                      <button
                        type="button"
                        onClick={handleReplayEnvelope}
                        className="flex min-h-[44px] items-center gap-2.5 rounded-xl px-3 text-sm font-medium text-[#5E1730] hover:bg-[#FBECEF] cursor-pointer text-left"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>Replay Opening Envelope</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditor('photos')}
                        className="flex min-h-[44px] items-center gap-2.5 rounded-xl px-3 text-sm font-medium text-[#7A4E5E] hover:bg-[#FBECEF] cursor-pointer text-left"
                      >
                        <Pencil className="w-4 h-4" />
                        <span>Edit Scrapbook & Check Photos</span>
                      </button>
                    </div>
                  </motion.nav>
                </motion.div>
              ) : null}
            </AnimatePresence>

            <main id="top">
              {/* Hero Welcome Spread */}
              <section className="px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:pt-16 sm:pb-20">
                <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  <div className="lg:col-span-6 text-center lg:text-left">
                    <p className="text-xs sm:text-sm text-[#7A4E5E] mb-3 inline-flex items-center gap-2">
                      <span>1 January 2027</span>
                      <span aria-hidden="true">·</span>
                      <span>Balasore, Odisha</span>
                      <span aria-hidden="true">·</span>
                      <span>For Subham Acharya</span>
                    </p>

                    <h1 className="font-serif text-[2.35rem] sm:text-5xl lg:text-[3.4rem] font-semibold text-[#471024] leading-[1.09] tracking-tight text-balance mb-5">
                      {content.heroTitle}
                    </h1>

                    <p className="text-[15.5px] sm:text-[17px] leading-[1.7] text-[#3B232C] max-w-xl mx-auto lg:mx-0 mb-8">
                      {content.heroIntro}
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                      <button
                        type="button"
                        onClick={() => scrollToSection('#timelines')}
                        className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-full bg-[#5E1730] text-[#FDF7F2] font-semibold text-sm sm:text-[15px] inline-flex items-center justify-center gap-2 hover:bg-[#471024] transition-colors shadow-md cursor-pointer whitespace-nowrap"
                      >
                        <span>Begin Our Story</span>
                        <ArrowDown className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => scrollToSection('#gifts')}
                        className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-full border border-[#D9B1BE] bg-[#FFFDFB] text-[#5E1730] font-semibold text-sm sm:text-[15px] hover:bg-[#FBECEF] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Open the 7 Gifts
                      </button>
                    </div>
                  </div>

                  {/* Paired Polaroid Keepsake Anchor */}
                  <div className="lg:col-span-6">
                    <div className="relative mx-auto max-w-lg grid grid-cols-2 gap-4 sm:gap-6 items-center">
                      {heroPhotoOne ? (
                        <PolaroidCard
                          photo={heroPhotoOne}
                          onSelect={setLightboxPhoto}
                          rotateClass="-rotate-[2deg]"
                          tapeTone="gold"
                          compact
                          showDate
                        />
                      ) : null}
                      {heroPhotoTwo ? (
                        <div className="mt-6 sm:mt-10">
                          <PolaroidCard
                            photo={heroPhotoTwo}
                            onSelect={setLightboxPhoto}
                            rotateClass="rotate-[2deg]"
                            tapeTone="rose"
                            compact
                            showDate
                          />
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              </section>

              <SectionDivider label="from Megha to Subham" />

              {/* Chapter 1: Separate Life Timelines */}
              <TimelinesSection content={content} onSelectPhoto={setLightboxPhoto} />

              {/* Chapter 2: How Their Story Began */}
              <OurStorySection
                content={content}
                onSelectPhoto={setLightboxPhoto}
                onOpenGifts={() => scrollToSection('#gifts')}
              />

              {/* Reflective Section: December & Faith */}
              <DecemberFaithSection content={content} />

              {/* Chapter 3: Seven Interactive Gift Boxes */}
              <GiftBoxesSection
                content={content}
                onSelectPhoto={setLightboxPhoto}
                onOpenEditorVoice={() => openEditor('voice')}
              />

              {/* Chapter 4: Full Photo Gallery (all 14 original photos) */}
              <section
                id="photos"
                className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 scroll-mt-16"
              >
                <div className="mx-auto max-w-6xl">
                  <div className="mx-auto max-w-2xl text-center mb-10">
                    <p className="font-hand text-2xl text-[#B8863B] mb-1">Chapter Four</p>
                    <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#471024] tracking-tight text-balance mb-4">
                      Our Scrapbook Photos
                    </h2>
                    <p className="text-[15px] sm:text-base leading-relaxed text-[#4F323D]">
                      Every single photograph here is an original picture — gently brightened
                      for clarity, never altered. Tap any polaroid to see it up close.
                    </p>
                  </div>

                  <PhotoGallery photos={content.photos} onSelectPhoto={setLightboxPhoto} />
                </div>
              </section>

              <SectionDivider label="in my own words" />

              {/* Chapter 5: Handwritten Letter */}
              <section
                id="letter"
                className="pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 scroll-mt-16"
              >
                <div className="mx-auto max-w-3xl">
                  <div className="text-center mb-10">
                    <div className="flex justify-center text-[#B8863B] mb-2" aria-hidden="true">
                      <FourPointStar className="w-4 h-4" />
                    </div>
                    <p className="font-hand text-2xl text-[#B8863B] mb-1">Chapter Five</p>
                    <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#471024] tracking-tight text-balance">
                      A Letter for You, Subham
                    </h2>
                  </div>

                  <HandwrittenLetter content={content} />
                </div>
              </section>

              {/* Final Roadmap & Closing #Subha Footer */}
              <RoadmapSection
                content={content}
                onReplayEnvelope={handleReplayEnvelope}
                onOpenEditor={() => openEditor('photos')}
              />
            </main>

            <PhotoLightbox
              photos={content.photos}
              activePhoto={lightboxPhoto}
              onClose={() => setLightboxPhoto(null)}
              onChangePhoto={setLightboxPhoto}
            />

            <ScrapbookEditor
              isOpen={editorOpen}
              initialTab={editorTab}
              content={content}
              onChange={handleUpdateContent}
              onReset={handleResetContent}
              onClose={() => setEditorOpen(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

export default App;
