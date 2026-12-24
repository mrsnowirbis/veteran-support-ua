/**
 * English translations of content entries (stage 2).
 *
 * Pure module: no Astro imports, so Node tests can load it directly.
 *
 * Model
 * - Ukrainian collections (recovery, stories, films, education, events) are unchanged.
 * - English entries live in separate collections (`enRecovery`, ...) under src/content/en/<kind>/.
 * - An English entry names its Ukrainian original with `translationOf: <exact Ukrainian entry id>`.
 *   The id is the permanent pairing key; it is never derived from a title or slug.
 * - Facts that are not text (dates, media, URLs, years, deadlines, online flag) are inherited from
 *   the Ukrainian original so media files and facts are never duplicated.
 * - English URLs use `slug` when given, otherwise the same slug/id as the Ukrainian URL.
 */
import { hasRoute, routeKeys, routePath, sectionBase, type RouteKey } from './config.ts'
import { ukCategoryOf } from './categories.ts'
import { latestEvents } from '../utils/events.ts'
import { youtubeId } from '../utils/youtube.ts'

export const translationKinds = ['recovery', 'stories', 'films', 'education', 'events'] as const
export type TranslationKind = (typeof translationKinds)[number]

/** Route key of each kind's section; the keys intentionally coincide with the kind names. */
export const kindRoute: Record<TranslationKind, RouteKey> = {
  recovery: 'recovery',
  stories: 'stories',
  films: 'films',
  education: 'education',
  events: 'events',
}

export interface EntryLike {
  id: string
  data: {
    draft: boolean
    demo: boolean
    slug?: string
    translationOf?: string
    category?: string
  }
}

export interface TranslationPair<U extends EntryLike, E extends EntryLike> {
  kind: TranslationKind
  uk: U
  en: E
  ukPath: string
  enPath: string
}

/** Same rule as the site's `visibleContent`: drafts never, demo content only when opted in. */
export const isVisible = (data: { draft: boolean; demo: boolean }, showDemo: boolean): boolean =>
  !data.draft && (!data.demo || showDemo)

const slugKinds: ReadonlySet<TranslationKind> = new Set<TranslationKind>(['recovery', 'stories'])
const encodeSlug = (slug: string): string => slug.split('/').map(encodeURIComponent).join('/')

/** The slug of the existing Ukrainian URL: the `slug` field for recovery/stories, the entry id otherwise. */
export function ukSlug(kind: TranslationKind, entry: EntryLike): string {
  return slugKinds.has(kind) && entry.data.slug ? entry.data.slug : entry.id
}

/** Existing Ukrainian detail path (no trailing slash, exactly as the Ukrainian listings link it). */
export function ukPathOf(kind: TranslationKind, uk: EntryLike): string {
  return sectionBase('uk', kindRoute[kind]) + '/' + encodeSlug(ukSlug(kind, uk))
}

/** English slug: the optional translated slug, otherwise the Ukrainian slug. */
export function enSlugOf(kind: TranslationKind, en: EntryLike, uk: EntryLike): string {
  return en.data.slug || ukSlug(kind, uk)
}

export function enPathOf(kind: TranslationKind, en: EntryLike, uk: EntryLike): string {
  return sectionBase('en', kindRoute[kind]) + '/' + encodeSlug(enSlugOf(kind, en, uk)) + '/'
}

/**
 * Pairs visible English entries with their visible Ukrainian originals and validates the whole set.
 *
 * Throws one error listing every problem:
 * - an English entry without `translationOf`, or pointing to an id that does not exist (any state);
 * - an English category that is not the faithful label of the original's category;
 * - a published English entry whose Ukrainian original is a draft or hidden demo (it would have no real counterpart);
 * - two visible English entries claiming the same Ukrainian original;
 * - two visible English entries that would get the same URL.
 *
 * Ukrainian entries without an English entry are normal and never an error.
 * Drafts (and demo entries unless `showDemo`) are excluded from the result.
 */
export function pairTranslations<U extends EntryLike, E extends EntryLike>(
  kind: TranslationKind,
  ukEntries: readonly U[],
  enEntries: readonly E[],
  showDemo: boolean,
): TranslationPair<U, E>[] {
  const problems: string[] = []
  const ukById = new Map<string, U>(ukEntries.map((entry) => [entry.id, entry]))

  for (const en of enEntries) {
    const target = en.data.translationOf
    if (!target) {
      problems.push(`${kind}: English entry "${en.id}" has no translationOf`)
      continue
    }
    const uk = ukById.get(target)
    if (!uk) {
      problems.push(`${kind}: English entry "${en.id}" points to missing Ukrainian entry "${target}"`)
      continue
    }
    if (en.data.category !== undefined && uk.data.category !== undefined) {
      if (ukCategoryOf(kind, en.data.category) !== uk.data.category) {
        problems.push(
          `${kind}: English entry "${en.id}" category "${en.data.category}" does not match the original category "${uk.data.category}"`,
        )
      }
    }
  }

  const visibleEn = enEntries.filter((en) => isVisible(en.data, showDemo))
  const claimed = new Map<string, string>()
  const urls = new Map<string, string>()
  const pairs: TranslationPair<U, E>[] = []

  for (const en of visibleEn) {
    const target = en.data.translationOf
    const uk = target ? ukById.get(target) : undefined
    if (!target || !uk) continue
    if (!isVisible(uk.data, showDemo)) {
      problems.push(`${kind}: English entry "${en.id}" is published but its Ukrainian original "${target}" is not`)
      continue
    }
    const previous = claimed.get(target)
    if (previous) {
      problems.push(`${kind}: English entries "${previous}" and "${en.id}" both translate "${target}"`)
      continue
    }
    claimed.set(target, en.id)
    const enPath = enPathOf(kind, en, uk)
    const sameUrl = urls.get(enPath)
    if (sameUrl) {
      problems.push(`${kind}: English entries "${sameUrl}" and "${en.id}" share the URL ${enPath}`)
      continue
    }
    urls.set(enPath, en.id)
    pairs.push({ kind, uk, en, ukPath: ukPathOf(kind, uk), enPath })
  }

  if (problems.length) throw new Error('Invalid English translations:\n- ' + problems.join('\n- '))
  return pairs
}

/** The English counterpart of a Ukrainian entry id, if one is published. */
export const englishFor = <U extends EntryLike, E extends EntryLike>(
  pairs: readonly TranslationPair<U, E>[],
  ukId: string,
): TranslationPair<U, E> | undefined => pairs.find((pair) => pair.uk.id === ukId)

/** Visible Ukrainian entries that have no published English counterpart. */
export const untranslated = <U extends EntryLike>(
  ukVisible: readonly U[],
  pairs: readonly TranslationPair<U, EntryLike>[],
): U[] => ukVisible.filter((uk) => !pairs.some((pair) => pair.uk.id === uk.id))

/**
 * Alternates for the layout (hreflang and language switch): only a real pair produces both languages.
 * Without a pair the result is empty, so no false hreflang is emitted.
 */
export const alternatesOf = (
  pair: Pick<TranslationPair<EntryLike, EntryLike>, 'ukPath' | 'enPath'> | undefined,
): { uk?: string; en?: string } => (pair ? { uk: pair.ukPath, en: pair.enPath } : {})

// ---------------------------------------------------------------------------------------------
// English presentation of a pair
// ---------------------------------------------------------------------------------------------

const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Kyiv' })
const timeFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeStyle: 'short', timeZone: 'Europe/Kyiv' })

export const dateLabelEn = (date: Date): string => dayFormat.format(date)

/** Date-only frontmatter is UTC midnight: show the date without inventing a time. */
export const dateTimeLabelEn = (date: Date): string =>
  date.toISOString().endsWith('T00:00:00.000Z') ? dateLabelEn(date) : timeFormat.format(date) + ' (Kyiv time)'

interface LooseData {
  title?: string
  description?: string
  excerpt?: string
  category?: string
  author?: string
  provider?: string
  publishedDate?: Date
  updatedDate?: Date
  deadline?: Date
  date?: Date
  online?: boolean
  location?: string
  registrationUrl?: string
  externalUrl?: string
  image?: string
  imageAlt?: string
  poster?: string
  video?: string
  audio?: string
  videos?: { url: string; title?: string; description?: string }[]
  source?: string
  anonymous?: boolean
  themes?: string[]
  studio?: string
  year?: number
  participants?: string
  contentWarning?: string
  demo?: boolean
}

export interface ArticleView {
  kind: TranslationKind
  title: string
  description: string
  demo: boolean
  published?: { iso: string; label: string }
  eventTime?: { iso: string; label: string }
  /** Plain text lines shown under the title. */
  facts: string[]
  /** English category label (recovery and education only), used to group listings. */
  category?: string
  /** Short text shown on listing cards (date, year or deadline). */
  cardMeta?: string
  /** Category or theme text shown on listing cards. */
  cardCategory?: string
  notice?: string
  image?: string
  imageAlt: string
  /** External links inherited from the Ukrainian original. */
  links: { label: string; href: string }[]
  /**
   * Videos inherited from the Ukrainian original. `embed` is true only for a valid YouTube watch/share URL
   * (rendered with the shared privacy-enhanced player, `title` is the English iframe title);
   * anything else stays a plain link.
   */
  videos: { href: string; label: string; title: string; embed: boolean; description?: string }[]
  source?: string
  credits: string[]
}

/**
 * Builds the English presentation of a pair. Text comes from the English entry only;
 * non-text facts and media come from the Ukrainian original. Ukrainian text is never shown as English.
 */
export function buildArticleView(
  kind: TranslationKind,
  ukEntry: { data: unknown },
  enEntry: { data: unknown },
  now: Date = new Date(),
): ArticleView {
  const uk = ukEntry.data as LooseData
  const en = enEntry.data as LooseData
  const demo = Boolean(en.demo)
  const facts: string[] = []
  const links: ArticleView['links'] = []
  const videos: ArticleView['videos'] = []
  const credits: string[] = []
  const view: ArticleView = {
    kind,
    title: en.title ?? '',
    description: en.excerpt ?? en.description ?? '',
    demo,
    facts,
    imageAlt: en.imageAlt ?? '',
    links,
    videos,
    credits,
  }

  const published = en.publishedDate ?? uk.publishedDate
  if (published) view.published = { iso: published.toISOString(), label: dateLabelEn(published) }
  const image = uk.image ?? uk.poster
  if (image) view.image = image

  if (kind === 'recovery') {
    view.category = en.category
    facts.push([en.category, en.author].filter(Boolean).join(' · '))
    if (en.updatedDate ?? uk.updatedDate) facts.push('Updated: ' + dateLabelEn((en.updatedDate ?? uk.updatedDate) as Date))
    if (uk.video) videos.push({ href: uk.video, label: 'Video', title: view.title, embed: Boolean(youtubeId(uk.video)) })
    if (uk.audio) links.push({ label: 'Audio material', href: uk.audio })
    if (uk.externalUrl) links.push({ label: 'Source website', href: uk.externalUrl })
    view.cardMeta = view.published?.label
  }

  if (kind === 'stories') {
    if (uk.anonymous ?? true) facts.push('Anonymous story')
    ;(uk.videos ?? []).forEach((video, index, all) => {
      const label = all.length > 1 ? `Video ${index + 1}` : 'Video'
      videos.push({
        href: video.url,
        label,
        title: all.length > 1 ? `${view.title} — video ${index + 1}` : view.title,
        embed: Boolean(youtubeId(video.url)),
      })
    })
    if (en.source) view.source = en.source
    if (uk.externalUrl) links.push({ label: 'Original material', href: uk.externalUrl })
    view.cardCategory = uk.anonymous ?? true ? 'Anonymous format' : undefined
  }

  if (kind === 'films') {
    if (en.studio) credits.push(`Studio “${en.studio}”`)
    if (en.author) credits.push(en.author)
    if (uk.year !== undefined) credits.push(String(uk.year))
    if (en.participants) credits.push(en.participants)
    if (en.contentWarning) view.notice = en.contentWarning
    const notes = (enEntry.data as { videos?: { title?: string; description?: string }[] }).videos ?? []
    ;(uk.videos ?? []).forEach((video, index) => {
      const note = notes[index]
      const label = `Series ${index + 1}` + (note?.title ? ` — ${note.title}` : '')
      videos.push({
        href: video.url,
        label,
        title: `${label}: ${view.title}`,
        embed: Boolean(youtubeId(video.url)),
        description: note?.description,
      })
    })
    if (uk.externalUrl) links.push({ label: 'Original YouTube material', href: uk.externalUrl })
    view.cardCategory = (en.themes ?? []).join(' · ') || undefined
    view.cardMeta = uk.year === undefined ? undefined : (demo ? 'Nominal year: ' : 'Year: ') + uk.year
  }

  if (kind === 'education') {
    view.category = en.category
    facts.push([en.category, en.provider].filter(Boolean).join(' · '))
    const deadline = uk.deadline
    const expired = Boolean(deadline && deadline < now)
    if (deadline) facts.push((expired ? 'Deadline passed · ' : 'Apply by ') + dateLabelEn(deadline))
    if (uk.externalUrl && !expired) links.push({ label: 'Terms of participation', href: uk.externalUrl })
    view.cardMeta = deadline
      ? (expired ? 'Deadline passed · ' : 'Until ') + dateLabelEn(deadline)
      : !demo && !en.provider && !uk.externalUrl
        ? view.published?.label
        : 'Deadline not yet determined'
  }

  if (kind === 'events') {
    if (uk.date) {
      view.eventTime = { iso: uk.date.toISOString(), label: dateTimeLabelEn(uk.date) }
      view.cardMeta = view.eventTime.label
    }
    facts.push((uk.online ? 'Online' : 'In person') + (en.location ? ` · ${en.location}` : ''))
    if (uk.registrationUrl) links.push({ label: 'Register', href: uk.registrationUrl })
  }

  return view
}

// ---------------------------------------------------------------------------------------------
// English homepage selection
// ---------------------------------------------------------------------------------------------

/** Same limits as the Ukrainian homepage: three recovery materials, all stories, three latest events. */
export const homeRecoveryLimit = 3

/**
 * Pairs shown in an English homepage section. Only real, published translations qualify.
 * - recovery: the Ukrainian homepage order (the first three visible Ukrainian entries that are translated);
 * - stories: all translated stories in the Ukrainian order;
 * - events: the three latest by the original's date (the shared `latestEvents` rule).
 * The result is empty when nothing is translated, so the page can hide the whole section.
 */
export function homePairs<U extends EntryLike, E extends EntryLike>(
  kind: 'recovery' | 'stories' | 'events',
  ukVisible: readonly U[],
  pairs: readonly TranslationPair<U, E>[],
): TranslationPair<U, E>[] {
  if (kind === 'events') {
    const dated = pairs.map((pair) => ({ pair, data: { date: (pair.uk.data as { date?: Date }).date ?? new Date(0) } }))
    return latestEvents(dated).map((item) => item.pair)
  }
  const ordered = ukVisible.flatMap((uk) => {
    const pair = englishFor(pairs, uk.id)
    return pair ? [pair] : []
  })
  return kind === 'recovery' ? ordered.slice(0, homeRecoveryLimit) : ordered
}

// ---------------------------------------------------------------------------------------------
// Related materials and internal links
// ---------------------------------------------------------------------------------------------

export interface RelatedLink {
  title: string
  href: string
  /** True when no English counterpart exists: the link leads to the Ukrainian original. */
  fallback: boolean
}

/**
 * Resolves a Ukrainian story's `relatedMaterials` for an English page. Each id is looked up among the
 * visible Ukrainian originals (hidden ones are dropped, as on the Ukrainian page); the English counterpart is
 * used when a published pair exists, otherwise the Ukrainian original with `fallback: true`.
 */
export function resolveRelated<U extends EntryLike, E extends EntryLike>(
  kind: TranslationKind,
  ids: readonly string[],
  ukVisible: readonly U[],
  pairs: readonly TranslationPair<U, E>[],
): RelatedLink[] {
  return ids.flatMap<RelatedLink>((id) => {
    const uk = ukVisible.find((entry) => entry.id === id)
    if (!uk) return []
    const pair = englishFor(pairs, id)
    if (pair) return [{ title: (pair.en.data as { title?: string }).title ?? '', href: pair.enPath, fallback: false }]
    return [{ title: (uk.data as { title?: string }).title ?? '', href: ukPathOf(kind, uk), fallback: true }]
  })
}

const stripSlash = (path: string): string => (path.length > 1 ? path.replace(/\/+$/, '') : path)

/**
 * Explicit table of known Ukrainian path -> English path for real pairs (all kinds) and for the site's pages.
 * Keys have no trailing slash. Nothing is derived from text or titles.
 */
export function buildLinkMap(
  pairs: readonly Pick<TranslationPair<EntryLike, EntryLike>, 'ukPath' | 'enPath'>[],
): Record<string, string> {
  const map: Record<string, string> = Object.create(null)
  for (const key of routeKeys) {
    if (hasRoute('uk', key) && hasRoute('en', key)) map[stripSlash(routePath('uk', key))] = routePath('en', key)
  }
  for (const pair of pairs) map[stripSlash(pair.ukPath)] = pair.enPath
  return map
}

/**
 * Rewrites one internal link of an English article to its English counterpart, only when the exact path
 * (ignoring a trailing slash) is in the table. Query and fragment are kept. Anything else, including
 * absolute URLs, anchors and unknown paths, is returned unchanged.
 */
export function translateHref(href: string, linkMap: Readonly<Record<string, string>>): string {
  if (!href.startsWith('/') || href.startsWith('//') || href.includes('\\')) return href
  const cut = href.search(/[?#]/)
  const path = cut === -1 ? href : href.slice(0, cut)
  const rest = cut === -1 ? '' : href.slice(cut)
  const target = Object.hasOwn(linkMap, stripSlash(path)) ? linkMap[stripSlash(path)] : undefined
  return target ? target + rest : href
}
