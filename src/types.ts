export type PhotoOwner = 'shared' | 'subham' | 'megha' | 'hidden';
export type PhotoEra = 'baby' | 'childhood' | 'growing' | 'present' | 'morning' | 'evening';

export interface ScrapbookPhoto {
  id: string;
  index: number;
  src: string;
  filename: string;
  owner: PhotoOwner;
  era: PhotoEra;
  label: string;
  dateLabel: string;
  caption: string;
  visibleDescription: string;
  confirmNote?: string;
  alt: string;
  /** CSS object-position class for best respectful framing */
  objectPosition: string;
  /** Subtle CSS filter enhancement without altering facial features */
  enhanceClass: string;
  /** Optional subtle zoom class for tight framing on portrait thumbnails */
  thumbScaleClass?: string;
  /** Aspect ratio hint for clean gallery rendering */
  aspectClass: string;
}

export interface TimelineEntry {
  id: string;
  date: string;
  title: string;
  reflection: string;
  photoIds: string[];
}

export interface WishItem {
  id: number;
  text: string;
  language: 'Hinglish' | 'English';
  theme: string;
}

export interface PromiseItem {
  id: number;
  title: string;
  text: string;
  language: 'Hinglish' | 'English';
}

export interface RoadmapStep {
  id: string;
  number: string;
  season: string;
  title: string;
  description: string;
}

export interface ScrapbookContent {
  openingNote: string;
  revealHeadline: string;
  revealSubline: string;
  heroTitle: string;
  heroIntro: string;
  birthdayNote: string;
  confessionHinglish: string[];
  confessionEnglish: string[];
  decemberTitle: string;
  decemberParagraphs: string[];
  giftNewYearTitle: string;
  giftNewYearBody: string[];
  giftHiddenTitle: string;
  giftHiddenBody: string[];
  voiceNoteEnabled: boolean;
  voiceNoteTitle: string;
  voiceNoteCaption: string;
  voiceNoteDataUrl: string | null;
  letterSalutation: string;
  letterDate: string;
  letterParagraphs: string[];
  letterSignOff: string;
  letterSignature: string;
  letterPostscript: string;
  wishes: WishItem[];
  promises: PromiseItem[];
  roadmap: RoadmapStep[];
  photos: ScrapbookPhoto[];
}
