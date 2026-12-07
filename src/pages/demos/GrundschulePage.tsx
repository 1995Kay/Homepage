import { BookOpen, CalendarDays, Download, GraduationCap, Newspaper, Users } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './GrundschulePage.css'

const image = '/demos/digitale-grundschule/klassenzimmer.jpg'
const links = [
  { id: 'stundenplan', label: 'Stundenplan', icon: CalendarDays },
  { id: 'elternportal', label: 'Elternportal', icon: Users },
  { id: 'materialien', label: 'Lernmaterial', icon: BookOpen },
  { id: 'nachrichten', label: 'Schulnachrichten', icon: Newspaper },
  { id: 'downloads', label: 'Downloads', icon: Download },
]
const weekdays = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag']
const slots = ['08:00–08:45', '08:50–09:35', '09:55–10:40', '10:50–11:35']
const plans = {
  '1a': [
    ['Deutsch', 'Mathematik', 'Deutsch', 'Mathematik', 'Morgenkreis'],
    ['Mathematik', 'Deutsch', 'Sport', 'Deutsch', 'Mathematik'],
    ['Sachunterricht', 'Musik', 'Mathematik', 'Kunst', 'Deutsch'],
    ['Kunst', 'Sport', 'Lesestunde', 'Sachunterricht', 'Musik'],
  ],
  '3a': [
    ['Mathematik', 'Deutsch', 'Sachunterricht', 'Deutsch', 'Englisch'],
    ['Deutsch', 'Englisch', 'Mathematik', 'Sport', 'Deutsch'],
    ['Sport', 'Mathematik', 'Kunst', 'Mathematik', 'Sachunterricht'],
    ['Musik', 'Sachunterricht', 'Kunst', 'Lesestunde', 'Klassenrat'],
  ],
}
const materials = [
  { grade: '1a', title: 'Rechnen bis 20', description: 'Sechs Plus- und Minusaufgaben für Klasse 1.', file: 'rechnen-bis-20.txt' },
  { grade: '3a', title: 'Wind und Wetter beobachten', description: 'Ein Beobachtungsauftrag für den Sachunterricht in Klasse 3.', file: 'wind-und-wetter.txt' },
]
const news = [
  { title: 'Projektwoche Wind und Wetter', summary: 'Die Klassen bauen Windräder und beobachten das Wetter auf dem Schulhof.', detail: 'Für das Windrad-Projekt sammeln wir saubere Papprollen. Die Klasse 3a findet den passenden Beobachtungsauftrag unter Lernmaterial.' },
  { title: 'Lesepaten in der Schulbibliothek', summary: 'Einmal pro Woche lesen ältere Kinder gemeinsam mit den Erstklässlern.', detail: 'Die Lesepatengruppen treffen sich in der zweiten Pause. Bücher können in der Schulbibliothek ausgewählt werden.' },
]
const downloads = [
  { title: 'Checkliste zum Schulstart', file: 'checkliste-schulstart.txt' },
  { title: 'Muster für eine Krankmeldung', file: 'muster-krankmeldung.txt' },
]

function DownloadLink({ file, label }: { file: string; label: string }) {
  return <a className="school-download" href={`/demos/digitale-grundschule/downloads/${file}`} download><Download size={18} aria-hidden="true" />{label}</a>
}

export default function GrundschulePage() {
  const [grade, setGrade] = useState<keyof typeof plans>('1a')
  const [filter, setFilter] = useState('alle')
  const [portalOpen, setPortalOpen] = useState(false)
  const [confirmed, setConfirmed] = useState(false)

  return (
    <main className="school-demo">
      <header className="school-header school-wrap">
        <div className="school-brand"><GraduationCap aria-hidden="true" /><span>Grundschule Sonnenwinkel</span></div>
        <Link to="/branchen#bildung">Zur Branchenübersicht</Link>
      </header>
      <div className="school-wrap">
        <section className="school-hero" aria-labelledby="school-title">
          <div className="school-hero-copy">
            <p className="school-eyebrow">Grundschule Sonnenwinkel · Demo</p>
            <h1 id="school-title">Die digitale Grundschule</h1>
            <p>Schulalltag auf einen Blick. Entdecken Sie den Stundenplan, Materialien für zu Hause und das Elternportal unserer fiktiven Grundschule.</p>
            <a className="school-button" href="#stundenplan">Stundenplan ansehen</a>
          </div>
          <img src={image} alt="Grundschulkinder basteln gemeinsam an einem Windrad" width={768} height={512} fetchPriority="high" />
        </section>
        <nav className="school-shortcuts" aria-label="Schulangebote">
          {links.map(({ id, label, icon: Icon }) => <a key={id} href={`#${id}`}><Icon aria-hidden="true" />{label}</a>)}
        </nav>
        <section id="stundenplan" className="school-section">
          <div className="school-section-heading">
            <h2>Digitaler Stundenplan</h2>
            <label>Klasse <select value={grade} onChange={(event) => setGrade(event.target.value === '3a' ? '3a' : '1a')}><option>1a</option><option>3a</option></select></label>
          </div>
          <div className="school-table" tabIndex={0} role="region" aria-label="Stundenplan, horizontal scrollbar">
            <table>
              <caption className="sr-only">Beispielwoche für Klasse {grade}</caption>
              <thead><tr><th scope="col">Uhrzeit</th>{weekdays.map((day) => <th key={day} scope="col">{day}</th>)}</tr></thead>
              <tbody>{plans[grade].map((row, index) => <tr key={slots[index]}><th scope="row">{slots[index]}</th>{row.map((subject, day) => <td key={weekdays[day]}>{subject}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </section>
        <div className="school-columns">
          <section id="elternportal" className="school-section school-portal">
            <h2>Elternportal</h2>
            <p>Öffnen Sie den Demo-Zugang und sehen Sie, wie Eltern einen Elternbrief lesen und dessen Erhalt bestätigen können.</p>
            <button type="button" className="school-button" aria-expanded={portalOpen} aria-controls="school-portal-content" onClick={() => setPortalOpen(!portalOpen)}>{portalOpen ? 'Demo schließen' : 'Demo öffnen'}</button>
            <div id="school-portal-content" hidden={!portalOpen} className="school-portal-message">
              <h3>Elternbrief zur Projektwoche</h3>
              <p>Bitte geben Sie Ihrem Kind für die Projektwoche eine leere Papprolle mit. Die Bestätigung wird für diese Vorschau lokal angezeigt.</p>
              <button type="button" className="school-button" disabled={confirmed} onClick={() => setConfirmed(true)}>Erhalt bestätigen</button>
              <p role="status">{confirmed ? 'Der Erhalt wurde in der Demo bestätigt.' : ''}</p>
            </div>
          </section>
          <section id="nachrichten" className="school-section">
            <h2>Schulnachrichten</h2>
            {news.map((item) => <article key={item.title} className="school-item"><h3>{item.title}</h3><p>{item.summary}</p><details><summary>Mehr erfahren</summary><p>{item.detail}</p></details></article>)}
          </section>
          <section id="materialien" className="school-section">
            <div className="school-section-heading">
              <h2>Unterrichtsmaterialien</h2>
              <label>Klasse <select value={filter} onChange={(event) => setFilter(event.target.value)}><option value="alle">Alle</option><option value="1a">1a</option><option value="3a">3a</option></select></label>
            </div>
            {materials.filter((item) => filter === 'alle' || item.grade === filter).map((item) => <article className="school-item" key={item.file}><h3>{item.title}</h3><p>{item.description}</p><DownloadLink file={item.file} label={`${item.title} herunterladen (TXT)`} /></article>)}
          </section>
          <section id="downloads" className="school-section">
            <h2>Downloads für Familien</h2>
            <ul>{downloads.map((item) => <li className="school-item" key={item.file}><DownloadLink file={item.file} label={`${item.title} (TXT)`} /></li>)}</ul>
          </section>
        </div>
      </div>
      <footer className="school-footer"><div className="school-wrap">Grundschule Sonnenwinkel · Fiktive Schulwebsite mit Beispieldaten</div></footer>
    </main>
  )
}
