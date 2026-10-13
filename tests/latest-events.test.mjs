import test from 'node:test'
import assert from 'node:assert/strict'
import { latestEvents } from '../src/utils/events.ts'

const event = (id, date) => ({ id, data: { date: new Date(date) } })

test('latest events sort by event date, include future and past dates, and do not mutate input', () => {
  const entries = Object.freeze([
    event('older', '2020-03-10'),
    event('newest', '2099-01-02'),
    event('oldest', '2018-01-01'),
    event('recent', '2026-10-03'),
  ])
  const selected = latestEvents(entries)
  assert.deepEqual(selected.map(e => e.id), ['newest', 'recent', 'older'])
  assert.equal(new Set(selected.map(e => e.id)).size, 3)
  assert.deepEqual(entries.map(e => e.id), ['older', 'newest', 'oldest', 'recent'])
})

test('zero, one or two published entries produce no placeholder; larger collections are capped at three', () => {
  for (const count of [0, 1, 2, 3, 4, 6]) {
    const entries = Array.from({ length: count }, (_, i) => event('event-' + i, `2026-10-${String(i + 1).padStart(2, '0')}`))
    const selected = latestEvents(entries)
    assert.equal(selected.length, Math.min(count, 3))
    assert.deepEqual(selected.map(e => e.id), [...entries].reverse().slice(0, 3).map(e => e.id))
    assert(selected.every(e => entries.includes(e)))
  }
})
