import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { load } from 'js-yaml'
import { recoveryCategoriesEn, educationCategoriesEn } from '../src/i18n/categories.ts'

const root = new URL('../', import.meta.url)
const read = (path) => readFileSync(new URL(path, root), 'utf8')
const config = load(read('public/admin/config.yml'))
const get = (name) => config.collections.find((collection) => collection.name === name)
const kinds = ['events', 'stories', 'recovery', 'films', 'education']
const field = (collection, name) => collection.fields.find((item) => item.name === name)
const frontmatter = (path) => load(read(path).split(/^---\s*$/m)[1])

test('English CMS exposes exactly the five translation collections without changing the publishing workflow', () => {
  assert.equal(config.backend.open_authoring, true)
  assert.equal(config.backend.auth_scope, 'public_repo')
  assert.equal(config.backend.branch, 'main')
  assert.equal(config.publish_mode, 'editorial_workflow')
  assert.equal(config.local_backend, false)
  assert.equal(config.collections.length, 10)
  for (const kind of kinds) {
    const original = get(kind)
    const translated = get('en_' + kind)
    assert.equal(translated.folder, 'src/content/en/' + kind)
    assert.equal(translated.media_folder, original.media_folder)
    assert.equal(translated.public_folder, original.public_folder)
    assert.equal(translated.create, true)
    assert.equal(translated.delete, false)
    assert.equal(field(translated, 'draft').default, true)
    assert.equal(field(translated, 'demo').default, false)
    assert.equal(field(translated, 'slug').widget, 'hidden')
    assert.equal(field(translated, 'body').sanitize_preview, true)
    for (const date of ['publishedDate', 'updatedDate']) {
      const legacy = field(translated, date)
      if (legacy) {
        assert.equal(legacy.widget, 'hidden')
        assert.equal(legacy.required, false)
      }
    }
    const relation = field(translated, 'translationOf')
    assert.equal(relation.widget, 'relation')
    assert.equal(relation.collection, kind)
    assert.equal(relation.required, true)
    assert.equal(relation.multiple, false)
    assert.equal(relation.value_field, ['recovery', 'stories'].includes(kind) ? 'slug' : '{{slug}}')
    for (const shared of ['image', 'poster', 'video', 'audio', 'externalUrl', 'date', 'year', 'deadline', 'registrationUrl']) {
      assert.equal(field(translated, shared), undefined, kind + ': ' + shared)
    }
  }
  assert.deepEqual(field(get('en_recovery'), 'category').options, [...recoveryCategoriesEn])
  assert.deepEqual(field(get('en_education'), 'category').options, [...educationCategoriesEn])
  assert.deepEqual(field(get('en_films'), 'videos').fields.map((f) => f.name), ['title', 'description'])
})

test('Existing translations expose all their frontmatter in CMS and resolve original relation values', () => {
  for (const kind of kinds) {
    const collection = get('en_' + kind)
    const originalFolder = 'src/content/' + kind + '/'
    const translatedFolder = 'src/content/en/' + kind + '/'
    const ids = new Set(readdirSync(new URL(originalFolder, root)).filter((f) => f.endsWith('.md')).map((f) => {
      const original = frontmatter(originalFolder + f)
      return ['recovery', 'stories'].includes(kind) ? original.slug : f.slice(0, -3)
    }))
    for (const file of readdirSync(new URL(translatedFolder, root)).filter((f) => f.endsWith('.md'))) {
      const data = frontmatter(translatedFolder + file)
      assert.ok(ids.has(data.translationOf), file + ': orphaned relation')
      for (const key of Object.keys(data)) assert.ok(field(collection, key), file + ': missing field ' + key)
    }
  }
})

// Exercise the actual admin preSave listener with a minimal immutable-map-compatible fake.
class Data extends Map {
  set(key, value) { super.set(key, value); return this }
  delete(key) { super.delete(key); return this }
  update(key, fn) { this.set(key, fn(this.get(key))); return this }
}
test('CMS preSave keeps existing English URLs and cleans empty optional fields', async () => {
  let init, preSave
  const window = {
    CMS: { registerEventListener: ({ handler }) => { preSave = handler }, init() {} },
    addEventListener: (_, handler) => { init = handler },
  }
  runInNewContext(read('public/admin/admin.js'), {
    window, document: { getElementById: () => ({}) },
    fetch: async () => ({ ok: true, text: async () => read('public/admin/config.yml') }),
    location: { hostname: 'example.org', search: '' }, URLSearchParams,
    crypto: { randomUUID: () => '12345678-1234-1234-1234-123456789abc' },
  })
  await init()
  const input = new Data(Object.entries({
    title: 'Edited title', slug: 'original-english-slug', translationOf: 'uk-id',
    imageAlt: '', location: '', source: '', publishedDate: '', draft: false, demo: false,
    videos: [new Data([['title', 'Episode 1'], ['description', '']])],
  }))
  const saved = preSave({ entry: new Map([['data', input]]) })
  assert.equal(saved.get('slug'), 'original-english-slug')
  assert.equal(saved.get('translationOf'), 'uk-id')
  for (const optional of ['imageAlt', 'location', 'source', 'publishedDate']) assert.equal(saved.has(optional), false)
  assert.equal(saved.get('videos')[0].get('title'), 'Episode 1')
  assert.equal(saved.get('videos')[0].has('description'), false)
  const fresh = new Data([['title', 'New English article'], ['slug', ''], ['translationOf', 'other-uk-id'], ['draft', true]])
  assert.equal(preSave({ entry: new Map([['data', fresh]]) }).get('slug'), 'new-english-article-12345678')
  assert.equal(fresh.get('translationOf'), 'other-uk-id')
  assert.equal(fresh.get('draft'), true)
})
