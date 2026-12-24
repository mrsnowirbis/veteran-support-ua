/**
 * Locale and route map (stage 1).
 *
 * - Ukrainian (uk) is the default locale and keeps the exact existing URLs.
 * - English (en) lives under /en/ with English route labels.
 * - A route key is the stable identity shared by both languages.
 * - A route is "translated" for a locale only if it is listed in `translatedRoutes`.
 *   Never add a key there until the real page exists, otherwise links would 404.
 */

export const locales = ['uk', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'uk'

export const routeKeys = [
  'home',
  'about',
  'recovery',
  'stories',
  'films',
  'education',
  'events',
  'volunteer',
  'contact',
  'help',
  'support',
  'statut',
  'privacy',
  'personalData',
] as const
export type RouteKey = (typeof routeKeys)[number]

/** Path segments below the locale root. Ukrainian values are the existing URLs, unchanged. */
const segments: Record<RouteKey, Record<Locale, string>> = {
  home: { uk: '', en: '' },
  about: { uk: 'pro-nas', en: 'about' },
  recovery: { uk: 'vidnovlennia', en: 'recovery' },
  stories: { uk: 'istorii', en: 'stories' },
  films: { uk: 'kinoterapiia', en: 'film-therapy' },
  education: { uk: 'osvita', en: 'education' },
  events: { uk: 'podii', en: 'events' },
  volunteer: { uk: 'volonterstvo', en: 'volunteer' },
  contact: { uk: 'kontakty', en: 'contact' },
  help: { uk: 'otrymaty-dopomohu', en: 'get-help' },
  support: { uk: 'pidtrymaty', en: 'support-us' },
  statut: { uk: 'statut', en: 'charter' },
  privacy: { uk: 'privacy', en: 'privacy' },
  personalData: { uk: 'personal-data', en: 'personal-data' },
}

/** Routes that really exist in each locale. Ukrainian has all of them. */
export const translatedRoutes: Record<Locale, ReadonlySet<RouteKey>> = {
  uk: new Set<RouteKey>(routeKeys),
  // Stage 2: every static page and section listing has a real English page (see src/pages/en).
  en: new Set<RouteKey>(routeKeys),
}

/** Ukrainian keeps its historical URL form (no trailing slash, except where already used); English uses trailing slashes. */
const ukSlashRoutes: ReadonlySet<RouteKey> = new Set(['events'])

export function hasRoute(locale: Locale, key: RouteKey): boolean {
  return translatedRoutes[locale].has(key)
}

/** Path of a route in a locale, whether or not that locale has the page. */
export function routePath(locale: Locale, key: RouteKey): string {
  const segment = segments[key][locale]
  if (locale === 'uk') {
    if (!segment) return '/'
    return '/' + segment + (ukSlashRoutes.has(key) ? '/' : '')
  }
  return '/en/' + (segment ? segment + '/' : '')
}

/** Section path without a trailing slash, the base of detail URLs (e.g. `/vidnovlennia`, `/en/recovery`). */
export function sectionBase(locale: Locale, key: RouteKey): string {
  return routePath(locale, key).replace(/\/$/, '')
}

/** The single path segment of an English section (e.g. `film-therapy`), used as a dynamic route parameter. */
export function sectionSegment(locale: Locale, key: RouteKey): string {
  return segments[key][locale]
}

/** Path with a trailing slash, used for canonical/hreflang pairs. */
export function withSlash(path: string): string {
  return path.endsWith('/') ? path : path + '/'
}

function normalize(pathname: string): string {
  const clean = pathname.split(/[?#]/)[0]
  return withSlash(clean.startsWith('/') ? clean : '/' + clean)
}

export function localeFromPath(pathname: string): Locale {
  const path = normalize(pathname)
  return path === '/en/' || path.startsWith('/en/') ? 'en' : 'uk'
}

/** Finds the route key of a built static page path, or undefined for content/unknown pages. */
export function routeKeyFromPath(pathname: string): RouteKey | undefined {
  const path = normalize(pathname)
  const locale = localeFromPath(path)
  return routeKeys.find((key) => withSlash(routePath(locale, key)) === path)
}

/**
 * Real counterparts of a page, keyed by locale, including the current one.
 * Returns only locales whose page exists. Fewer than two entries means: no language switch.
 */
export function alternatesFor(key: RouteKey | undefined): Partial<Record<Locale, string>> {
  const result: Partial<Record<Locale, string>> = {}
  if (!key) return result
  for (const locale of locales) {
    if (hasRoute(locale, key)) result[locale] = routePath(locale, key)
  }
  return result
}

/**
 * Link target for a route from a given locale.
 * If the locale lacks the page, falls back to the Ukrainian page and reports `fallback: true`
 * so the UI can mark the link as Ukrainian.
 */
export function linkTo(locale: Locale, key: RouteKey): { href: string; fallback: boolean } {
  if (hasRoute(locale, key)) return { href: routePath(locale, key), fallback: false }
  return { href: routePath(defaultLocale, key), fallback: true }
}

export const htmlLang: Record<Locale, string> = { uk: 'uk', en: 'en' }
export const ogLocale: Record<Locale, string> = { uk: 'uk_UA', en: 'en_US' }
