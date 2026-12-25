import { useEffect, useState } from 'react'
import { DateTime } from 'luxon'
import {
  ArrowRight, ArrowUpRight, BookOpen, Bookmark, Check, ChevronDown, ChevronRight,
  ClipboardList, Clock3, Footprints, Languages, Layers3, ListChecks, Menu, Newspaper,
  Percent, Puzzle, Scale, Search, Timer, X,
} from 'lucide-react'
import { links, reading, subjects, type Note, type Subject } from './curriculum'
import { DailyQuestion, Drill, MockPaper, Practice } from './Practice'
import { ExamGuide, Physical } from './Guide'
import Flashcards from './Flashcards'
import {
  dayKey, isProgress, phases, tasksFor, todayInIndia, toggle, type Desk, type Progress,
} from './study'
import './upsi.css'

const storageKey = 'upsi:desk:v1'
const pages = [
  ['overview', 'Overview'], ['plan', 'Study plan'], ['practice', 'Practice'],
  ['library', 'Library'], ['physical', 'Physical test'],
]

const categories = {
  hindi: [Languages, 'General Hindi'], law: [Scale, 'Law & GK'], maths: [Percent, 'Numerical ability'],
  reasoning: [Puzzle, 'Reasoning'], news: [Newspaper, 'Current affairs'], physical: [Footprints, 'Physical test'],
  practice: [Timer, 'Practice'], review: [ListChecks, 'Review'],
} as const

function initialDesk() {
  const empty: Progress = { start: dayKey(todayInIndia()), done: [], saved: [], missed: [], mocks: [], cards: [] }
  try {
    const raw = localStorage.getItem(storageKey)
    if (!raw) return { data: empty, warning: '' }
    const data: unknown = JSON.parse(raw)
    if (isProgress(data)) return { data, warning: '' }
    return { data: empty, warning: 'Saved progress has an unexpected format. It has not been overwritten. Changes are temporary.' }
  } catch {
    return { data: empty, warning: 'Could not read saved progress. Changes will only last in this tab.' }
  }
}

function Header({ page, count }: { page: string; count: number }) {
  const [open, setOpen] = useState(false)
  const active = page.startsWith('drill') || page === 'mock' ? 'practice' : page === 'cards' ? 'library' : page
  return <header className="topbar" onKeyDown={event => { if (event.key === 'Escape') setOpen(false) }}>
    <div className="frame">
      <a className="brand" href="#overview" onClick={() => setOpen(false)}>
        <img src="/upsi-mark.svg" alt="" width="36" height="40" />UPSI <span>Prep</span>
      </a>
      <nav id="desk-nav" aria-label="Study desk" className={open ? 'open' : ''}>
        {pages.map(([id, title]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}
          aria-current={active === id ? 'page' : undefined}>{title}</a>)}
      </nav>
      <a href="#saved" className="saved-link" aria-current={page === 'saved' ? 'page' : undefined} onClick={() => setOpen(false)}>
        <Bookmark size={17} /> Saved{count > 0 && ` (${count})`}
      </a>
      <button className="menu icon-btn" aria-label="Toggle navigation" aria-controls="desk-nav"
        aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
  </header>
}

function Hero() {
  return <section className="hero">
    <div className="eyebrow"><span /> UP Police Sub-Inspector</div>
    <h1>UPSI 2026</h1>
    <div className="facts">
      <span><ClipboardList />160 questions</span><span><Layers3 />400 marks</span><span><Clock3 />120 minutes</span>
    </div>
    <div className="buttons">
      <a className="btn primary" href="#drill">Start daily drill <ArrowRight /></a>
      <a className="btn" href="#guide"><BookOpen /> Exam guide</a>
    </div>
  </section>
}

function CategoryIcon({ category }: { category: keyof typeof categories }) {
  const [Icon] = categories[category]
  return <span className={`category ${category}`} aria-hidden="true"><Icon size={22} /></span>
}

function StudyNote({ note, subject, desk }: { note: Note; subject: Subject; desk: Desk }) {
  const { progress, update } = desk
  const saved = progress.saved.includes(note[0])
  return <div className="note">
    <p lang={subject === 'hindi' ? 'hi' : 'en'}>{note[1]}</p>
    <p><strong>Try it: </strong><span lang={subject === 'hindi' ? 'hi' : 'en'}>{note[2]}</span></p>
    <div className="buttons">
      <a href={`#drill-${subject}`} className="text-link">Practise section <ArrowRight /></a>
      <button className="text-link" aria-pressed={saved} onClick={() => update({ saved: toggle(progress.saved, note[0]) })}>
        <Bookmark fill={saved ? 'currentColor' : 'none'} />{saved ? 'Saved' : 'Save note'}
      </button>
    </div>
  </div>
}

function TaskList({ desk, day, date, overview }: { desk: Desk; day: number; date: DateTime; overview?: boolean }) {
  const { progress, update } = desk
  const tasks = tasksFor(day)
  const keys = tasks.map(task => `${dayKey(date)}-${task.category}`)
  const completed = keys.filter(key => progress.done.includes(key)).length
  const [expanded, setExpanded] = useState('')
  return <section className="card task-panel">
    <div className="row">
      <h2>{overview ? 'Today’s plan' : date.toFormat('cccc, d LLL')}</h2>
      {overview ? <a href="#plan" className="text-link">Full plan <ArrowRight /></a> : <small>Day {day + 1}</small>}
    </div>
    <div className="completion">
      {overview && <span>{date.toFormat('ccc, d LLL')}</span>}
      <progress value={completed} max={tasks.length} aria-label="Daily tasks completed" />
      <span>{completed}/{tasks.length} done</span>
    </div>
    {tasks.map(({ category, title, minutes, note, action }, i) => {
      const id = keys[i]
      const done = progress.done.includes(id)
      const content = <>
        <CategoryIcon category={category} />
        <span className="task-copy"><strong lang={category === 'hindi' ? 'hi' : 'en'}>{title}</strong>
          <small>{categories[category][1]} <span>·</span> {minutes} min</small>
        </span>
        <ChevronRight className={expanded === id ? 'rotated' : ''} size={18} />
      </>
      return <div key={id} className="task">
        <div className={`task-line ${done ? 'done' : ''}`}>
          <label className="check">
            <input type="checkbox" checked={done} aria-label={`Complete: ${title}`}
              onChange={() => update({ done: toggle(progress.done, id) })} />
            <Check aria-hidden="true" size={14} />
          </label>
          {action ? <a className="task-info" href={`#${action}`}>{content}</a> :
            <button className="task-info" aria-expanded={expanded === id}
              onClick={() => setExpanded(expanded === id ? '' : id)}>{content}</button>}
        </div>
        {expanded === id && (note
          ? <StudyNote note={note} subject={category} desk={desk} />
          : <div className="note"><p>Choose one UP story and one national story. Turn each into a dated question. Answer yesterday’s questions before checking the news.</p>
            <div className="buttons"><a className="text-link" href={links.up} target="_blank" rel="noreferrer">UP government <ArrowUpRight /></a>
              <a className="text-link" href={links.news} target="_blank" rel="noreferrer">News on AIR <ArrowUpRight /></a>
              <a href="#cards" className="text-link">Make a flashcard <ArrowRight /></a></div>
          </div>)}
      </div>
    })}
  </section>
}

function Plan({ desk, today, date }: { desk: Desk; today: number; date: DateTime }) {
  const [day, select] = useState(today)
  const first = date.minus({ days: today })
  const week = Math.floor(day / 7)
  const [title, instruction] = phases[Math.floor(week / 2)]
  return <>
    <div className="page-head"><div className="eyebrow">Your 12-week cycle</div>
      <h1>Study plan</h1><p>Six study days and a weekly full paper. The cycle starts on your first visit and repeats every 12 weeks. It is not an official exam countdown.</p>
    </div>
    <section className="card week">
      <div className="row">
        <label>Week <select aria-label="Study week" value={week} onChange={e => select(Number(e.target.value) * 7)}>
          {Array.from({ length: 12 }, (_, i) => <option key={i} value={i}>{i + 1}</option>)}
        </select> of 12</label>
        <button className="text-link" onClick={() => select(today)}>Go to today <ArrowRight /></button>
      </div>
      <div className="days">
        {Array.from({ length: 7 }, (_, i) => {
          const index = week * 7 + i
          const date = first.plus({ days: index })
          return <button key={index} aria-pressed={index === day} onClick={() => select(index)}>
            {date.toFormat('ccc')}<b>{date.toFormat('d')}</b>
          </button>
        })}
      </div>
    </section>
    <div className="columns">
      <TaskList desk={desk} day={day} date={first.plus({ days: day })} />
      <aside className="card phase">
        <div className="eyebrow">Phase {Math.floor(week / 2) + 1} / 6</div><h2>{title}</h2><p>{instruction}</p>
        <h3>Review routine</h3><p>Reattempt mistakes after 1, 3 and 7 days. Separate a missing concept from a misread question, a slow calculation or an OMR slip.</p>
        <a className="text-link" href={links.evidence} target="_blank" rel="noreferrer">Why space out practice? <ArrowUpRight /></a>
      </aside>
    </div>
  </>
}

function Library({ desk, savedOnly }: { desk: Desk; savedOnly: boolean }) {
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const groups = subjects.filter(s => filter === 'all' || filter === s.id).map(s => ({
    ...s, notes: s.notes.filter(note => (!savedOnly || desk.progress.saved.includes(note[0]))
      && [...note, s.name, s.title].join(' ').toLowerCase().includes(query.trim().toLowerCase())),
  })).filter(s => s.notes.length)
  return <>
    <div className="page-head">
      <div className="eyebrow">{savedOnly ? 'Your bookmarks' : 'Syllabus & sources'}</div>
      <h1>{savedOnly ? 'Saved notes' : 'Study library'}</h1>
      <p>{savedOnly ? 'Notes you bookmarked on this browser.' : 'Each section has 40 questions worth 100 marks. Open a topic for a short lesson and a recall exercise.'}</p>
      <a className="btn" href="#cards"><Layers3 /> My flashcards ({desk.progress.cards.length}) <ArrowRight /></a>
    </div>
    <div className="filters">
      <label><Search size={18} /><input type="search" placeholder="Search notes" aria-label="Search notes" value={query} onChange={e => setQuery(e.target.value)} /></label>
      <select value={filter} onChange={e => setFilter(e.target.value)} aria-label="Filter by section">
        <option value="all">All sections</option>
        {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
    </div>
    {!groups.length && <div className="card">{savedOnly && !desk.progress.saved.length
      ? <>Open a lesson in the <a className="text-link" href="#library">study library</a> and choose “Save note”.</>
      : 'No notes match. Try a different search or section.'}</div>}
    <div className="grid">
      {groups.map(s => <section className="card subject" key={s.id}>
        <div className="section-heading"><CategoryIcon category={s.id} /><h2>{s.title}</h2></div>
        {s.notes.map(note => <details key={note[0]}>
          <summary><span lang={s.id === 'hindi' ? 'hi' : 'en'}>{note[0]}</span><ChevronDown size={18} /></summary>
          <StudyNote desk={desk} note={note} subject={s.id} />
        </details>)}
      </section>)}
    </div>
    {!savedOnly && <><h2 className="section-title">Reference shelf</h2>
      <div className="grid">{reading.map(([title, detail, url]) =>
        <a className="card row" href={url} key={url} target="_blank" rel="noreferrer">
          <span><strong>{title}</strong><small>{detail}</small></span><ArrowUpRight size={19} />
        </a>)}</div></>}
  </>
}

export default function StudyDesk() {
  const [page, setPage] = useState(() => location.hash.slice(1) || 'overview')
  const [date, setDate] = useState(todayInIndia)
  const [initial] = useState(initialDesk)
  const [progress, setProgress] = useState(initial.data)
  const [warning, setWarning] = useState(initial.warning)
  const desk: Desk = { progress, update: changes => setProgress(p => ({ ...p, ...changes })) }
  const elapsed = Math.max(0, Math.floor(date.diff(DateTime.fromISO(progress.start, { zone: 'Asia/Kolkata' }), 'days').days))
  const day = elapsed % 84
  const due = progress.cards.filter(card => card.due <= dayKey(date)).length

  useEffect(() => {
    document.title = 'UPSI Prep | UP Police Sub-Inspector Study Desk'
    const change = () => {
      setPage(location.hash.slice(1) || 'overview')
      window.scrollTo(0, 0)
      document.getElementById('desk-content')?.focus({ preventScroll: true })
    }
    window.addEventListener('hashchange', change)
    const timer = window.setInterval(() => {
      const now = todayInIndia()
      setDate(previous => now.equals(previous) ? previous : now)
    }, 30_000)
    return () => { window.removeEventListener('hashchange', change); clearInterval(timer) }
  }, [])

  useEffect(() => {
    if (warning) return
    try {
      localStorage.setItem(storageKey, JSON.stringify(progress))
    } catch {
      setWarning('Could not save progress. Changes will only last in this tab.')
    }
  }, [progress, warning])

  function content() {
    switch (page) {
      case 'plan': return <Plan desk={desk} today={day} date={date} />
      case 'practice': return <Practice desk={desk} />
      case 'mock': return <MockPaper desk={desk} />
      case 'library':
      case 'saved': return <Library key={page} desk={desk} savedOnly={page === 'saved'} />
      case 'guide': return <ExamGuide />
      case 'cards': return <Flashcards desk={desk} date={date} />
      case 'physical': return <Physical desk={desk} />
      default:
        if (page === 'drill' || page.startsWith('drill-')) return <Drill key={page} desk={desk} mode={page} />
        return <>
          <Hero />
          {due > 0 && <a className="card row notice" href="#cards">
            <strong>{due} {due === 1 ? 'flashcard' : 'flashcards'} due for review</strong>
            <span className="text-link">Review <ArrowRight /></span>
          </a>}
          <div className="columns">
            <TaskList desk={desk} day={day} date={date} overview />
            <DailyQuestion desk={desk} date={date} />
          </div>
          <a className="card row notice" href="#guide">
            <span><strong>Civil Police · 2026 notification</strong>
              <small>Application & fee window: 5 Dec 2026 – 4 Jan 2027. Check UPPRPB for changes.</small></span>
            <span className="text-link">View details <ArrowRight /></span>
          </a>
        </>
    }
  }

  return <div className="desk">
    <a className="skip" href="#desk-content" onClick={e => { e.preventDefault(); document.getElementById('desk-content')?.focus() }}>Skip to content</a>
    <Header key={page} page={page} count={progress.saved.length} />
    <main id="desk-content" className="frame" tabIndex={-1}>
      {warning && <p className="warning" role="alert">{warning}</p>}
      {content()}
    </main>
    <footer className="frame"><span>Independent study project · Progress stored in this browser only</span>
      <a className="text-link" href={links.board} target="_blank" rel="noreferrer">UPPRPB notices <ArrowUpRight /></a>
    </footer>
  </div>
}
