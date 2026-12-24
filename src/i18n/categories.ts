/**
 * Category labels. The Ukrainian values are the existing enum values of the original
 * collections and are never changed. English labels are faithful renderings of them.
 * Pure module (no Astro imports) so tests can load it directly.
 */

export const recoveryCategories = [
  { uk: 'Стабілізаційні вправи', en: 'Stabilization exercises' },
  { uk: 'Майндфулнес', en: 'Mindfulness' },
  { uk: 'Психологічні рекомендації', en: 'Psychological guidance' },
  { uk: 'Психоедукація', en: 'Psychoeducation' },
  { uk: 'Творче відновлення', en: 'Creative recovery' },
] as const

export const educationCategories = [
  { uk: 'Навчання', en: 'Learning' },
  { uk: 'Перекваліфікація', en: 'Retraining' },
  { uk: 'Курси', en: 'Courses' },
  { uk: 'Програми для ветеранів', en: 'Programmes for veterans' },
  { uk: 'Гранти та стипендії', en: 'Grants and scholarships' },
  { uk: 'Працевлаштування', en: 'Employment' },
  { uk: 'Дистанційні професії', en: 'Remote professions' },
] as const

/** Tuples for `z.enum`, kept explicit so the schema stays statically typed. */
export const recoveryCategoriesEn = [
  'Stabilization exercises',
  'Mindfulness',
  'Psychological guidance',
  'Psychoeducation',
  'Creative recovery',
] as const

export const educationCategoriesEn = [
  'Learning',
  'Retraining',
  'Courses',
  'Programmes for veterans',
  'Grants and scholarships',
  'Employment',
  'Remote professions',
] as const

interface CategoryPair {
  readonly uk: string
  readonly en: string
}

const tables: Record<string, readonly CategoryPair[]> = {
  recovery: recoveryCategories,
  education: educationCategories,
}

/** Ukrainian category of an English label, or undefined if the kind has no categories or the label is unknown. */
export function ukCategoryOf(kind: string, englishLabel: string | undefined): string | undefined {
  return tables[kind]?.find((pair) => pair.en === englishLabel)?.uk
}

/** English label of a Ukrainian category, or undefined. */
export function englishCategoryOf(kind: string, ukrainianLabel: string | undefined): string | undefined {
  return tables[kind]?.find((pair) => pair.uk === ukrainianLabel)?.en
}
