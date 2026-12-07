import { Award } from 'lucide-react'

const ageGroups = [
  { title: 'Babys und Kleinkinder', description: 'Wachstum und Entwicklung begleiten. Platz für Fragen zum Schlafen, zur Ernährung und zum Familienalltag.' },
  { title: 'Kita- und Schulkinder', description: 'Entwicklung, Bewegung und Sprache im Blick behalten und Fragen rund um Kita und Schule besprechen.' },
  { title: 'Jugendliche', description: 'Raum für Fragen zur Pubertät, zum Wohlbefinden und zur eigenen Gesundheit.' },
]

const examinations = [
  { title: 'Gelenkultraschall', description: 'Bildgebung für ausgewählte Gelenke, Sehnen und andere Weichteile.' },
  { title: 'Gang- und Bewegungsanalyse', description: 'Untersuchung von Gangbild, Haltung und Bewegungsabläufen.' },
  { title: 'Sportorthopädischer Check', description: 'Gespräch und Untersuchung mit Blick auf die jeweilige Sportart, frühere Verletzungen und aktuelle Beschwerden.' },
]

export default function PracticeSpecialties({ theme }: { theme: 'kompass' | 'achse' | 'wurzel' | 'zwischen' }) {
  if (theme === 'wurzel') {
    return (
      <section className="practice-new-section practice-consultation" id="schwerpunkte" aria-labelledby="consultation-title">
        <h2 id="consultation-title">Was wir gemeinsam besprechen</h2>
        <dl>
          <div><dt>Alltag und Routinen</dt><dd>Welche Gewohnheiten passen zu Ihrem Alltag und wo möchten Sie etwas verändern?</dd></div>
          <div><dt>Fragen zur Naturheilkunde</dt><dd>Wir besprechen Ihre Fragen zu ergänzenden Ansätzen und deren Grenzen.</dd></div>
          <div><dt>Folgegespräch</dt><dd>Wir greifen offene Fragen auf und schauen, was sich im Alltag umsetzen ließ.</dd></div>
        </dl>
      </section>
    )
  }

  if (theme === 'zwischen') {
    return (
      <section className="practice-new-section practice-first-visit" id="schwerpunkte" aria-labelledby="first-visit-title">
        <h2 id="first-visit-title">Vom Erstkontakt zum Gespräch</h2>
        <ol>
          <li><h3>Termin auswählen</h3><p>Für die Demo genügt die Auswahl eines freien Termins. Angaben zu Ihrer persönlichen Situation sind dafür nicht erforderlich.</p></li>
          <li><h3>Anliegen besprechen</h3><p>Im Erstgespräch entscheiden Sie selbst, was Sie erzählen möchten.</p></li>
          <li><h3>Nächste Schritte klären</h3><p>Am Ende des Gesprächs besprechen wir, welche Unterstützung für Sie infrage kommt.</p></li>
        </ol>
      </section>
    )
  }

  const pediatric = theme === 'kompass'

  return (
    <section className="practice-specialties" id="schwerpunkte" aria-labelledby="practice-specialties-title">
      <div>
        <h2 id="practice-specialties-title">{pediatric ? 'Vorsorge vom Baby bis zum Teenager' : 'Spezielle Untersuchungen'}</h2>
        {pediatric ? (
          <div className="practice-age-groups">
            {ageGroups.map(({ title, description }) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="practice-examinations">
            {examinations.map(({ title, description }) => (
              <details key={title}>
                <summary>{title}</summary>
                <p>{description}</p>
              </details>
            ))}
          </div>
        )}
      </div>
      <aside className="practice-qualifications">
        <Award size={28} aria-hidden="true" />
        <h2>Qualifikationen und Nachweise</h2>
        <p>Beispiele für das Profil einer fiktiven Praxis</p>
        <ul>
          {pediatric ? (
            <><li>Facharztanerkennung für Kinder- und Jugendmedizin</li><li>Fortbildungsnachweis zur Entwicklungsdiagnostik</li></>
          ) : (
            <><li>Facharztanerkennung für Orthopädie und Unfallchirurgie</li><li>Zusatzbezeichnung Sportmedizin</li></>
          )}
        </ul>
      </aside>
    </section>
  )
}
