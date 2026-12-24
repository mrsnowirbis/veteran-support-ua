import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile, access } from 'node:fs/promises'
import {
  alternatesOf,
  buildArticleView,
  buildLinkMap,
  enPathOf,
  englishFor,
  homePairs,
  isVisible,
  pairTranslations,
  resolveRelated,
  translateHref,
  ukPathOf,
  untranslated,
} from '../src/i18n/translations.ts'
import { roundTableEvent } from '../src/utils/event-video.ts'
import { englishCategoryOf, ukCategoryOf } from '../src/i18n/categories.ts'
import { alternatesFor, hasRoute, linkTo, routeKeys, routePath } from '../src/i18n/config.ts'

const state = { draft: false, demo: false }
const uk = (id, extra = {}) => ({ id, data: { ...state, ...extra } })
const en = (id, translationOf, extra = {}) => ({ id, data: { ...state, translationOf, ...extra } })
const root = new URL('../', import.meta.url)

test('pairs an English entry with the exact Ukrainian id and builds paired routes', () => {
  const pairs = pairTranslations('education', [uk('osvita-a'), uk('osvita-b')], [en('after-injury', 'osvita-a')], false)
  assert.equal(pairs.length, 1)
  assert.equal(pairs[0].uk.id, 'osvita-a')
  assert.equal(pairs[0].ukPath, '/osvita/osvita-a')
  // Without a translated slug the English URL reuses the Ukrainian id.
  assert.equal(pairs[0].enPath, '/en/education/osvita-a/')
  assert.deepEqual(alternatesOf(pairs[0]), { uk: '/osvita/osvita-a', en: '/en/education/osvita-a/' })
})

test('recovery and stories use the Ukrainian slug field; translated slugs are optional', () => {
  const ukRecovery = uk('file-name', { slug: 'uk-slug', category: 'Майндфулнес' })
  const [plain] = pairTranslations('recovery', [ukRecovery], [en('x', 'file-name', { category: 'Mindfulness' })], false)
  assert.equal(plain.ukPath, '/vidnovlennia/uk-slug')
  assert.equal(plain.enPath, '/en/recovery/uk-slug/')
  const [translated] = pairTranslations('recovery', [ukRecovery], [en('x', 'file-name', { slug: 'breathing', category: 'Mindfulness' })], false)
  assert.equal(translated.enPath, '/en/recovery/breathing/')
  assert.equal(translated.ukPath, '/vidnovlennia/uk-slug')
})

test('events and films keep their existing Ukrainian URL forms', () => {
  assert.equal(ukPathOf('events', uk('den-razom')), '/podii/den-razom')
  assert.equal(ukPathOf('films', uk('rozmova')), '/kinoterapiia/rozmova')
  assert.equal(enPathOf('films', en('t', 'rozmova', { slug: 'conversation' }), uk('rozmova')), '/en/film-therapy/conversation/')
  assert.equal(enPathOf('events', en('t', 'den-razom'), uk('den-razom')), '/en/events/den-razom/')
})

test('missing counterpart: unknown or absent translationOf fails the build', () => {
  assert.throws(() => pairTranslations('stories', [uk('a', { slug: 'a' })], [en('t', 'does-not-exist')], false), /missing Ukrainian entry "does-not-exist"/)
  assert.throws(() => pairTranslations('stories', [uk('a', { slug: 'a' })], [en('t', undefined)], false), /no translationOf/)
})

test('a typo in a draft English entry is still reported, not hidden by draft filtering', () => {
  assert.throws(() => pairTranslations('events', [uk('a')], [en('t', 'typo', { draft: true })], false), /missing Ukrainian entry "typo"/)
})

test('duplicate pairs fail: two English entries for one original, or two entries with one URL', () => {
  assert.throws(
    () => pairTranslations('events', [uk('a')], [en('t1', 'a'), en('t2', 'a')], false),
    /both translate "a"/,
  )
  assert.throws(
    () => pairTranslations('events', [uk('a'), uk('b')], [en('t1', 'a', { slug: 'same' }), en('t2', 'b', { slug: 'same' })], false),
    /share the URL \/en\/events\/same\//,
  )
  // An English slug equal to another entry's default slug is also a duplicate.
  assert.throws(
    () => pairTranslations('events', [uk('a'), uk('b')], [en('t1', 'a', { slug: 'b' }), en('t2', 'b')], false),
    /share the URL/,
  )
})

test('draft filtering: draft English entries are not paired, even next to a published original', () => {
  const pairs = pairTranslations('events', [uk('a'), uk('b')], [en('t1', 'a', { draft: true }), en('t2', 'b')], false)
  assert.deepEqual(pairs.map((p) => p.uk.id), ['b'])
  assert.equal(englishFor(pairs, 'a'), undefined)
})

test('a draft duplicate does not collide with the published translation', () => {
  const pairs = pairTranslations('events', [uk('a')], [en('t1', 'a'), en('t2', 'a', { draft: true })], false)
  assert.equal(pairs.length, 1)
  assert.equal(pairs[0].en.id, 't1')
})

test('demo filtering: demo entries appear only when explicitly enabled', () => {
  const ukDemo = uk('a', { demo: true })
  const enDemo = en('t', 'a', { demo: true })
  assert.equal(pairTranslations('events', [ukDemo], [enDemo], false).length, 0)
  assert.equal(pairTranslations('events', [ukDemo], [enDemo], true).length, 1)
  assert.equal(isVisible({ draft: true, demo: false }, true), false)
  assert.equal(isVisible({ draft: false, demo: true }, false), false)
})

test('a published translation of a hidden Ukrainian original fails instead of producing a one-sided pair', () => {
  assert.throws(() => pairTranslations('events', [uk('a', { draft: true })], [en('t', 'a')], false), /original "a" is not/)
  assert.throws(() => pairTranslations('events', [uk('a', { demo: true })], [en('t', 'a')], false), /original "a" is not/)
})

test('English category must be the faithful label of the original category', () => {
  const original = uk('a', { category: 'Навчання' })
  assert.equal(pairTranslations('education', [original], [en('t', 'a', { category: 'Learning' })], false).length, 1)
  assert.throws(() => pairTranslations('education', [original], [en('t', 'a', { category: 'Courses' })], false), /does not match/)
  assert.equal(ukCategoryOf('education', 'Learning'), 'Навчання')
  assert.equal(englishCategoryOf('recovery', 'Творче відновлення'), 'Creative recovery')
  assert.equal(ukCategoryOf('education', 'Навчання'), undefined)
})

test('no false hreflang: without a pair there are no alternates, and Ukrainian-only entries stay untranslated', () => {
  assert.deepEqual(alternatesOf(undefined), {})
  const ukEntries = [uk('a'), uk('b'), uk('c')]
  const pairs = pairTranslations('events', ukEntries, [en('t', 'b')], false)
  assert.equal(englishFor(pairs, 'a'), undefined)
  assert.deepEqual(alternatesOf(englishFor(pairs, 'a')), {})
  assert.deepEqual(untranslated(ukEntries, pairs).map((e) => e.id), ['a', 'c'])
  assert.deepEqual(Object.keys(alternatesOf(englishFor(pairs, 'b'))).sort(), ['en', 'uk'])
})

test('English view uses English text only and inherits facts and media from the original', () => {
  const ukEntry = uk('e', { title: 'Українська назва', description: 'Опис', category: 'Курси', provider: 'Провайдер', deadline: new Date('2099-01-01'), externalUrl: 'https://example.org/terms', image: '/uploads/x.webp', publishedDate: new Date('2026-10-12') })
  const enEntry = en('t', 'e', { title: 'English title', description: 'Description', category: 'Courses', publishedDate: new Date('2026-10-12') })
  const view = buildArticleView('education', ukEntry, enEntry, new Date('2026-12-24'))
  assert.equal(view.title, 'English title')
  assert.equal(view.image, '/uploads/x.webp')
  assert.deepEqual(view.links, [{ label: 'Terms of participation', href: 'https://example.org/terms' }])
  assert.ok(view.facts.includes('Apply by 1 January 2099'))
  // The Ukrainian provider is not shown as English text.
  assert.ok(!JSON.stringify(view).includes('Провайдер'))
  const expired = buildArticleView('education', ukEntry, enEntry, new Date('2100-01-01'))
  assert.deepEqual(expired.links, [])
})

test('route map: every page has both languages, paths are distinct and never fall back to the other language', () => {
  const english = new Set()
  for (const key of routeKeys) {
    assert.ok(hasRoute('uk', key) && hasRoute('en', key), key)
    assert.equal(linkTo('en', key).fallback, false, key)
    assert.deepEqual(Object.keys(alternatesFor(key)).sort(), ['en', 'uk'])
    const path = routePath('en', key)
    assert.ok(path.startsWith('/en/'), path)
    assert.ok(!english.has(path), 'duplicate ' + path)
    english.add(path)
  }
  assert.equal(routePath('uk', 'recovery'), '/vidnovlennia')
  assert.equal(routePath('uk', 'events'), '/podii/')
  assert.deepEqual(alternatesFor(undefined), {})
})

test('English education article keeps its metadata and points to a real Ukrainian original', async () => {
  const source = await readFile(new URL('src/content/en/education/education-after-injury.md', root), 'utf8')
  // Check the published entry without a private draft fixture; editors may update its prose.
  assert.ok(source.split(/\r?\n---\r?\n/)[1]?.trim(), 'published article must have content')
  const front = (text) => Object.fromEntries(text.split(/\r?\n---/)[0].split(/\r?\n/).slice(1).map((line) => [line.slice(0, line.indexOf(':')), line.slice(line.indexOf(':') + 1).trim()]))
  const meta = front(source)
  assert.equal(meta.translationOf, 'osvita-pislia-poranennia-mozhlyvosti-veteraniv')
  assert.equal(meta.draft, 'false')
  assert.equal(meta.demo, 'false')
  // The Ukrainian entry id is its file name; the original must exist and keep its category.
  const ukSource = await readFile(new URL(`src/content/education/${meta.translationOf}.md`, root), 'utf8')
  assert.equal(front(ukSource).category, ukCategoryOf('education', meta.category))
  await access(new URL('public' + source.match(/\]\((\/uploads\/education\/[^)]+)\)/)[1], root))
})

// ---------------------------------------------------------------------------------------------
// Stage 3: homepage selection, embeds, related materials, internal links
// ---------------------------------------------------------------------------------------------

const withDate = (id, date, extra = {}) => uk(id, { date: new Date(date), ...extra })
const pairsOf = (kind, ukEntries, ids) => pairTranslations(kind, ukEntries, ids.map((id) => en('en-' + id, id)), false)

test('English homepage recovery follows the Ukrainian order, keeps only translations and the limit of three', () => {
  const ukEntries = ['a', 'b', 'c', 'd', 'e'].map((id) => uk(id))
  const pairs = pairsOf('recovery', ukEntries, ['e', 'b', 'd', 'a'])
  assert.deepEqual(homePairs('recovery', ukEntries, pairs).map((p) => p.uk.id), ['a', 'b', 'd'])
  assert.deepEqual(homePairs('recovery', ukEntries, []), [], 'no translation: the section is empty and must be hidden')
})

test('English homepage stories: all translations in Ukrainian order, no invented entries', () => {
  const ukEntries = ['a', 'b', 'c', 'd'].map((id) => uk(id))
  const pairs = pairsOf('stories', ukEntries, ['d', 'a'])
  assert.deepEqual(homePairs('stories', ukEntries, pairs).map((p) => p.uk.id), ['a', 'd'])
})

test('English homepage events: three latest by the original date, translated only, input not mutated', () => {
  const ukEntries = [
    withDate('old', '2026-01-01'), withDate('mid', '2026-06-01'), withDate('new', '2026-10-01'),
    withDate('newest', '2026-12-01'), withDate('untranslated', '2026-12-20'),
  ]
  const pairs = pairsOf('events', ukEntries, ['old', 'mid', 'new', 'newest'])
  const before = pairs.map((p) => p.uk.id)
  assert.deepEqual(homePairs('events', ukEntries, pairs).map((p) => p.uk.id), ['newest', 'new', 'mid'])
  assert.deepEqual(pairs.map((p) => p.uk.id), before)
  assert.deepEqual(homePairs('events', ukEntries, pairsOf('events', ukEntries, ['old'])).map((p) => p.uk.id), ['old'])
  assert.deepEqual(homePairs('events', ukEntries, []), [])
})

test('videos: a valid YouTube URL of the original becomes an embeddable item with English titles', () => {
  const url = 'https://www.youtube.com/watch?v=JWTZF3lM4PM'
  const films = buildArticleView(
    'films',
    uk('f', { videos: [{ url }, { url: 'https://youtu.be/aZUTd7QV3dU' }] }),
    en('t', 'f', { title: 'Donbas Syndrome', videos: [{ title: 'First' }] }),
  )
  assert.deepEqual(films.videos.map((v) => v.embed), [true, true])
  assert.equal(films.videos[0].title, 'Series 1 — First: Donbas Syndrome')
  assert.equal(films.videos[1].title, 'Series 2: Donbas Syndrome')
  assert.equal(films.videos[0].href, url)
  const story = buildArticleView('stories', uk('s', { videos: [{ url }] }), en('t', 's', { title: 'Story' }))
  assert.equal(story.videos[0].title, 'Story')
  const many = buildArticleView('stories', uk('s', { videos: [{ url }, { url }] }), en('t', 's', { title: 'Story' }))
  assert.deepEqual(many.videos.map((v) => v.title), ['Story — video 1', 'Story — video 2'])
  const recovery = buildArticleView('recovery', uk('r', { video: url }), en('t', 'r', { title: 'Material' }))
  assert.equal(recovery.videos[0].embed, true)
  // Anything that is not a plain YouTube watch/share URL is never embedded.
  const other = buildArticleView('recovery', uk('r', { video: '/uploads/recovery/clip.mp4' }), en('t', 'r', { title: 'Material' }))
  assert.equal(other.videos[0].embed, false)
  const hostile = buildArticleView('recovery', uk('r', { video: 'https://evil.example/watch?v=JWTZF3lM4PM' }), en('t', 'r', { title: 'M' }))
  assert.equal(hostile.videos[0].embed, false)
  assert.equal(buildArticleView('recovery', uk('r'), en('t', 'r', { title: 'M' })).videos.length, 0)
})

test('related materials: English counterpart when published, otherwise the Ukrainian original; hidden originals dropped', () => {
  const ukRecovery = [uk('a', { slug: 'a-slug' }), uk('b', { slug: 'b-slug' })]
  const pairs = pairTranslations('recovery', ukRecovery, [en('en-a', 'a', { title: 'Material A', slug: 'material-a' })], false)
  const found = resolveRelated('recovery', ['a', 'b', 'hidden'], ukRecovery, pairs)
  assert.deepEqual(found.map((item) => item.fallback), [false, true])
  assert.equal(found[0].href, '/en/recovery/material-a/')
  assert.equal(found[0].title, 'Material A')
  assert.equal(found[1].href, '/vidnovlennia/b-slug')
  assert.deepEqual(resolveRelated('recovery', [], ukRecovery, pairs), [])
})

test('internal links resolve only through explicit known paths', () => {
  const ukRecovery = [uk('a', { slug: 'a-slug' })]
  const pairs = pairTranslations('recovery', ukRecovery, [en('en-a', 'a', { slug: 'material-a' })], false)
  const map = buildLinkMap(pairs)
  assert.equal(translateHref('/vidnovlennia/a-slug/', map), '/en/recovery/material-a/')
  assert.equal(translateHref('/vidnovlennia/a-slug', map), '/en/recovery/material-a/')
  assert.equal(translateHref('/vidnovlennia/a-slug/#video', map), '/en/recovery/material-a/#video')
  assert.equal(translateHref('/vidnovlennia/a-slug?x=1', map), '/en/recovery/material-a/?x=1')
  // Site pages from the route map.
  assert.equal(translateHref('/vidnovlennia/', map), '/en/recovery/')
  assert.equal(translateHref('/podii/', map), '/en/events/')
  assert.equal(translateHref('/pro-nas', map), '/en/about/')
  assert.equal(translateHref('/', map), '/en/')
  // Unknown, partial, foreign and unsafe values stay untouched.
  for (const value of ['/vidnovlennia/other/', '/vidnovlennia/a-slug/extra', '/vidnovlennia/a-sl', 'https://example.org/vidnovlennia/a-slug/', '//evil.example/vidnovlennia/', '#anchor', '', '/constructor', '/__proto__', '/vidnovlennia\\a-slug']) {
    assert.equal(translateHref(value, map), value, value)
  }
})

test('the Ukrainian round-table page and the English helper use the same approved event and video', async () => {
  const page = await readFile(new URL('src/pages/podii/[...id].astro', root), 'utf8')
  assert.ok(page.includes(`'${roundTableEvent.id}'`))
  assert.ok(page.includes(`'${roundTableEvent.videoUrl}'`))
})

test('English pages never claim audio language or subtitles beyond a cautious note', async () => {
  const copy = await readFile(new URL('src/i18n/en-content.ts', root), 'utf8')
  assert.match(copy, /may be in Ukrainian/)
  assert.ok(!/subtitle/i.test(copy))
  const component = await readFile(new URL('src/components/EnglishPublication.astro', root), 'utf8')
  assert.ok(!/subtitle/i.test(component))
  assert.ok(component.includes('<YouTubeVideo'), 'English articles reuse the shared trusted player component')
  assert.ok(!/<iframe/i.test(component), 'no hand-written iframe')
})

test('layout keeps noindex and the Ukrainian default metadata handling', async () => {
  const layout = await readFile(new URL('src/layouts/DefaultLayout.astro', root), 'utf8')
  assert.ok(layout.includes('noindex={true}') && layout.includes('nofollow={true}'))
})

// ---------------------------------------------------------------------------------------------
// HTTP headers: Ukrainian rules exact, English rules narrow
// ---------------------------------------------------------------------------------------------

const parseHeaders = (text) => {
  const rules = new Map()
  let current
  for (const line of text.replace(/\r\n/g, '\n').split('\n')) {
    if (!line.trim() || line.startsWith('#')) continue
    if (!/^\s/.test(line)) {
      current = { detach: false, lines: [] }
      rules.set(line.trim(), current)
    } else if (line.trim() === '! Content-Security-Policy') current.detach = true
    else current.lines.push(line.trim())
  }
  return rules
}
const matchesPattern = (pattern, path) =>
  new RegExp('^' + pattern.split('*').map((part) => part.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*') + '$').test(path)
const cspOf = (rule) => rule.lines.find((line) => line.startsWith('Content-Security-Policy: '))?.slice('Content-Security-Policy: '.length)
const baseCsp = "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"
const thumbCsp = baseCsp.replace("img-src 'self' data:", "img-src 'self' data: https://i.ytimg.com")
const player = '; frame-src https://www.youtube-nocookie.com'

test('Ukrainian header rules are exactly as before', async () => {
  const rules = parseHeaders(await readFile(new URL('public/_headers', root), 'utf8'))
  const star = rules.get('/*')
  assert.deepEqual(star.lines.slice(0, 4), [
    'X-Content-Type-Options: nosniff',
    'Referrer-Policy: no-referrer',
    'X-Frame-Options: DENY',
    'Permissions-Policy: camera=(), microphone=(), geolocation=()',
  ])
  assert.equal(cspOf(star), baseCsp)
  assert.equal(cspOf(rules.get('/')), thumbCsp)
  for (const path of ['/kinoterapiia/*', '/vidnovlennia/*', '/istorii/*']) {
    assert.equal(cspOf(rules.get(path)), thumbCsp + player, path)
    assert.ok(rules.get(path).detach, path)
  }
  assert.equal(cspOf(rules.get('/podii/rosiisko-ukrainska-viina-noetychnyi-vybir/*')), baseCsp + player)
  assert.deepEqual(rules.get('/admin/*').lines, ['X-Robots-Tag: noindex, nofollow', 'Cache-Control: no-store'])
})

test('English header rules are narrow: trusted player only on article routes that need it', async () => {
  const rules = parseHeaders(await readFile(new URL('public/_headers', root), 'utf8'))
  const english = [...rules.keys()].filter((pattern) => pattern.startsWith('/en'))
  assert.deepEqual(english.sort(), [
    '/en/',
    '/en/events/noetic-choice-roundtable/*',
    '/en/film-therapy/*',
    '/en/recovery/*',
    '/en/stories/*',
  ])
  assert.equal(cspOf(rules.get('/en/')), thumbCsp, 'homepage: thumbnail host, no player')
  for (const pattern of english.filter((item) => item !== '/en/')) {
    assert.equal(cspOf(rules.get(pattern)), (pattern.startsWith('/en/events/') ? baseCsp : thumbCsp) + player, pattern)
  }
  for (const pattern of english) {
    assert.ok(rules.get(pattern).detach, pattern + ' must replace, not add to, the default policy')
    assert.ok(!/unsafe|\*\s*;|frame-src[^;]*\*|script-src[^;]*https/.test(cspOf(rules.get(pattern))), pattern)
  }
  const matching = (path) => [...rules.keys()].filter((pattern) => pattern !== '/*' && matchesPattern(pattern, path))
  for (const path of [
    '/en/recovery/ptashka-creative-workshop/',
    '/en/stories/memoria-13/',
    '/en/film-therapy/donbas-syndrome/',
    '/en/events/noetic-choice-roundtable/',
  ]) assert.equal(matching(path).filter((pattern) => pattern.startsWith('/en')).length, 1, path)
  assert.deepEqual(matching('/en/'), ['/en/'].filter((p) => p), 'the English homepage matches only its own rule')
  // Unrelated English routes (and the Ukrainian ones, which have their own rules) stay on the strict default.
  for (const path of [
    '/en/about/', '/en/education/', '/en/education/education-after-injury/',
    '/en/events/', '/en/events/a-day-together/', '/en/volunteer/', '/en/contact/', '/en/get-help/',
    '/en/support-us/', '/en/charter/', '/en/privacy/', '/en/personal-data/', '/en/recovery-other/', '/en/other/',
  ]) assert.deepEqual(matching(path), [], path)
})

test('the English round-table header path follows the real English URL when that translation exists', async () => {
  const { readdir } = await import('node:fs/promises')
  const headers = await readFile(new URL('public/_headers', root), 'utf8')
  const dir = new URL('src/content/en/events/', root)
  for (const name of (await readdir(dir)).filter((file) => file.endsWith('.md'))) {
    const text = await readFile(new URL(name, dir), 'utf8')
    const head = text.replace(/\r\n/g, '\n').split('\n---')[0]
    if (!new RegExp(`^translationOf:\\s*['"]?${roundTableEvent.id}['"]?\\s*$`, 'm').test(head)) continue
    const slug = head.match(/^slug:\s*['"]?([a-z0-9-]+)['"]?\s*$/m)?.[1] ?? roundTableEvent.id
    assert.ok(headers.includes(`/en/events/${slug}/*`), `add a header rule for /en/events/${slug}/*`)
  }
})

test('English publication and update dates come from the Ukrainian original, not duplicate fields', () => {
  const original = uk('original', { publishedDate: new Date('2026-12-24'), updatedDate: new Date('2026-12-25'), category: 'Психоедукація' })
  const translated = en('translation', 'original', { title: 'Title', category: 'Psychoeducation', publishedDate: new Date('1904-02-20'), updatedDate: new Date('1904-02-20') })
  const view = buildArticleView('recovery', original, translated)
  assert.equal(view.published.iso, '2026-12-24T00:00:00.000Z')
  assert.ok(view.facts.includes('Updated: 25 December 2026'))
  const fresh = buildArticleView('recovery', original, en('new', 'original', { title: 'New', category: 'Psychoeducation' }))
  assert.deepEqual(fresh.published, view.published)
})
