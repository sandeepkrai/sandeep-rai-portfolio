import { test } from 'node:test'
import assert from 'node:assert/strict'
import { DateTime } from 'luxon'
import { subjects } from './curriculum'
import { questions } from './questions'
import { isProgress, mixedDrill, mockResult, reschedule, reviewQueue, tasksFor } from './study'

test('a fortnight covers each topic once, with a paper every seventh day', () => {
  const days = Array.from({ length: 14 }, (_, i) => tasksFor(i))
  const topics = days.flat().flatMap(task => task.note ? [task.note[0]] : [])
  assert.deepEqual(topics.sort(), subjects.flatMap(s => s.notes.map(note => note[0])).sort())
  assert.deepEqual(days.map((tasks, i) => tasks.some(task => task.minutes === 120) ? i + 1 : 0).filter(Boolean), [7, 14])
})

test('mixed drills cover all sections equally without duplicates', () => {
  const drill = mixedDrill()
  assert.equal(new Set(drill.map(q => q.id)).size, 8)
  for (const s of subjects) assert.equal(drill.filter(q => q.subject === s.id).length, 2)
})

test('a retry clears correct answers, keeps unrelated mistakes and adds skipped answers once', () => {
  const [a, b, c, d] = questions
  const reviewed = reviewQueue([a.id, b.id, d.id], [a, b, c], { [a.id]: a.answer, [b.id]: (b.answer + 1) % 4 })
  assert.deepEqual(reviewed.sort(), [b.id, c.id, d.id].sort())
})

test('raw section and total minimums are independent of the stretch goal', () => {
  assert.equal(mockResult([13, 40, 40, 40]).clearsMinimums, false)
  assert.equal(mockResult([14, 20, 20, 25]).clearsMinimums, false)
  const boundary = mockResult([14, 20, 20, 26])
  assert.equal(boundary.clearsMinimums, true)
  assert.equal(boundary.score, 200)
  assert.equal(boundary.gap, 72)
  assert.equal(mockResult([38, 38, 38, 38]).gap, 0)
  assert.equal(mockResult([40, 40, 39, 40]).weakest.id, 'maths')
})

test('recalling a card spaces the next review, forgetting brings it back tomorrow', () => {
  const today = DateTime.fromISO('2026-12-31', { zone: 'Asia/Kolkata' })
  const card = { prompt: 'Example', answer: 'Solution', step: 0, due: '2026-12-31' }
  const next = reschedule(card, true, today)
  assert.equal(next.due, '2027-01-03')
  assert.equal(reschedule(next, true, today.plus({ days: 3 })).due, '2027-01-10')
  assert.equal(reschedule(next, false, today.plus({ days: 3 })).due, '2027-01-04')
})

test('stored scores must cover four sections with valid whole answer counts', () => {
  const saved = { start: '2026-12-25', done: [], saved: [], missed: [], cards: [] }
  for (const counts of [[20], [41, 23, 0, 40], [18, 19.5, 30, 40]]) {
    assert.equal(isProgress({ ...saved, mocks: [{ date: saved.start, counts }] }), false)
  }
  assert.equal(isProgress({ ...saved, mocks: [{ date: saved.start, counts: [0, 40, 20, 20] }] }), true)
})
