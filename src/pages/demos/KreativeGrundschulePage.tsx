import { ArrowDown, Music2, Paintbrush, Sparkles, Theater } from 'lucide-react'
import { Link } from 'react-router-dom'
import './KreativeGrundschulePage.css'

const projects = [
  { id: 'kunst', title: 'Kunstwerkstatt', text: 'Wir malen Fantasiestädte, drucken mit Fundstücken und bauen Tiere aus buntem Papier.', icon: Paintbrush, color: 'bg-[#ffe39d]' },
  { id: 'musik', title: 'Klanglabor', text: 'Aus Bechern, Trommeln und unseren Stimmen entsteht ein gemeinsamer Klassenbeat.', icon: Music2, color: 'bg-[#dfd8ff]' },
  { id: 'theater', title: 'Schulbühne', text: 'Auf der Bühne spielen wir eigene Geschichten. Kulissen und Handpuppen entstehen in der Werkstatt.', icon: Theater, color: 'bg-[#ffd5e1]' },
]

export default function KreativeGrundschulePage() {
  return (
    <div className="creative-school min-h-dvh bg-[#f9eeea] px-3 py-4 text-[#251e38] sm:px-7 sm:py-8">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-[#fffdf9] shadow-lg">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#eee2dc] px-5 py-5 sm:px-10">
          <a href="#start" className="flex items-center gap-2 font-bold">
            <Sparkles aria-hidden="true" className="text-[#a52d60]" /> Die kreative Grundschule
          </a>
          <nav aria-label="Schulnavigation" className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
            <a href="#kunst" className="hover:underline">Kunst</a>
            <a href="#musik" className="hover:underline">Musik</a>
            <a href="#theater" className="hover:underline">Theater</a>
          </nav>
          <Link to="/branchen#bildung" className="rounded-full bg-[#f3e8fb] px-4 py-2 text-sm font-bold hover:bg-[#e8d8f6]">Zur Branchenübersicht</Link>
        </header>

        <main id="start" className="px-5 pb-12 sm:px-10">
          <section aria-labelledby="creative-school-title" className="grid items-center gap-8 py-10 md:grid-cols-[1fr_1.1fr] md:py-16">
            <div>
              <h1 id="creative-school-title" className="creative-school-heading max-w-xl text-5xl leading-[0.98] font-black tracking-tight sm:text-6xl">
                Hier lernen Ideen <span className="text-[#a52d60]">fliegen.</span>
              </h1>
              <p className="mt-5 max-w-md text-lg">Malen, musizieren, Geschichten spielen. An unserer Grundschule entdecken Kinder, was sie gemeinsam gestalten können.</p>
              <a href="#projekte" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#ffcb57] px-5 py-3 font-bold hover:bg-[#ffd778]">
                Projekte entdecken <ArrowDown size={18} aria-hidden="true" />
              </a>
            </div>
            <figure className="relative">
              <img src="/demos/kreative-grundschule/kreativklasse.jpg" alt="Drei Kinder mit Pinsel, Tamburin und einer selbst gebastelten Figur" fetchPriority="high" className="aspect-[4/3] w-full rounded-[2rem] bg-[#e5dcff] object-cover" />
              <Sparkles aria-hidden="true" className="creative-school-float absolute -top-4 right-3 size-10 text-[#a52d60]" />
              <Music2 aria-hidden="true" className="creative-school-float creative-school-note absolute -bottom-3 left-3 size-9 -rotate-12 text-[#4c3888]" />
            </figure>
          </section>

          <section id="projekte" aria-labelledby="creative-project-title" className="scroll-mt-6">
            <h2 id="creative-project-title" className="creative-school-heading mb-4 text-3xl font-bold">Was wir gemeinsam gestalten</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {projects.map(({ id, title, text, icon: Icon, color }) => (
                <article key={id} id={id} className={`scroll-mt-5 rounded-3xl p-5 ${color}`}>
                  <Icon aria-hidden="true" className="mb-3 size-7" />
                  <h3 className="creative-school-heading text-xl font-bold">{title}</h3>
                  <p className="mt-2">{text}</p>
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="creative-gallery-title" className="mt-12 grid items-center gap-6 rounded-[2rem] bg-[#f4eafa] p-5 md:grid-cols-[1fr_2fr] md:p-8">
            <div>
              <h2 id="creative-gallery-title" className="creative-school-heading text-3xl font-bold">Unsere kleine Galerie</h2>
              <p className="mt-3">Eine Fantasiestadt, ein Papierfuchs und ein Wald aus Handabdrücken. Drei Beispielwerke aus der Kunstwerkstatt.</p>
            </div>
            <img src="/demos/kreative-grundschule/schuelerkunst.jpg" alt="Drei beispielhafte Schülerarbeiten mit einer bunten Stadt, einem Papierfuchs und einem Wald" loading="lazy" className="aspect-video w-full rounded-2xl bg-[#fffdf9] object-cover" />
          </section>
        </main>

        <footer className="border-t border-[#eee2dc] px-5 py-5 text-sm sm:px-10">
          Die kreative Grundschule · Fiktive Schulwebsite
        </footer>
      </div>
    </div>
  )
}
