import { getCollection } from 'astro:content'
import type { CollectionEntry } from 'astro:content'
import {
  alternatesOf,
  englishFor,
  isVisible,
  pairTranslations,
  translationKinds,
  type TranslationKind,
  type TranslationPair,
} from '../i18n/translations'

export type UkEntry = CollectionEntry<'recovery' | 'stories' | 'films' | 'education' | 'events'>
export type EnEntry = CollectionEntry<'enRecovery' | 'enStories' | 'enFilms' | 'enEducation' | 'enEvents'>
export type Pair = TranslationPair<UkEntry, EnEntry>

export interface KindData {
  /** Visible Ukrainian entries (same filtering as the Ukrainian site). */
  ukVisible: UkEntry[]
  /** Validated, visible English/Ukrainian pairs. */
  pairs: Pair[]
}

// Same opt-in rule as `visibleContent`: demo entries only in development or an explicit preview build.
const showDemo = () => import.meta.env.DEV || import.meta.env.SHOW_DEMO_CONTENT === 'true'

const ukNames = {
  recovery: 'recovery',
  stories: 'stories',
  films: 'films',
  education: 'education',
  events: 'events',
} as const
const enNames = {
  recovery: 'enRecovery',
  stories: 'enStories',
  films: 'enFilms',
  education: 'enEducation',
  events: 'enEvents',
} as const

/**
 * Loads every Ukrainian/English collection pair and validates it. A missing or duplicate pair,
 * a mismatched category, or a published translation of a hidden original fails the build.
 */
export async function loadTranslations(): Promise<Record<TranslationKind, KindData>> {
  const demo = showDemo()
  const result = {} as Record<TranslationKind, KindData>
  for (const kind of translationKinds) {
    const uk = (await getCollection(ukNames[kind] as 'recovery')) as unknown as UkEntry[]
    const en = (await getCollection(enNames[kind] as 'enRecovery')) as unknown as EnEntry[]
    result[kind] = {
      ukVisible: uk.filter((entry) => isVisible(entry.data, demo)),
      pairs: pairTranslations(kind, uk, en, demo),
    }
  }
  return result
}

/** Layout alternates for a Ukrainian detail page: both languages only if an English version is published. */
export async function alternatesForUkrainian(kind: TranslationKind, ukId: string) {
  const { pairs } = (await loadTranslations())[kind]
  return alternatesOf(englishFor(pairs, ukId))
}
