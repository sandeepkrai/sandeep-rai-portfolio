import { DateTime } from 'luxon'
import { subjects, type Note, type Subject } from './curriculum'
import { questions, type Question } from './questions'

export const todayInIndia = () => DateTime.now().setZone('Asia/Kolkata').startOf('day')
export const dayKey = (day: DateTime) => day.toFormat('yyyy-MM-dd')

export const phases = [
  ['Build the basics', 'Read the note, work through its example and make five recall questions.'],
  ['Recall without notes', 'Answer your recall questions first. Check the note, then correct gaps in a different colour.'],
  ['Build speed', 'Try ten fresh questions on this topic in 7½ minutes. Rework slow answers without a timer.'],
  ['Repair weak areas', 'Revisit your error log. Explain the rule you missed, then solve a similar question.'],
  ['Practise under pressure', 'Use unseen paper questions. Mark answers on paper, tracking timing and row alignment.'],
  ['Rehearse & revise', 'Recall the key rules, revisit missed questions and protect sleep. Avoid starting new books.'],
]

type Task = { title: string; minutes: number } & (
  | { category: Subject; note: Note; action?: never }
  | { category: 'news'; note?: never; action?: never }
  | { category: 'physical' | 'practice' | 'review'; note?: never; action: 'physical' | 'drill' | 'mock' }
)

export function tasksFor(day: number): Task[] {
  const weekday = day % 7
  if (weekday === 6) return [
    { category: 'practice', title: 'Full paper under exam conditions', minutes: 120, action: 'mock' },
    { category: 'review', title: 'Log scores & classify errors', minutes: 30, action: 'mock' },
    { category: 'physical', title: 'Recovery & document check', minutes: 10, action: 'physical' },
  ]
  // Each fortnight has 12 study days, two different sections per day.
  const dayInCycle = (Math.floor(day / 7) % 2) * 6 + weekday
  const pair = dayInCycle % 2 === 0 ? [0, 2] : [1, 3]
  const topics = pair.map((index) => {
    const { id, notes } = subjects[index]
    const note = notes[Math.floor(dayInCycle / 2)]
    return { category: id, title: note[0], minutes: 30, note }
  })
  return [
    ...topics,
    { category: 'news', title: 'UP & national current affairs', minutes: 15 },
    weekday % 2 === 0
      ? { category: 'physical', title: 'Easy run or walk intervals', minutes: 20, action: 'physical' }
      : { category: 'practice', title: 'Mixed drill & error review', minutes: 15, action: 'drill' },
  ]
}

export const toggle = (items: string[], item: string) =>
  items.includes(item) ? items.filter(value => value !== item) : [...items, item]

export function mix(items: Question[]) {
  const shuffled = [...items]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const other = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[other]] = [shuffled[other], shuffled[i]]
  }
  return shuffled
}

export function mixedDrill() {
  return mix(subjects.flatMap(({ id }) => mix(questions.filter(q => q.subject === id)).slice(0, 2)))
}

export function reviewQueue(previous: string[], set: Question[], answers: Record<string, number>) {
  const missed = new Set(previous)
  for (const q of set) {
    if (answers[q.id] === q.answer) missed.delete(q.id)
    else missed.add(q.id)
  }
  return [...missed]
}

export function mockResult(counts: number[]) {
  const correct = counts.reduce((sum, value) => sum + value, 0)
  const weakest = counts.indexOf(Math.min(...counts))
  return {
    score: correct * 2.5,
    gap: Math.max(0, 152 - correct),
    clearsMinimums: correct >= 80 && counts.every(value => value >= 14),
    weakest: subjects[weakest],
  }
}

export const runStandards = [
  { label: 'Men', km: 4.8, laps: 12, seconds: 28 * 60 },
  { label: 'Women', km: 2.4, laps: 6, seconds: 16 * 60 },
]

export function clock(seconds: number) {
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}`
}

export type Flashcard = { prompt: string; answer: string; due: string; step: number }

export function reschedule(card: Flashcard, recalled: boolean, today: DateTime): Flashcard {
  const intervals = [1, 3, 7]
  const step = recalled ? Math.min(card.step + 1, intervals.length - 1) : 0
  return { ...card, step, due: dayKey(today.plus({ days: intervals[step] })) }
}

export type Progress = {
  start: string
  done: string[]
  saved: string[]
  missed: string[]
  mocks: { date: string; counts: number[] }[]
  daily?: { date: string; choice: number; id: string }
  cards: Flashcard[]
}

export type Desk = { progress: Progress; update: (changes: Partial<Progress>) => void }

const strings = (items: unknown) => Array.isArray(items) && items.every(value => typeof value === 'string')

export function isProgress(data: unknown): data is Progress {
  if (!data || typeof data !== 'object') return false
  const p = data as Partial<Progress>
  return typeof p.start === 'string' && DateTime.fromISO(p.start).isValid
    && strings(p.done) && strings(p.saved) && strings(p.missed)
    && (!p.daily || (typeof p.daily.date === 'string' && typeof p.daily.id === 'string' && Number.isInteger(p.daily.choice)
      && p.daily.choice >= 0 && p.daily.choice < 4))
    && Array.isArray(p.cards) && p.cards.every(card => card && typeof card.prompt === 'string'
      && typeof card.answer === 'string' && typeof card.due === 'string' && DateTime.fromISO(card.due).isValid
      && Number.isInteger(card.step) && card.step >= 0 && card.step <= 2)
    && Array.isArray(p.mocks) && p.mocks.every(mock => mock && typeof mock.date === 'string'
      && Array.isArray(mock.counts) && mock.counts.length === 4
      && mock.counts.every((n: unknown) => typeof n === 'number' && Number.isInteger(n) && n >= 0 && n <= 40))
}
