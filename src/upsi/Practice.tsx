import { useEffect, useState } from 'react'
import type { DateTime } from 'luxon'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronRight, Clock3, Trash2, Zap } from 'lucide-react'
import { links, subjects } from './curriculum'
import { questions, type Question } from './questions'
import { clock, dayKey, mix, mixedDrill, mockResult, reviewQueue, todayInIndia, type Desk } from './study'

function Choices({ question, choice, reveal, choose }: {
  question: Question; choice?: number; reveal: boolean; choose: (index: number) => void
}) {
  return <div lang={question.subject === 'hindi' ? 'hi' : 'en'}>
    <h3 className="prompt">{question.prompt}</h3>
    <div className="choices">
      {question.choices.map((option, i) => {
        const selected = choice === i
        const state = reveal ? (i === question.answer ? 'right' : selected ? 'wrong' : '') : selected ? 'selected' : ''
        return <button className={state} key={option} disabled={reveal} aria-pressed={selected} onClick={() => choose(i)}>
          <span>{'ABCD'[i]}</span>{option}{state === 'right' && <Check size={17} />}
        </button>
      })}
    </div>
    {reveal && <p className="feedback" role="status"><strong lang="en">{choice === question.answer ? 'Correct. ' : `Answer: ${'ABCD'[question.answer]}. `}</strong>{question.explanation}</p>}
  </div>
}

export function DailyQuestion({ desk, date }: { desk: Desk; date: DateTime }) {
  const { progress, update } = desk
  const key = dayKey(date)
  const question = questions[(Math.floor(date.toMillis() / 86_400_000) * 13) % questions.length]
  const choice = progress.daily?.date === key && progress.daily.id === question.id ? progress.daily.choice : undefined
  return <section className="card challenge">
    <div className="row">
      <h2><Zap size={21} fill="#edb54e" stroke="#d29529" />Daily question</h2>
      <span className={`tag ${question.subject}`}>{subjects.find(s => s.id === question.subject)?.name}</span>
    </div>
    <Choices question={question} choice={choice} reveal={choice !== undefined} choose={answer => update({
      daily: { date: key, choice: answer, id: question.id },
      missed: reviewQueue(progress.missed, [question], { [question.id]: answer }),
    })} />
    {choice !== undefined && <a className="text-link" href="#practice">More practice <ArrowRight /></a>}
  </section>
}

function useRemaining(deadline: number | null) {
  const [time, setTime] = useState(Date.now)
  useEffect(() => {
    if (!deadline) return
    const interval = setInterval(() => setTime(Date.now()), 500)
    return () => clearInterval(interval)
  }, [deadline])
  return deadline ? Math.max(0, Math.ceil((deadline - time) / 1000)) : 0
}

export function Drill({ desk, mode }: { desk: Desk; mode: string }) {
  const { progress, update } = desk
  const subject = subjects.find(s => `drill-${s.id}` === mode)
  const review = mode === 'drill-review'
  const [set] = useState(() => {
    if (review) return mix(questions.filter(q => progress.missed.includes(q.id)))
    if (subject) return mix(questions.filter(q => q.subject === subject.id))
    return mixedDrill()
  })
  const [deadline] = useState(() => Date.now() + set.length * 45_000)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [index, select] = useState(0)
  const [finished, finish] = useState(false)
  const remaining = useRemaining(finished ? null : deadline)
  const correct = set.filter(q => answers[q.id] === q.answer).length
  const current = set[index]

  useEffect(() => {
    if (finished || remaining > 0 || !set.length) return
    update({ missed: reviewQueue(progress.missed, set, answers) })
    finish(true)
  }, [remaining, finished, update, progress.missed, set, answers])

  if (!current) return <section className="card">No mistakes waiting. <a href="#practice" className="text-link">Choose a drill <ArrowRight /></a></section>
  if (finished) return <div className="narrow">
    <div className="page-head">
      <div className="eyebrow">{Object.keys(answers).length} answered · {set.length - Object.keys(answers).length} skipped</div>
      <h1>{correct} / {set.length} correct</h1>
      <p>{correct === set.length ? 'Every answer was correct.' : 'Wrong and skipped questions are saved for review. Get them right on a later attempt to clear them.'}</p>
      <a href="#practice" className="text-link">Back to practice <ArrowRight /></a>
    </div>
    {set.map((q, i) => <section className="card solution" key={q.id}>
      <small>{i + 1} · {answers[q.id] === q.answer ? 'Correct' : `Your answer: ${q.choices[answers[q.id]] ?? 'Skipped'}`}</small>
      <div lang={q.subject === 'hindi' ? 'hi' : 'en'}>
        <h3>{q.prompt}</h3><strong>{'ABCD'[q.answer]}. {q.choices[q.answer]}</strong><p>{q.explanation}</p>
      </div>
    </section>)}
    <a href="#practice" className="btn primary">Back to practice <ArrowRight /></a>
  </div>

  return <div className="narrow">
    <div className="page-head">
      <div className="eyebrow">{subject?.name ?? (review ? 'Mistake review' : 'Mixed practice')}</div>
      <h1>{review ? 'Retry mistakes' : subject ? 'Section drill' : 'Daily drill'}</h1>
      <p>45 seconds per question on average. Review answers after submission. Leaving ends this attempt.</p>
    </div>
    <section className="card quiz">
      <div className="row"><strong>Question {index + 1} of {set.length}</strong><span className="timer"><Clock3 size={18} /> {clock(remaining)}</span></div>
      <Choices key={current.id} question={current} choice={answers[current.id]} reveal={false} choose={i => {
        if (Date.now() < deadline) setAnswers({ ...answers, [current.id]: i })
      }} />
      <div className="buttons">
        <button className="btn" disabled={!index} onClick={() => select(index - 1)}><ArrowLeft /> Back</button>
        {index + 1 < set.length
          ? <button className="btn primary" onClick={() => select(index + 1)}>{answers[current.id] === undefined ? 'Skip' : 'Next'} <ArrowRight /></button>
          : <button className="btn primary" onClick={() => {
            update({ missed: reviewQueue(progress.missed, set, answers) })
            finish(true)
          }}>Submit ({Object.keys(answers).length}/{set.length})</button>}
      </div>
    </section>
  </div>
}

export function Practice({ desk }: { desk: Desk }) {
  const { missed, mocks } = desk.progress
  const latest = mocks[0] && mockResult(mocks[0].counts)
  return <>
    <div className="page-head"><div className="eyebrow">Timed practice</div><h1>Practice room</h1>
      <p>Start with a short drill, then review the reasoning behind each answer. The {questions.length} original questions here are practice items, not board questions.</p>
    </div>
    <div className="grid">
      <section className="card"><h2>Daily drill</h2><p>8 questions · 6 minutes · Two from each section</p>
        <div className="buttons"><a href="#drill" className="btn primary">Start drill <ArrowRight /></a>
          {missed.length > 0 ? <a className="text-link" href="#drill-review">Retry mistakes ({missed.length}) <ArrowRight /></a> : <small>No pending mistakes</small>}
        </div>
      </section>
      <section className="card"><h2>Full mock tracker</h2><p>{latest
        ? `Last mock: ${latest.score}/400 · Focus next: ${latest.weakest.name}`
        : 'Use a past paper with a 120-minute timer. Log your section scores.'}</p>
        <a href="#mock" className="btn">Open tracker <ArrowRight /></a>
      </section>
    </div>
    <h2 className="section-title">Section drills</h2>
    <div className="grid">{subjects.map(s => {
      const count = questions.filter(q => q.subject === s.id).length
      return <a key={s.id} className="card row" href={`#drill-${s.id}`}>
        <span><strong>{s.name}</strong><small>{count} questions · {count * 0.75} minutes</small></span><ChevronRight size={20} />
      </a>
    })}</div>
  </>
}

function PaperTimer() {
  const [end, setEnd] = useState<number | null>(null)
  const remaining = useRemaining(end)
  return <div className="row paper-timer">
    <strong className="timer" role="timer"><Clock3 size={22} />{end ? clock(Math.min(remaining, 7200)) : '120:00'}</strong>
    {end && !remaining && <strong role="status">Time’s up</strong>}
    <button className="btn" onClick={() => setEnd(end ? null : Date.now() + 7_200_000)}>{end ? 'Reset timer' : 'Start timer'}</button>
  </div>
}

export function MockPaper({ desk }: { desk: Desk }) {
  const { progress, update } = desk
  return <div className="narrow">
    <div className="page-head"><div className="eyebrow">Full mock tracker</div><h1>Paper practice</h1>
      <p>Use your own 160-question paper or open the unofficial reconstruction below. Follow the paper’s instructions, use a separate answer sheet and keep this timer tab open.</p>
      <a className="text-link" href={links.paper} target="_blank" rel="noreferrer">March 2026 paper · ExamAbhyas <ArrowUpRight /></a>
    </div>
    <section className="card">
      <PaperTimer />
      <h2>Log correct answers</h2>
      <p>Enter 0–40 per section. Raw practice score = correct × 2.5, assuming all questions stand. No normalization or rank prediction.</p>
      <form onSubmit={event => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        const counts = subjects.map(s => Number(data.get(s.id)))
        update({ mocks: [{ date: dayKey(todayInIndia()), counts }, ...progress.mocks] })
        event.currentTarget.reset()
      }}>
        <div className="fields">{subjects.map(s => <label key={s.id}>{s.name}
          <input type="number" name={s.id} required min="0" max="40" step="1" inputMode="numeric" />
        </label>)}</div>
        <button className="btn primary">Save mock <Check /></button>
      </form>
    </section>
    <h2 className="section-title">Mock history</h2>
    <a className="text-link" href="#cards">Turn mistakes into flashcards <ArrowRight /></a>
    {!progress.mocks.length && <p>Save your first paper to see section gaps and progress toward 380/400.</p>}
    <div aria-live="polite">{progress.mocks.map(({ date, counts }, i) => {
      const { score, gap, weakest, clearsMinimums } = mockResult(counts)
      return <section className="card solution" key={i}>
        <div className="row"><h2>{score} / 400</h2><small>{date}</small>
          <button className="icon-btn" aria-label={`Delete mock ${date}, ${score} points`} onClick={() => {
            if (window.confirm('Remove this mock result?')) update({ mocks: progress.mocks.filter((_, j) => j !== i) })
          }}><Trash2 size={17} /></button>
        </div>
        <p>{subjects.map((s, j) => `${s.name}: ${counts[j]}/40`).join(' · ')}</p>
        <p>{clearsMinimums ? 'Both raw minimums met.' : 'Below a raw minimum: 14 per section and 80 overall.'} {gap
          ? `${gap} more correct to reach the 380 practice goal.` : '380 practice goal reached.'}</p>
        {score < 400 && <a className="text-link" href={`#drill-${weakest.id}`}>Practise {weakest.name} <ArrowRight /></a>}
      </section>
    })}</div>
  </div>
}
