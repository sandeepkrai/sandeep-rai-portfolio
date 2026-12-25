import { useState } from 'react'
import type { DateTime } from 'luxon'
import { Check, ChevronDown, Trash2 } from 'lucide-react'
import { dayKey, reschedule, type Desk } from './study'

export default function Flashcards({ desk, date }: { desk: Desk; date: DateTime }) {
  const { cards } = desk.progress
  const [error, setError] = useState('')
  const due = cards.filter(card => card.due <= dayKey(date))
  const upcoming = cards.filter(card => card.due > dayKey(date)).sort((a, b) => a.due.localeCompare(b.due))

  return <div className="narrow">
    <div className="page-head"><div className="eyebrow">Personal revision</div>
      <h1>My flashcards</h1>
      <p>Turn a missed question or current event into a recall prompt. New cards return tomorrow. Correct recalls extend the gap to 3 days, then 7 days. Cards stay on this browser only.</p>
    </div>
    <form className="card flash-form" onSubmit={event => {
      event.preventDefault()
      const data = new FormData(event.currentTarget)
      const prompt = String(data.get('question')).trim()
      const answer = String(data.get('answer')).trim()
      if (!prompt || !answer) return setError('Add both a question and its answer.')
      if (cards.some(card => card.prompt === prompt)) return setError('That question is already in your deck.')
      const due = dayKey(date.plus({ days: 1 }))
      desk.update({ cards: [{ prompt, answer, due, step: 0 }, ...cards] })
      setError('')
      event.currentTarget.reset()
    }}>
      <label>Question<input name="question" maxLength={240} required /></label>
      <label>Answer or explanation<textarea name="answer" maxLength={1200} rows={3} required /></label>
      {error && <p role="alert">{error}</p>}
      <button className="btn primary">Add card <Check /></button>
    </form>
    <h2 className="section-title" aria-live="polite">Due today ({due.length})</h2>
    {!due.length && <p>No cards due. Open an upcoming card to preview it.</p>}
    {[due, upcoming].map((group, i) => group.length > 0 && <section key={i}>
      {i === 1 && <h2 className="section-title" aria-live="polite">Upcoming ({upcoming.length})</h2>}
      {group.map(card => <details key={card.prompt} className="card solution flashcard">
        <summary><span>{card.prompt}<small>Review: {card.due}</small></span><ChevronDown size={18} /></summary>
        <p>{card.answer}</p>
        <div className="buttons">
          {i === 0 && [false, true].map(recalled => <button key={String(recalled)} className="btn" onClick={() =>
            desk.update({ cards: cards.map(item => item === card ? reschedule(card, recalled, date) : item) })
          }>{recalled ? 'Remembered' : 'Try tomorrow'}</button>)}
          <button className="icon-btn" aria-label="Delete flashcard" onClick={() => {
            if (window.confirm('Delete this flashcard?')) desk.update({ cards: cards.filter(item => item !== card) })
          }}><Trash2 size={18} /></button>
        </div>
      </details>)}
    </section>)}
  </div>
}
