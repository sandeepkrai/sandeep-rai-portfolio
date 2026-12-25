import { useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { links, subjects } from './curriculum'
import { clock, runStandards, toggle, type Desk } from './study'

export function ExamGuide() {
  return <>
    <div className="page-head">
      <div className="eyebrow">2026 direct recruitment · Civil Police</div>
      <h1>Exam guide</h1>
      <p>UP Police Sub-Inspector, notice 25/2026 dated 4 December 2026. Checked 25 December 2026. The notice leaves the test date for a later announcement.</p>
      <div className="buttons">
        <a className="btn primary" href={links.notice} target="_blank" rel="noreferrer">Official notice (PDF) <ArrowUpRight /></a>
        <a className="text-link" href={links.board} target="_blank" rel="noreferrer">Check for updates <ArrowUpRight /></a>
      </div>
    </div>
    <div className="grid">
      <section className="card">
        <h2>Before you apply</h2>
        <p>Application and fee window in the notice: <strong>5 December 2026 to 4 January 2027.</strong> Complete One Time Registration, submit the separate application, pay and save your receipt. Use the board’s own links.</p>
        <p>For Civil Police: graduation or recognized equivalent. The general age window is 21 to under 28 on 1 July 2026. Check eligibility, category relaxations and certificates in the notice before applying.</p>
        <p>Confirm that you’re reading the Civil Police entry. The SI Confidential and clerical recruitments have different requirements.</p>
      </section>
      <section className="card">
        <h2>Written exam</h2>
        <p>160 multiple-choice questions on OMR, 120 minutes, 400 marks. Each section has 40 questions worth 100 marks. Except General Hindi, questions are in Hindi and English.</p>
        <ol>{subjects.map(s => <li key={s.id}>{s.title}</li>)}</ol>
        <p>The minimum is <strong>35% in every section and 50% overall</strong>. Multiple shifts can involve normalization by section. See pp. 7–9 and the syllabus on pp. 28–29.</p>
      </section>
      <section className="card">
        <h2>Aim beyond the minimum</h2>
        <p>The 2025 Civil Police unreserved final cutoff was <strong>373.93936/400</strong> after normalization. This was the last selected score for that category, not the top score or a forecast.</p>
        <p>Try for <strong>380/400 raw</strong> on three unseen papers: 38 correct per section on average, or at most eight misses in total. Use this to spot weaknesses, not to estimate rank or selection.</p>
        <a className="text-link" href={links.result} target="_blank" rel="noreferrer">Board result · 14 July 2026 <ArrowUpRight /></a>
      </section>
      <section className="card">
        <h2>Practise the full 120 minutes</h2>
        <p>One starting split: 20 minutes for Hindi, 25 for law and GK, 35 for numerical ability, 30 for reasoning and 10 to check skipped items and OMR alignment.</p>
        <p>That’s 45 seconds per question on average, including review. Track how many marks each section costs you per minute. Adjust the split after each mock. Follow the latest answer-sheet instructions on exam day.</p>
        <a className="text-link" href="#mock">Track a full paper <ArrowRight /></a>
      </section>
    </div>
    <section className="card notice">
      <h2>After the paper</h2>
      <p>Check the board’s provisional key and objection window. Shortlisted candidates face document verification and physical standards, then a qualifying run. Written merit among those who qualify, subject to reservation rules and preferences, determines selection. Medical examination and character verification still apply.</p>
      <a className="text-link" href="#physical">Physical tests & document checklist <ArrowRight /></a>
    </section>
  </>
}

const documents = [
  'Application printout, fee receipt and current admit card',
  'Original photo ID and proof of date of birth',
  'Degree or equivalent and supporting marksheets',
  'Applicable domicile, reservation and relaxation certificates in the required format',
  'Check the call letter for copies, photos, reporting time and venue',
]

export function Physical({ desk }: { desk: Desk }) {
  const [index, setIndex] = useState(0)
  const [time, setTime] = useState('')
  const standard = runStandards[index]
  const validTime = /^\d{1,3}:[0-5]\d$/.test(time)
  const [minutes, seconds] = time.split(':').map(Number)
  const total = minutes * 60 + seconds
  const gap = standard.seconds - total
  return <>
    <div className="page-head">
      <div className="eyebrow">Document verification · PST · PET</div>
      <h1>Physical test</h1>
      <p>Train alongside your written preparation. These are qualifying standards, not extra marks. Confirm the rules in your call letter.</p>
      <a className="text-link" href={`${links.notice}#page=10`} target="_blank" rel="noreferrer">Official standards · pp. 10–13 <ArrowUpRight /></a>
    </div>
    <div className="grid">
      <section className="card">
        <h2>Run pace calculator</h2>
        <div className="buttons run-options">
          {runStandards.map((s, i) => <button key={s.label} className="btn" aria-pressed={i === index}
            onClick={() => { setIndex(i); setTime('') }}>{s.label} · {s.km} km</button>)}
        </div>
        <h3>{standard.km} km within {standard.seconds / 60} minutes</h3>
        <p>{standard.laps} laps of 400 m at {clock(standard.seconds / standard.laps)} per lap, or {clock(standard.seconds / standard.km)} per km.</p>
        <label>Your {standard.km} km time (mm:ss)
          <input placeholder="mm:ss" value={time} onChange={e => setTime(e.target.value)} maxLength={6} />
        </label>
        <p role="status">{time && (!validTime || total <= 0 ? 'Enter a positive time, for example 25:30.'
          : gap === 0 ? 'Exactly at the time limit.' : `${clock(Math.abs(gap))} ${gap > 0 ? 'inside' : 'over'} the time limit.`)}</p>
      </section>
      <section className="card">
        <h2>Physical standards</h2>
        <h3>Men</h3>
        <p>General, OBC and SC: minimum height 168 cm, chest 79 cm unexpanded and 84 cm expanded. ST: 160 cm, chest 77 and 82 cm. Minimum expansion: 5 cm.</p>
        <h3>Women</h3>
        <p>General, OBC and SC: minimum height 152 cm. ST: 147 cm. Minimum weight: 40 kg.</p>
        <p>Check the board’s measurement and same-day objection procedure before attending.</p>
      </section>
      <section className="card">
        <h2>Build up gradually</h2>
        <p><strong>Weeks 1–4:</strong> Start with short, comfortable walk/run sessions on nonconsecutive days. Keep an easy conversational pace.</p>
        <p><strong>Weeks 5–8:</strong> Gradually extend easy running if comfortable. When ready, try a few measured laps with walking recovery.</p>
        <p><strong>Weeks 9–12:</strong> Rehearse the distance when ready, note split times and allow recovery. Reduce effort before the test.</p>
        <small>This is a suggested progression, not a required schedule. Stop for pain, dizziness or unusual breathlessness and seek medical advice.</small>
      </section>
      <section className="card">
        <h2>Document checklist</h2>
        <p>Planning aid only. The board’s current list takes priority. No uploads needed.</p>
        {documents.map(doc => <label className="doc" key={doc}>
          <input type="checkbox" checked={desk.progress.done.includes(doc)}
            onChange={() => desk.update({ done: toggle(desk.progress.done, doc) })} />{doc}
        </label>)}
      </section>
    </div>
  </>
}
