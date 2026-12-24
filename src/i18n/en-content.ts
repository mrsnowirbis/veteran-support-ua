import type { TranslationKind } from './translations.ts'

/** English copy shared by section listings and article pages. Titles and descriptions follow the Ukrainian originals. */
export interface SectionCopy {
  title: string
  description: string
  /** Heading of the list of articles (kinds without categories). */
  heading: string
  /** Label of the link back to the section from an article. */
  back: string
  /** Shown when the section has no English article yet. */
  empty: string
}

export const sectionCopy: Record<TranslationKind, SectionCopy> = {
  recovery: {
    title: 'Psychological recovery',
    description: 'Materials for taking care of yourself, understanding your own experience and finding support.',
    heading: 'Materials',
    back: 'All materials',
    empty: 'There are no English articles in this section yet.',
  },
  stories: {
    title: 'Path to recovery',
    description: 'A space for personal stories, with respect for each person’s experience, privacy and pace.',
    heading: 'Different paths to recovery',
    back: 'All stories',
    empty: 'There are no English stories in this section yet.',
  },
  films: {
    title: 'Film therapy',
    description: 'Films and series for reflection and conversation. No promise of a therapeutic effect.',
    heading: 'Films and series',
    back: 'Film therapy',
    empty: 'There are no films with English text in this section yet.',
  },
  education: {
    title: 'Career guidance and education',
    description: 'Learning, new skills and opportunities for professional development.',
    heading: 'Opportunities',
    back: 'Education',
    empty: 'There are no English articles in this section yet.',
  },
  events: {
    title: 'Our events',
    description: 'Meetings, conversations and shared experience: reports and materials from our events.',
    heading: 'Events',
    back: 'All events',
    empty: 'There are no events with English text in this section yet.',
  },
}

export const listingCopy = {
  demoNotice:
    'Entries marked “Demo” or “Demonstration event” are examples, not real stories, recommendations or offers.',
  demoTag: 'Demo',
  categories: 'Categories',
  emptyCategory: 'No English articles in this category yet.',
  ukOnlyHeading: 'Available in Ukrainian only',
  ukOnlyIntro:
    'These materials have not been translated into English. The links below lead to the Ukrainian originals.',
  openUkrainianSection: 'Open this section in Ukrainian',
}

export const articleCopy = {
  demoNotice: 'Demonstration material. It is not a real story, recommendation or offer.',
  translationNote: 'This is an English translation of the Ukrainian original:',
  originalLink: 'Read the Ukrainian original',
  videoNote: 'The videos are hosted on YouTube and may be in Ukrainian.',
  /** Link under every embedded player (followed by “ — <video title>”). */
  watchOnYouTube: 'Watch on YouTube',
  imageExternal: 'View the image on an external site',
  source: 'Source',
  related: 'Related',
  relatedHeading: 'Related materials',
  relatedUkrainianNote: 'Marked links lead to the Ukrainian original: these materials have not been translated yet.',
}

/** English homepage sections; they mirror the Ukrainian homepage and appear only when translated content exists. */
export const homeCopy = {
  recovery: {
    eyebrow: 'Knowledge that can become a foundation',
    heading: 'Materials for recovery',
    all: 'All materials →',
    note: 'Practical materials and verified resources for support and recovery.',
  },
  stories: {
    eyebrow: 'Every path matters',
    heading: 'Path to recovery',
    all: 'All stories →',
    note: 'Stories of people on their own path of recovery and return to active life.',
    category: 'Recovery story',
  },
  events: {
    eyebrow: 'Together, closer',
    heading: 'Latest events',
    all: 'All events →',
  },
}
