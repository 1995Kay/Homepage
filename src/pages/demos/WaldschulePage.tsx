import { ArrowDown, Leaf, NotebookPen, Trees } from 'lucide-react'
import { Link } from 'react-router-dom'

const image = '/demos/waldschule/lernwald.jpg'
const rhythm = [
  { time: '08:15', title: 'Ankommen im Morgenkreis', text: 'Wir besprechen den Tag, schauen aufs Wetter und teilen unsere Beobachtungen.' },
  { time: '09:00', title: 'Lernzeit im Grünen', text: 'Wir messen Baumumfänge, lesen Spuren und halten Entdeckungen im Waldjournal fest.' },
  { time: '11:30', title: 'Werkstatt und Abschluss', text: 'Im Klassenraum vertiefen wir unsere Ergebnisse und stellen sie einander vor.' },
]

export default function WaldschulePage() {
  return (
    <div className="min-h-dvh bg-[#f3efdf] text-[#213b2d]">
      <header className="border-b border-[#aabd9e]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <a href="#start" className="flex items-center gap-2 font-semibold"><Trees aria-hidden="true" size={23} /> Waldschule Wurzelpfad</a>
          <nav aria-label="Schulnavigation" className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium">
            <a href="#schultag" className="hover:underline">Schultag</a>
            <a href="#lernorte" className="hover:underline">Lernorte</a>
            <a href="#familien" className="hover:underline">Für Familien</a>
          </nav>
          <Link to="/branchen#bildung" className="text-sm font-semibold underline underline-offset-4">Zur Branchenübersicht</Link>
        </div>
      </header>

      <main id="start">
        <section className="grid bg-[#213b2d] text-[#fff9ed] md:grid-cols-[2fr_3fr]">
          <div className="flex flex-col items-start justify-center gap-5 p-7 sm:p-12 lg:px-[clamp(2rem,7vw,8rem)]">
            <p className="flex items-center gap-2 text-sm font-semibold text-[#d9e7b6]"><Leaf aria-hidden="true" size={18} /> Grundschule am Waldrand</p>
            <h1 className="font-serif text-5xl leading-[0.98] sm:text-6xl">Draußen wird die Welt zum Klassenzimmer.</h1>
            <p className="max-w-md text-lg text-[#e1eadc]">Wir verbinden Unterricht mit Entdeckungen im Wald. Was Kinder draußen beobachten, vertiefen sie drinnen.</p>
            <a href="#schultag" className="inline-flex items-center gap-2 border-b border-[#d9e7b6] pb-1 font-semibold text-[#d9e7b6]">
              Einen Schultag entdecken <ArrowDown aria-hidden="true" size={18} />
            </a>
          </div>
          <img src={image} alt="Kinder erkunden mit einer Lehrkraft einen Waldweg neben einem hölzernen Lernkreis" fetchPriority="high" className="h-full min-h-64 w-full object-cover" />
        </section>

        <section id="schultag" className="mx-auto grid max-w-6xl gap-6 px-5 py-12 sm:px-8 md:grid-cols-[1fr_2fr] md:py-18">
          <div>
            <h2 className="font-serif text-4xl">Ein Vormittag im Wurzelpfad</h2>
            <p className="mt-3">Ein Beispiel für den Wechsel zwischen Bewegung, Unterricht und Ruhe.</p>
          </div>
          <ol className="border-t border-[#aabd9e]">
            {rhythm.map(({ time, title, text }) => (
              <li key={time} className="grid grid-cols-[auto_1fr] gap-4 border-b border-[#aabd9e] py-4 sm:gap-6">
                <time dateTime={time} className="self-start rounded-full bg-[#dbe5cd] px-3 py-1 font-semibold">{time}</time>
                <div><h3 className="text-lg font-bold">{title}</h3><p className="mt-1">{text}</p></div>
              </li>
            ))}
          </ol>
        </section>

        <section id="lernorte" className="bg-[#dbe5cd]">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
            <h2 className="mb-6 font-serif text-4xl">Zwei Orte zum Lernen</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              <article className="border-t border-[#6c8a6e] pt-4">
                <Trees aria-hidden="true" className="mb-2" />
                <h3 className="text-xl font-bold">Der Lernwald</h3>
                <p className="mt-2">Am Waldsofa beginnt der Morgenkreis. Auf unseren Wegen beobachten wir Tiere, Pflanzen und die Veränderungen der Jahreszeiten.</p>
              </article>
              <article className="border-t border-[#6c8a6e] pt-4">
                <NotebookPen aria-hidden="true" className="mb-2" />
                <h3 className="text-xl font-bold">Die Schulwerkstatt</h3>
                <p className="mt-2">Hier lesen, rechnen, zeichnen und schreiben wir. Funde aus dem Wald werden sortiert, skizziert und besprochen.</p>
              </article>
            </div>
          </div>
        </section>

        <section id="familien" className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <h2 className="font-serif text-4xl">Fragen von Familien</h2>
          <div className="mt-5 grid gap-3">
            <details className="border-b border-[#aabd9e] pb-3">
              <summary className="cursor-pointer font-semibold">Was gehört in den Rucksack?</summary>
              <p className="mt-2">Ein Frühstück, eine Trinkflasche, wetterfeste Kleidung und ein kleines Notizbuch für Entdeckungen.</p>
            </details>
            <details className="border-b border-[#aabd9e] pb-3">
              <summary className="cursor-pointer font-semibold">Wo lernen die Kinder bei schlechtem Wetter?</summary>
              <p className="mt-2">Bei starkem Regen oder Sturm findet der Unterricht in der Schulwerkstatt statt.</p>
            </details>
          </div>
        </section>
      </main>
      <footer className="border-t border-[#aabd9e] px-5 py-6 text-center text-sm">Waldschule Wurzelpfad · Fiktive Schulwebsite</footer>
    </div>
  )
}
