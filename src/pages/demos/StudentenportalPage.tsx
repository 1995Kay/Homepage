import { CalendarDays, ClipboardCheck, GraduationCap, LayoutDashboard, LibraryBig, ListChecks, Settings } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import './StudentenportalPage.css'

const views = [
  { id: 'start', label: 'Übersicht', icon: LayoutDashboard },
  { id: 'plan', label: 'Stundenplan', icon: CalendarDays },
  { id: 'pruefungen', label: 'Prüfungen', icon: ClipboardCheck },
  { id: 'noten', label: 'Noten', icon: GraduationCap },
  { id: 'kalender', label: 'Semesterkalender', icon: ListChecks },
  { id: 'kurse', label: 'Kursverwaltung', icon: LibraryBig },
  { id: 'einstellungen', label: 'Einstellungen', icon: Settings },
] as const
type View = (typeof views)[number]['id']
const courses = [
  { id: 'DM101', name: 'Interaktionsdesign', weekday: 'Montag', time: '09:00–10:30', room: 'Studio B2', credits: 5 },
  { id: 'DM102', name: 'Webentwicklung', weekday: 'Mittwoch', time: '11:00–12:30', room: 'Labor C1', credits: 6 },
  { id: 'DM103', name: 'Medienforschung', weekday: 'Donnerstag', time: '10:00–11:30', room: 'Raum A4', credits: 5 },
  { id: 'DM104', name: 'Datenvisualisierung', weekday: 'Freitag', time: '14:00–15:30', room: 'Labor C2', credits: 5 },
]
const weekdays = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag']
const exams = [
  { course: 'Interaktionsdesign', date: '18. Januar 2027', format: 'Projektpräsentation', room: 'Studio B2' },
  { course: 'Webentwicklung', date: '25. Januar 2027', format: 'Klausur', room: 'Hörsaal A' },
  { course: 'Medienforschung', date: '3. Februar 2027', format: 'Abgabe', room: 'Online' },
]
const grades = [
  { course: 'Gestaltungsgrundlagen', grade: '1,3', credits: 5 },
  { course: 'Medientheorie', grade: '2,0', credits: 5 },
  { course: 'Einführung ins Programmieren', grade: '1,7', credits: 5 },
]
const months = ['Dezember 2026', 'Januar 2027', 'Februar 2027']
const events = [
  { month: 0, date: '11. Dez.', title: 'Projektsprechstunde' },
  { month: 0, date: '21. Dez.', title: 'Beginn der Winterpause' },
  { month: 1, date: '11. Jan.', title: 'Wiederbeginn der Lehrveranstaltungen' },
  { month: 1, date: '18. Jan.', title: 'Beginn der Prüfungsphase' },
  { month: 2, date: '3. Feb.', title: 'Abgabe Medienforschung' },
  { month: 2, date: '12. Feb.', title: 'Ende der Prüfungsphase' },
]
const defaults = { name: 'Mika', compact: false, courses: ['DM101', 'DM102', 'DM103'] }
const storageKey = 'campus-studentenportal-demo'

function readDemo() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    if (saved && typeof saved.name === 'string' && typeof saved.compact === 'boolean' && Array.isArray(saved.courses)) {
      return { name: saved.name, compact: saved.compact, courses: courses.filter((course) => saved.courses.includes(course.id)).map((course) => course.id) }
    }
  } catch {
    // The portal also works without browser storage.
  }
  return defaults
}

export default function StudentenportalPage() {
  const [view, setView] = useState<View>('start')
  const [demo, setDemo] = useState(readDemo)
  const [day, setDay] = useState(weekdays[0])
  const [month, setMonth] = useState(0)
  const [status, setStatus] = useState('')
  const selected = courses.filter((course) => demo.courses.includes(course.id))
  const schedule = selected.filter((course) => course.weekday === day)
  const active = views.find((item) => item.id === view)!

  function save(next: typeof defaults) {
    setDemo(next)
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
      setStatus('In diesem Browser gespeichert.')
    } catch {
      setStatus('Die Änderung gilt bis zum Neuladen.')
    }
  }

  function toggleCourse(id: string) {
    save({ ...demo, courses: demo.courses.includes(id) ? demo.courses.filter((course) => course !== id) : [...demo.courses, id] })
  }

  function saveSettings(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    save({ ...demo, name: String(data.get('name') ?? '').trim() || defaults.name, compact: data.has('compact') })
  }

  function openView(next: View) {
    setView(next)
    setStatus('')
  }

  return (
    <div className={`student-portal${demo.compact ? ' student-compact' : ''}`}>
      <aside className="student-sidebar">
        <div className="student-brand"><GraduationCap aria-hidden="true" />Studienportal</div>
        <nav aria-label="Portalbereiche">
          {views.map(({ id, label, icon: Icon }) => (
            <button type="button" key={id} aria-current={view === id ? 'page' : undefined} onClick={() => openView(id)}>
              <Icon size={19} aria-hidden="true" />{label}
            </button>
          ))}
        </nav>
        <Link to="/branchen#bildung">Zur Branchenübersicht</Link>
      </aside>
      <main className="student-main" aria-labelledby="student-view">
        <header className="student-top"><span>Wintersemester 2026/27 · Demo</span><span>{demo.name} · Digitale Medien</span></header>
        <h1 id="student-view">{view === 'start' ? `Hallo, ${demo.name}!` : active.label}</h1>
        {view === 'start' && (
          <>
            <p>Hier findest du deine Kurse, Prüfungstermine und Fortschritte mit fiktiven Studiendaten.</p>
            <div className="student-stats">
              <button onClick={() => openView('kurse')}><strong>{selected.length}</strong><span>Belegte Kurse</span></button>
              <button onClick={() => openView('pruefungen')}><strong>{exams.length}</strong><span>Prüfungstermine</span></button>
              <button onClick={() => openView('noten')}><strong>15</strong><span>Erworbene ECTS</span></button>
            </div>
            <div className="student-overview">
              <section className="student-panel">
                <h2>Deine Lehrveranstaltungen</h2>
                {selected.length ? <ul>{selected.map((course) => <li key={course.id}><strong>{course.name}</strong><span>{course.weekday} · {course.time}</span></li>)}</ul> : <p>Du hast noch keine Kurse belegt.</p>}
                <button className="student-button" onClick={() => openView('plan')}>Stundenplan öffnen</button>
              </section>
              <section className="student-panel student-highlight">
                <h2>Nächster Prüfungstermin</h2>
                <p><strong>{exams[0].course}</strong></p><p>{exams[0].date} · {exams[0].format}</p>
                <button className="student-button" onClick={() => openView('kalender')}>Semesterkalender öffnen</button>
              </section>
            </div>
          </>
        )}
        {view === 'plan' && (
          <section className="student-panel">
            <label>Wochentag <select value={day} onChange={(event) => setDay(event.target.value)}>{weekdays.map((weekday) => <option key={weekday}>{weekday}</option>)}</select></label>
            {schedule.length ? <ul>{schedule.map((course) => <li key={course.id}><strong>{course.name}</strong><span>{course.time} · {course.room}</span></li>)}</ul> : <p>Für {day} sind keine belegten Kurse eingetragen.</p>}
          </section>
        )}
        {view === 'pruefungen' && (
          <section className="student-panel"><p>Fest eingetragene Prüfungstermine für dieses Demo-Semester.</p>
            <ul>{exams.map((exam) => <li key={exam.course}><strong>{exam.course}</strong><span>{exam.date} · {exam.format} · {exam.room}</span></li>)}</ul>
          </section>
        )}
        {view === 'noten' && (
          <section className="student-panel"><h2>Abgeschlossene Module</h2>
            <ul>{grades.map((grade) => <li key={grade.course}><strong>{grade.course}</strong><span>Note {grade.grade} · {grade.credits} ECTS</span></li>)}</ul>
          </section>
        )}
        {view === 'kalender' && (
          <section className="student-panel">
            <label>Monat <select value={month} onChange={(event) => setMonth(Number(event.target.value))}>{months.map((label, index) => <option key={label} value={index}>{label}</option>)}</select></label>
            <ul>{events.filter((item) => item.month === month).map((item) => <li key={item.title}><strong>{item.title}</strong><span>{item.date}</span></li>)}</ul>
          </section>
        )}
        {view === 'kurse' && (
          <section className="student-panel"><p>Belegte Kurse erscheinen direkt in deinem Stundenplan.</p>
            <ul>{courses.map((course) => {
              const enrolled = demo.courses.includes(course.id)
              return <li key={course.id}><div><strong>{course.name}</strong><span>{course.id} · {course.credits} ECTS · {course.weekday}</span></div><button className="student-button" aria-label={`${course.name} ${enrolled ? 'abmelden' : 'belegen'}`} onClick={() => toggleCourse(course.id)}>{enrolled ? 'Abmelden' : 'Belegen'}</button></li>
            })}</ul>
          </section>
        )}
        {view === 'einstellungen' && (
          <form className="student-panel student-settings" onSubmit={saveSettings}>
            <label>Anzeigename <input name="name" defaultValue={demo.name} maxLength={32} required /></label>
            <label><input type="checkbox" name="compact" defaultChecked={demo.compact} /> Kompakte Listenansicht</label>
            <button className="student-button" type="submit">Einstellungen speichern</button>
          </form>
        )}
        <p className="student-status" role="status">{status}</p>
      </main>
    </div>
  )
}
