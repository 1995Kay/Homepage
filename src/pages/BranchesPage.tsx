import { Link } from 'react-router-dom'
import { practices } from './demos/practices'
import { Plus } from 'lucide-react'

const categories = [
  { id: 'handwerk', title: 'Handwerk' },
  { id: 'arztpraxen', title: 'Arztpraxen' },
  { id: 'gastronomie', title: 'Gastronomie' },
  { id: 'bildung', title: 'Bildung und Schulen' },
  { id: 'dienstleistungen', title: 'Dienstleistungen' },
]

const previewSlots = [0, 1, 2, 3, 4, 5]
type BranchPreview = { title: string; to: string; image?: string; code?: string }

const handwerkPreviews: BranchPreview[] = [
  {
    title: 'Handwerker-Showcase',
    to: '/branchen/handwerk',
    code: '<Handwerk>\n  <Baustellen />\n  <Einsatzplan />\n  <ServiceTickets />\n  <Kundenportal />\n</Handwerk>',
  },
  { title: 'BauCraft', to: '/demos/baucraft', image: '/demos/baucraft/branchen-vorschau.jpg' },
  { title: 'WohnWerk', to: '/demos/wohnwerk', image: '/demos/wohnwerk/branchen-vorschau.jpg' },
  { title: 'ElektroSan', to: '/demos/elektrosan', image: '/demos/elektrosan/branchen-vorschau.jpg' },
]

const practicePreviews: BranchPreview[] = practices.map(({ name, slug }) => ({
  title: name,
  to: `/demos/${slug}`,
  image: `/demos/${slug}/branchen-vorschau.jpg`,
}))

const previewsByCategory: Record<string, BranchPreview[]> = {
  handwerk: handwerkPreviews,
  arztpraxen: practicePreviews,
  bildung: [
    { title: 'Die digitale Grundschule', to: '/demos/digitale-grundschule', image: '/demos/digitale-grundschule/branchen-vorschau.jpg' },
    { title: 'Campus Lichtbogen', to: '/demos/campus-lichtbogen', image: '/demos/campus-lichtbogen/branchen-vorschau.jpg' },
    { title: 'Das digitale Studentenportal', to: '/demos/studentenportal', image: '/demos/studentenportal/branchen-vorschau.jpg' },
    { title: 'Die kreative Grundschule', to: '/demos/kreative-grundschule', image: '/demos/kreative-grundschule/kreativklasse.jpg' },
    { title: 'Waldschule Wurzelpfad', to: '/demos/waldschule', image: '/demos/waldschule/lernwald.jpg' },
  ],
}

export default function BranchesPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-16">
      <header className="flex min-h-40 items-center rounded-xl border border-zinc-800 bg-zinc-900 px-6 sm:px-8">
        <h1 className="text-4xl font-bold tracking-tight text-orange-400">Branchen</h1>
      </header>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {categories.map(({ id, title }) => (
          <section
            key={id}
            aria-labelledby={id}
            className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 sm:p-6"
          >
            <h2 id={id} className="mb-4 text-xl font-semibold">{title}</h2>
            <ul className="grid grid-cols-3 gap-2 sm:gap-3">
              {previewSlots.map((slot) => {
                const preview = previewsByCategory[id]?.[slot]

                return (
                  <li key={slot} className="aspect-[4/3] min-w-0">
                    {slot === 5 ? (
                      <Link
                        to="/#kontakt"
                        aria-label={`Custom-Anfrage für ${title}`}
                        className="grid h-full min-h-20 place-content-center justify-items-center gap-1 rounded-md border border-dashed border-orange-500/60 bg-zinc-950 p-1 text-center text-xs/4 font-semibold wrap-anywhere text-orange-300 hover:bg-orange-500/10 focus-visible:outline-2 focus-visible:outline-orange-400 sm:p-2 sm:text-sm"
                      >
                        <Plus size={22} aria-hidden="true" />
                        Custom-Anfragen
                      </Link>
                    ) : preview ? (
                      <Link
                        to={preview.to}
                        className="group relative isolate grid h-full min-h-20 place-items-center overflow-hidden rounded-md border border-orange-500/50 bg-orange-500/10 p-1 text-center text-xs/4 font-semibold wrap-anywhere text-orange-300 hover:bg-orange-500/20 focus-visible:outline-2 focus-visible:outline-orange-400 sm:p-2 sm:text-sm"
                      >
                        {preview.image && (
                          <>
                            <img src={preview.image} alt="" className="absolute inset-0 -z-20 size-full object-cover motion-safe:transition-transform motion-safe:group-hover:scale-105" />
                            <span className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/65 to-black/25" />
                          </>
                        )}
                        {preview.code && (
                          <pre aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-black p-2 text-left font-mono text-[10px] leading-relaxed text-emerald-400/55 select-none">
                            {preview.code}
                          </pre>
                        )}
                        <span className={preview.code ? 'rounded bg-black/90 px-1.5 py-1 text-white' : 'text-white'}>
                          {preview.title}
                        </span>
                      </Link>
                    ) : (
                      <div className="h-full rounded-md border border-dashed border-zinc-700 bg-zinc-950">
                        <span className="sr-only">Platzhalter für Vorschau {slot + 1}</span>
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>
    </main>
  )
}

