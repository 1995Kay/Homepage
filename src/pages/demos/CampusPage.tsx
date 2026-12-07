import { BriefcaseBusiness, GraduationCap, HeartHandshake, MessagesSquare, Route, Users } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import './CampusPage.css'

const programs = [
  { id: 'bildungswege', title: 'Bildungswege', icon: Route, topics: ['Gemeinsamer Einstieg ab Klasse 5', 'Wahlprofile in Technik, Sprachen und Gestaltung', 'Perspektiven für Oberstufe und Ausbildung'] },
  { id: 'foerderung', title: 'Förderangebote', icon: HeartHandshake, topics: ['Lernzeiten mit Unterstützung in Deutsch und Mathematik', 'Sprachförderung und Lernberatung', 'Vertiefende Projekte für unterschiedliche Interessen'] },
  { id: 'berufsorientierung', title: 'Berufsorientierung', icon: BriefcaseBusiness, topics: ['Berufsfelder im Unterricht kennenlernen', 'Ein Praktikum vorbereiten und auswerten', 'Bewerbungen und Vorstellungsgespräche üben'] },
  { id: 'abschluesse', title: 'Schulabschlüsse', icon: GraduationCap, topics: ['Erster Schulabschluss und mittlerer Schulabschluss als Beispielwege', 'Weiterführende Perspektive Oberstufe und Abitur', 'Beratung zu passenden Anschlüssen und Übergängen'] },
  { id: 'schuelervertretung', title: 'Schülervertretung', icon: Users, topics: ['Anliegen aus den Klassen in den Schülerrat einbringen', 'Projekte und Aktionen mitgestalten', 'Ideen für den Schulalltag gemeinsam besprechen'] },
]

type Role = 'Schülerstimme' | 'Elternstimme'
type Review = { id: string; role: Role; rating: number; text: string }

const sampleReviews: Review[] = [
  { id: 'beispiel-1', role: 'Schülerstimme', rating: 5, text: 'Beim Bewerbungstraining konnte ich endlich üben, wie ich über meine Stärken spreche.' },
  { id: 'beispiel-2', role: 'Elternstimme', rating: 4, text: 'Die Beratung zu den Bildungswegen hat uns bei der Entscheidung geholfen. Eine gemeinsame Übersicht über Praktikumsplätze wäre noch schön.' },
  { id: 'beispiel-3', role: 'Schülerstimme', rating: 4, text: 'Im Schülerrat konnten wir unsere Ideen für den Pausenhof vorstellen und mit anderen Klassen weiterentwickeln.' },
]
const storageKey = 'campus-lichtbogen-demo-reviews'

function readReviews(): Review[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    return Array.isArray(saved) ? saved.filter((item): item is Review => item &&
      typeof item.id === 'string' && (item.role === 'Schülerstimme' || item.role === 'Elternstimme') &&
      Number.isInteger(item.rating) && item.rating >= 1 && item.rating <= 5 && typeof item.text === 'string') : []
  } catch {
    return []
  }
}

export default function CampusPage() {
  const [reviews, setReviews] = useState(readReviews)
  const [filter, setFilter] = useState('alle')
  const [status, setStatus] = useState('')

  function addReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const text = String(data.get('text') ?? '').trim()
    if (!text) {
      setStatus('Bitte geben Sie einen Beitrag ein.')
      return
    }

    const role = data.get('role') === 'Elternstimme' ? 'Elternstimme' : 'Schülerstimme'
    const next: Review[] = [{ id: crypto.randomUUID(), role, rating: Number(data.get('rating')), text }, ...reviews]
    setReviews(next)
    setFilter('alle')
    form.reset()
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
      setStatus('Der Beitrag wurde in diesem Browser gespeichert.')
    } catch {
      setStatus('Der Beitrag ist bis zum Neuladen sichtbar.')
    }
  }

  const visibleReviews = [...reviews, ...sampleReviews].filter((review) => filter === 'alle' || review.role === filter)

  return (
    <main className="campus">
      <header className="campus-header campus-wrap">
        <div className="campus-brand"><GraduationCap aria-hidden="true" />Campus Lichtbogen</div>
        <nav aria-label="Seitennavigation">
          <a href="#bildungsangebote">Bildungsangebote</a>
          <a href="#schulforum">Schulforum</a>
          <Link to="/branchen#bildung">Zur Branchenübersicht</Link>
        </nav>
      </header>
      <section className="campus-hero campus-wrap" aria-labelledby="campus-title">
        <div>
          <p>Weiterführende Schule · Demo</p>
          <h1 id="campus-title">Dein Weg beginnt hier.</h1>
          <p>Entdecke Bildungswege, finde Unterstützung beim Lernen und probiere aus, wie Schüler und Eltern das Schulleben mitgestalten können.</p>
          <a className="campus-button" href="#bildungsangebote">Angebote entdecken</a>
        </div>
        <img src="/demos/campus-lichtbogen/campus.jpg" alt="Zwei Jugendliche mit Schulrucksäcken vor dem Campus" width={1200} height={800} fetchPriority="high" />
      </section>
      <div className="campus-wrap">
        <section className="campus-programs" id="bildungsangebote">
          <h2>Bildungsangebote</h2>
          <div className="campus-program-grid">
            {programs.map(({ id, title, icon: Icon, topics }) => (
              <article key={id} id={id}>
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <ul>{topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>
        <section className="campus-forum" id="schulforum">
          <div className="campus-forum-intro">
            <MessagesSquare aria-hidden="true" />
            <h2>Schulforum</h2>
            <p>Erfahrungen und Ideen von Schülern und Eltern. Die vorgegebenen Bewertungen sind fiktive Beispiele. Eigene Beiträge bleiben im aktuellen Browser.</p>
          </div>
          <div className="campus-forum-grid">
            <div>
              <label className="campus-filter">Beiträge anzeigen
                <select value={filter} onChange={(event) => setFilter(event.target.value)}>
                  <option value="alle">Alle Stimmen</option><option>Schülerstimme</option><option>Elternstimme</option>
                </select>
              </label>
              <ul className="campus-reviews">
                {visibleReviews.map((review) => (
                  <li key={review.id}>
                    <h3>{review.role}<small>{review.id.startsWith('beispiel-') ? 'Fiktives Beispiel' : 'Lokaler Beitrag'}</small></h3>
                    <span className="campus-stars"><span aria-hidden="true">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</span><span className="sr-only">{review.rating} von 5 Sternen</span></span>
                    <p className="campus-rating">
                      <span aria-hidden="true">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</span>
                      <span className="sr-only">{review.rating} von 5 Sternen</span>
                    </p>
                    <p>{review.text}</p>
                  </li>
                ))}
              </ul>
            </div>
            <form onSubmit={addReview}>
              <h3>Bewertung schreiben</h3>
              <label>Ich schreibe als<select name="role"><option>Schülerstimme</option><option>Elternstimme</option></select></label>
              <label>Bewertung<select name="rating" defaultValue="" required><option value="" disabled>Sterne auswählen</option>{[5, 4, 3, 2, 1].map((rating) => <option key={rating} value={rating}>{rating} von 5 Sternen</option>)}</select></label>
              <label>Erfahrung oder Idee<textarea name="text" rows={5} maxLength={500} required placeholder="Bitte ohne Namen oder Kontaktdaten." /></label>
              <button type="submit" className="campus-button">Beitrag hinzufügen</button>
              <p role="status">{status}</p>
            </form>
          </div>
        </section>
      </div>
      <footer className="campus-footer"><div className="campus-wrap">Campus Lichtbogen · Fiktive Schulwebsite</div></footer>
    </main>
  )
}
