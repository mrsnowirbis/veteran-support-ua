import test from 'node:test'
import assert from 'node:assert/strict'
import { cp, mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { join, resolve, sep } from 'node:path'
import { splitEventVideoContent } from '../src/utils/event-video.ts'

const video = 'https://www.youtube.com/watch?v=kkHb6059XpE'

test('video placement survives changed labels, formatting and surrounding author text', () => {
  for (const marker of [
    '<p><a href="#video-recording">Нова назва посилання</a></p>',
    '<p><strong><a title="Запис" href=\'#video-recording\'><em>Редагований текст</em></a></strong></p>',
    '<p><a href="#video&#45;recording" rel="noopener">Інша назва</a></p>',
  ]) {
    const before = '<h2>Новий заголовок</h2><p>Редагований вступ.</p>', after = '<h2>Наступний розділ</h2><p>Інший абзац.</p>'
    assert.deepEqual(splitEventVideoContent(before + marker + after, video), [before, after])
  }
  const paragraph = '<p>Авторський текст <a href="#video-recording">переглянути відео</a> і продовження.</p>'
  assert.deepEqual(splitEventVideoContent(paragraph + '<p>Далі.</p>', video), [paragraph, '<p>Далі.</p>'])
  const image = '<p><a href="#video-recording">Запис</a><img src="/photo.webp" alt="Подія"></p>'
  assert.deepEqual(splitEventVideoContent(image + '<p>Далі.</p>', video), [image, '<p>Далі.</p>'])
})

test('removed or repeated placement links keep the player and preserve the article', () => {
  const introduction = '<p>Вступ.</p>', watchLink = '<p><strong><a href="https://youtu.be/kkHb6059XpE?si=shared">Повний запис</a></strong></p>', next = '<p>Продовження.</p>'
  assert.deepEqual(splitEventVideoContent(introduction + watchLink + next, video), [introduction + watchLink, next])
  assert.deepEqual(splitEventVideoContent(introduction + next, video), [introduction + next, ''])
  assert.deepEqual(splitEventVideoContent('', video), ['', ''])
  const marker = '<p><a href="#video-recording">Запис</a></p>'
  assert.deepEqual(splitEventVideoContent(introduction + marker + next + marker, video), [introduction, next + marker])
})

test('actual Astro build embeds one trusted player after Decap-style edits or removed markers', { timeout: 120000 }, async t => {
  const root = fileURLToPath(new URL('../', import.meta.url)), work = resolve(root, 'work')
  await mkdir(work, { recursive: true })
  const fixture = await mkdtemp(join(work, 'event-video-test-'))
  assert(resolve(fixture).startsWith(work + sep), 'Fixture must remain inside the ignored test workspace')
  t.after(() => rm(fixture, { recursive: true, force: true }))
  for (const name of ['src', 'astro.config.mjs', 'theme.config.ts', 'tsconfig.json', 'package.json']) {
    await cp(join(root, name), join(fixture, name), { recursive: true })
  }
  const articlePath = join(fixture, 'src/content/events/rosiisko-ukrainska-viina-noetychnyi-vybir.md')
  const original = await readFile(articlePath, 'utf8')
  const marker = '[Перейти до вбудованого відеоплеєра ↓](#video-recording)'
  assert(original.includes(marker))
  const variants = [
    original.replace('## Дивіться повний відеозапис зустрічі', '## Оновлений заголовок розділу')
      .replace(marker, '**[Нова назва відеопосилання](#video-recording)**')
      .replace('## Людина — більше, ніж її поранення', 'Доданий під час редагування абзац.\n\n## Людина — більше, ніж її поранення'),
    original.replace(marker, '').replace('**[Переглянути на YouTube](https://www.youtube.com/watch?v=kkHb6059XpE)**', 'Редагований вступ до відеозапису.'),
  ]
  for (const [index, content] of variants.entries()) {
    await writeFile(articlePath, content)
    const result = spawnSync(process.execPath, [join(root, 'node_modules/astro/bin/astro.mjs'), 'build'], {
      cwd: fixture, encoding: 'utf8', timeout: 50000,
      env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
    })
    assert.equal(result.status, 0, 'Edited article must build: ' + result.stdout + result.stderr)
    const html = await readFile(join(fixture, 'dist/podii/rosiisko-ukrainska-viina-noetychnyi-vybir/index.html'), 'utf8')
    assert.equal((html.match(/<iframe\b/g) ?? []).length, 1)
    assert(html.includes('https://www.youtube-nocookie.com/embed/kkHb6059XpE'))
    assert.equal((html.match(/id="video-recording"/g) ?? []).length, 1)
    assert(html.includes('frame-src https://www.youtube-nocookie.com'))
    assert(html.includes('Людина — більше, ніж її поранення'))
    assert(html.includes('Матеріал підготовлено за відеозаписом заходу від 17 липня 2026 року.'))
    if (index === 0) {
      assert(html.includes('Оновлений заголовок розділу')); assert(html.includes('Доданий під час редагування абзац.'))
      assert(!html.includes('Нова назва відеопосилання'))
    } else assert(html.includes('Редагований вступ до відеозапису.'))
  }
})
