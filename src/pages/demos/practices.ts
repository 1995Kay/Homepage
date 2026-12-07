export const practices = [
  {
    slug: 'hausarzt-am-park', theme: 'park', name: 'Hausarzt am Park',
    specialty: 'Hausarztpraxis', headline: 'Medizin, die Sie begleitet.',
    intro: 'Von der Vorsorge bis zur akuten Sprechstunde. Ihre erste Anlaufstelle für Gesundheit im Alltag.',
    services: ['Allgemeine Sprechstunde', 'Gesundheits-Check-up', 'Impfberatung'],
    hours: 'Montag bis Freitag · 8–17 Uhr',
  },
  {
    slug: 'kinderpraxis-kompass', theme: 'kompass', name: 'Kinderpraxis Kompass',
    specialty: 'Kinder- und Jugendmedizin', headline: 'Für kleine Leute. Und große Fragen.',
    intro: 'Wir begleiten Kinder und Jugendliche beim Großwerden und nehmen uns Zeit für die Fragen ihrer Familien.',
    services: ['Kindersprechstunde', 'Vorsorgeuntersuchung', 'Impfberatung'],
    hours: 'Montag bis Freitag · 9–16 Uhr',
  },
  {
    slug: 'orthopaedie-achse', theme: 'achse', name: 'Orthopädie Achse',
    specialty: 'Orthopädie und Sportmedizin', headline: 'Zurück in Bewegung.',
    intro: 'Wir klären Beschwerden am Bewegungsapparat ab und begleiten Sie zurück in einen aktiven Alltag.',
    services: ['Orthopädische Erstvorstellung', 'Sportsprechstunde', 'Verlaufskontrolle'],
    hours: 'Montag bis Freitag · 8–16 Uhr',
  },
  {
    slug: 'naturheilpraxis-wurzelraum', theme: 'wurzel', name: 'Naturheilpraxis Wurzelraum',
    specialty: 'Naturheilkundliche Beratung', headline: 'Zeit für Ihre Fragen.',
    intro: 'Ein ruhiger Ort für Gespräche über Alltag, Gewohnheiten und persönliches Wohlbefinden.',
    services: ['Kennenlerngespräch', 'Naturheilkundliche Beratung', 'Folgegespräch'],
    hours: 'Montag bis Freitag · 9–16 Uhr',
  },
  {
    slug: 'psychotherapie-zwischenraum', theme: 'zwischen', name: 'Psychotherapie Zwischenraum',
    specialty: 'Psychotherapeutische Praxis', headline: 'Raum für das, was Sie bewegt.',
    intro: 'Ein geschützter Rahmen, um Belastungen anzusprechen und gemeinsam zu klären, welche Unterstützung infrage kommt.',
    services: ['Psychotherapeutisches Erstgespräch', 'Folgegespräch'],
    hours: 'Montag bis Freitag · 9–17 Uhr',
  },
] as const

export type Practice = (typeof practices)[number]
