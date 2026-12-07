import { Activity, CalendarDays, Compass, Download, FileUp, KeyRound, Leaf } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { MessagesSquare, Sprout } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Practice } from './practices'
import PracticeSpecialties from './PracticeSpecialties'
import './PracticeDemoPage.css'

const marks = { park: Leaf, kompass: Compass, achse: Activity, wurzel: Sprout, zwischen: MessagesSquare }
const specialtyLinks = {
  kompass: 'Vorsorge entdecken',
  achse: 'Untersuchungen ansehen',
  wurzel: 'Beratungsangebot ansehen',
  zwischen: 'Ablauf kennenlernen',
}
const portraits = {
  kompass: 'Das fiktive Kinderpraxisteam im Behandlungszimmer',
  achse: 'Das fiktive Orthopädieteam im Untersuchungsraum',
  wurzel: 'Eine Beraterin am Tisch der fiktiven Naturheilpraxis',
  zwischen: 'Zwei Sessel im Gesprächsraum der fiktiven psychotherapeutischen Praxis',
}
const tools = [
  { id: 'termin', label: 'Termin buchen', icon: CalendarDays },
  { id: 'einreichen', label: 'Dokument einreichen', icon: FileUp },
  { id: 'abrufen', label: 'Dokument abrufen', icon: KeyRound },
]
const times = ['09:00', '10:30', '14:00']
const dateFormat = new Intl.DateTimeFormat('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })
const timeFormat = new Intl.DateTimeFormat('de-DE', { hour: '2-digit', minute: '2-digit', second: '2-digit' })

function upcomingDays() {
  const days: string[] = []
  const date = new Date()
  while (days.length < 5) {
    date.setDate(date.getDate() + 1)
    if (date.getDay() % 6 !== 0) days.push(dateFormat.format(date))
  }
  return days
}

export default function PracticeDemoPage({ practice }: { practice: Practice }) {
  const Mark = marks[practice.theme]
  const [days] = useState(upcomingDays)
  const [day, setDay] = useState(days[0])
  const [booked, setBooked] = useState<string[]>([])
  const [booking, setBooking] = useState('')
  const [upload, setUpload] = useState('')
  const [issued, setIssued] = useState<{ code: string; expires: number }>()
  const [entry, setEntry] = useState('')
  const [error, setError] = useState('')
  const [unlocked, setUnlocked] = useState(false)
  const [now, setNow] = useState(Date.now)
  const expired = issued ? now >= issued.expires : false
  const available = times.filter((time) => !booked.includes(day + time))

  useEffect(() => {
    if (!issued || expired) return
    const timer = window.setTimeout(() => setNow(Date.now()), Math.max(0, issued.expires - Date.now()))
    return () => window.clearTimeout(timer)
  }, [issued, expired])

  function book(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const time = String(data.get('time'))
    if (!available.includes(time)) return
    setBooked((previous) => [...previous, day + time])
    setBooking(`Demo-Termin bestätigt: ${data.get('service')} am ${day} um ${time} Uhr.`)
  }

  function submitDocument(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const file = new FormData(event.currentTarget).get('document')
    if (!(file instanceof File) || !file.size) return setUpload('Bitte wählen Sie eine Datei mit Inhalt aus.')
    if (!/\.(pdf|jpe?g|png)$/i.test(file.name)) return setUpload('Bitte wählen Sie eine PDF-, JPG- oder PNG-Datei.')
    if (file.size > 10 * 1024 * 1024) return setUpload('Die Datei darf maximal 10 MB groß sein.')
    setUpload(`Einreichung simuliert: ${file.name}`)
    event.currentTarget.reset()
  }

  function issueCode() {
    const currentTime = Date.now()
    const bytes = crypto.getRandomValues(new Uint8Array(4))
    const code = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('').toUpperCase()
    setNow(currentTime)
    setIssued({ code, expires: currentTime + 5 * 60 * 1000 })
    setEntry('')
    setUnlocked(false)
    setError('')
  }

  function unlock(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const currentTime = Date.now()
    setNow(currentTime)
    if (!issued) return setError('Für diese Demo muss die Praxis zuerst einen Code ausstellen.')
    if (currentTime >= issued.expires) return setError('Der Code ist abgelaufen. Lassen Sie einen neuen Demo-Code ausstellen.')
    if (entry.trim().toUpperCase() !== issued.code) return setError('Der eingegebene Code stimmt nicht.')
    setError('')
    setUnlocked(true)
  }

  function download() {
    if (!issued || !unlocked || Date.now() >= issued.expires) {
      setNow(Date.now())
      return
    }
    const documentUrl = URL.createObjectURL(new Blob([
      `${practice.name}\nDemo-Dokument\n\nDieses Beispieldokument enthält ausschließlich fiktive Daten.\n`,
    ], { type: 'text/plain;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = documentUrl
    link.download = 'praxis-demo-dokument.txt'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(documentUrl), 1000)
  }

  return (
    <main className={`practice-demo practice-demo--${practice.theme}`}>
      <header className="practice-header practice-wrap">
        <span className="practice-brand"><Mark aria-hidden="true" />{practice.name}</span>
        <Link to="/branchen#arztpraxen">Zu den Branchen</Link>
      </header>
      <section className="practice-hero practice-wrap" aria-labelledby="practice-title">
        <div className="practice-intro">
          <p className="practice-specialty">{practice.specialty}</p>
          <h1 id="practice-title">{practice.headline}</h1>
          <p>{practice.intro}</p>
          <div className="practice-hero-actions">
            <a className="practice-button" href="#termin">Termin buchen</a>
            {practice.theme !== 'park' && (
              <a className="practice-specialty-link" href="#schwerpunkte">
                {specialtyLinks[practice.theme]}
              </a>
            )}
          </div>
        </div>
        {practice.theme === 'park' ? (
          <img
            className="practice-team-photo"
            src="/demos/hausarzt-am-park/praxisteam.jpg"
            alt="Das vierköpfige Team der fiktiven Hausarztpraxis am Empfang"
            width={1752}
            height={897}
            fetchPriority="high"
          />
        ) : (
          <img
            className="practice-team-portrait"
            src={`/demos/${practice.slug}/praxisteam.jpg`}
            alt={portraits[practice.theme]}
            width={practice.theme === 'wurzel' ? 1672 : 1536}
            height={practice.theme === 'wurzel' ? 941 : 1024}
            fetchPriority="high"
          />
        )}
      </section>
      <div className="practice-wrap">
        <section className="practice-overview" aria-label="Praxis auf einen Blick">
          <div><h2>Sprechzeiten</h2><p>{practice.hours}</p></div>
          <div><h2>Leistungen</h2><p>{practice.services.join(' · ')}</p></div>
        </section>
        {practice.theme !== 'park' && <PracticeSpecialties theme={practice.theme} />}
        <section className="practice-portal" aria-labelledby="practice-portal">
          <h2 id="practice-portal">Online-Services</h2>
          <p>Website-Demo für eine fiktive Praxis. Die Funktionen laufen lokal im Browser. Bitte verwenden Sie ausschließlich Testdateien.</p>
          <nav aria-label="Online-Services">
            {tools.map(({ id, label, icon: Icon }) => (
              <a key={id} href={`#${id}`}><Icon size={20} aria-hidden="true" />{label}</a>
            ))}
          </nav>
          <div className="practice-forms">
            <section id="termin" aria-labelledby="termin-title">
              <h3 id="termin-title">Termin buchen</h3>
              <form onSubmit={book}>
                <label>Terminart<select name="service">{practice.services.map((service) => <option key={service}>{service}</option>)}</select></label>
                <label>Tag<select value={day} onChange={(event) => setDay(event.target.value)}>{days.map((date) => <option key={date}>{date}</option>)}</select></label>
                <label>Uhrzeit<select key={day} name="time" required disabled={!available.length}>
                  {available.length ? available.map((time) => <option key={time}>{time}</option>) : <option>Keine freien Termine</option>}
                </select></label>
                <button className="practice-button" disabled={!available.length}>Demo-Termin bestätigen</button>
              </form>
              <p role="status">{booking}</p>
            </section>
            <section id="einreichen" aria-labelledby="einreichen-title">
              <h3 id="einreichen-title">Dokument einreichen</h3>
              <p>Wählen Sie eine Testdatei im Format PDF, JPG oder PNG (max. 10 MB). Die Datei bleibt auf Ihrem Gerät.</p>
              <form onSubmit={submitDocument}>
                <label>Testdatei<input type="file" name="document" accept=".pdf,.jpg,.jpeg,.png" required onChange={() => setUpload('')} /></label>
                <button className="practice-button">Einreichung simulieren</button>
              </form>
              <p role="status">{upload}</p>
            </section>
            <section id="abrufen" aria-labelledby="abrufen-title">
              <h3 id="abrufen-title">Dokument abrufen</h3>
              <p>Beim Praxisbesuch erhalten Sie einen befristeten Code. Damit können Sie ein bereitgestelltes Dokument ohne Anmeldung herunterladen.</p>
              <details>
                <summary>Code-Ausgabe der Praxis ausprobieren</summary>
                <p>Ein neuer Demo-Code gilt fünf Minuten und ersetzt den vorherigen.</p>
                <button type="button" className="practice-button" onClick={issueCode}>Demo-Code ausstellen</button>
                <p role="status">{issued && (expired ? 'Der Demo-Code ist abgelaufen.' : `Demo-Code ${issued.code} · gültig bis ${timeFormat.format(issued.expires)} Uhr`)}</p>
              </details>
              <form onSubmit={unlock}>
                <label>Abholcode<input value={entry} onChange={(event) => { setEntry(event.target.value); setUnlocked(false); setError('') }} autoComplete="off" autoCapitalize="characters" spellCheck={false} required /></label>
                <button className="practice-button">Dokument freischalten</button>
              </form>
              <p role="status">{error}</p>
              {unlocked && !expired && (
                <button type="button" className="practice-button" onClick={download}><Download size={18} aria-hidden="true" /> Beispieldokument herunterladen</button>
              )}
              {unlocked && expired && <p role="status">Die Freigabe ist abgelaufen.</p>}
            </section>
          </div>
        </section>
      </div>
      <footer className="practice-wrap practice-footer">{practice.name} · Fiktive Praxisdemo</footer>
    </main>
  )
}
