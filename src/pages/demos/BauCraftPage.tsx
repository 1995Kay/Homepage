import { useEffect, useRef, useState } from 'react'
import { BrickWall, Hammer, House, Layers } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { DemoBackButton, DemoContact, DemoFooter, DemoGallery, DemoNavigation, DemoSection } from '@/components/demos/DemoSections'

const links = [{ label: 'Hausbau im Zeitraffer', id: 'hausbau' }, { label: 'Einsatzplan', id: 'einsatzplan' }, { label: 'Leistungen', id: 'leistungen' }, { label: 'Projekte', id: 'projekte' }, { label: 'Dokumentation', id: 'dokumentation' }, { label: 'Anfrage', id: 'kontakt' }]
const assignments = [
  { day: 'Montag', time: '07:00–12:00', team: 'Lea und Jonas', site: 'Gewerbehalle Nord', task: 'Mauerwerk im Erdgeschoss' },
  { day: 'Montag', time: '12:30–16:00', team: 'Mia', site: 'Sanierung Lindenweg', task: 'Aufmaß für den Innenausbau' },
  { day: 'Dienstag', time: '08:00–14:00', team: 'Jonas und Mia', site: 'Sanierung Lindenweg', task: 'Untergrund für die Wandverkleidung vorbereiten' },
]
const services = [
  { title: 'Rohbau', text: 'Mauerwerk, Beton und tragende Konstruktionen.', icon: BrickWall },
  { title: 'Sanierung', text: 'Bestehende Bausubstanz gezielt erhalten und erneuern.', icon: House },
  { title: 'Umbau', text: 'Grundrisse und Gebäude an neue Nutzungen anpassen.', icon: Hammer },
  { title: 'Ausbau', text: 'Räume vom Rohzustand bis zur nutzbaren Fläche ausbauen.', icon: Layers },
]
const accent = 'bg-orange-500 font-bold text-neutral-950 hover:bg-orange-400'
const renovationImage = '/handwerk/sanierung-lindenweg.png'
const siteImage = '/handwerk/baustelle-dokumentieren.png'

export default function BauCraftPage() {
  const heroVideo = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      void heroVideo.current?.play().catch(() => {})
    }
  }, [])

  return (
    <div id="start" className="min-h-dvh bg-neutral-950 text-neutral-100 selection:bg-orange-500 selection:text-black md:grid md:grid-cols-[11rem_minmax(0,1fr)]">
      <div className="md:col-span-2"><DemoBackButton /></div>
      <DemoNavigation name="BauCraft" links={links} sidebar className="border-b border-orange-500/30 bg-neutral-950 md:border-r md:border-b-0" />
      <div className="min-w-0">
        <main>
          <section id="hausbau" className="relative isolate flex min-h-[29rem] items-end overflow-hidden bg-neutral-800 sm:min-h-[36rem]">
            <video
              ref={heroVideo}
              muted
              playsInline
              loop
              aria-hidden="true"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              poster="/demos/baucraft/hausbau-banner.jpg"
              className="absolute inset-0 -z-20 size-full object-cover object-right sm:object-[65%_center]"
            >
              <source src="/demos/baucraft/hausbau-banner.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 -z-10 bg-linear-to-r from-black via-black/70 to-black/20" />
            <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
              <p className="mb-3 font-semibold text-orange-400">Bauunternehmen und Maurerbetrieb</p>
              <h1 className="max-w-2xl text-4xl leading-[0.95] font-black tracking-tight uppercase sm:text-7xl">Solide Baulösungen aus Meisterhand</h1>
              <p className="mt-5 text-lg">Klare Zuständigkeiten, vom ersten Einsatz bis zur Übergabe.</p>
              <Button asChild size="lg" className={`mt-6 ${accent}`}><a href="#einsatzplan">Einsatzplan ansehen</a></Button>
            </div>
            <button
              type="button"
              className="absolute right-4 bottom-4 rounded-md border border-white/40 bg-black/75 px-3 py-1.5 text-sm text-white hover:bg-black"
              onClick={() => {
                const video = heroVideo.current
                if (!video) return
                if (video.paused) void video.play().catch(() => {})
                else video.pause()
              }}
            >
              {isPlaying ? 'Video pausieren' : 'Video abspielen'}
            </button>
          </section>
          <DemoSection id="einsatzplan" title="Wer arbeitet wo?">
            <p className="mb-4 text-neutral-300">Einsatzplan · Fiktive Beispielwoche</p>
            <ol className="grid gap-3 lg:grid-cols-3">
              {assignments.map(({ day, time, team, site, task }) => (
                <li key={`${day}-${time}`} className="rounded-lg border border-neutral-800 border-l-4 border-l-orange-500 bg-neutral-900 p-4">
                  <p className="text-sm font-semibold text-orange-400">{day} · {time}</p>
                  <h3 className="mt-2 text-lg font-bold">{team}</h3>
                  <p className="mt-1 text-neutral-200">{site}</p>
                  <p className="mt-1 text-sm text-neutral-300">{task}</p>
                </li>
              ))}
            </ol>
          </DemoSection>
          <DemoSection id="leistungen" title="Was wir bauen">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {services.map(({ title, text, icon: Icon }) => (
                <Card key={title} className="bg-neutral-900 text-neutral-100 ring-neutral-800">
                  <CardHeader>
                    <Icon aria-hidden="true" className="mb-2 text-orange-400" />
                    <CardTitle className="text-lg">{title}</CardTitle>
                    <CardDescription className="text-neutral-300">{text}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </DemoSection>
          <DemoSection id="projekte" title="Beispielprojekte">
            <DemoGallery projects={[
              { title: 'Rohbau · Gewerbehalle', image: '/demos/baucraft/rohbau.png', alt: 'Bauarbeiter vor einem Rohbau' },
              { title: 'Sanierung · Lindenweg', image: renovationImage, alt: 'Teilweise gefliestes Bad während der Sanierung' },
            ]} />
          </DemoSection>
          <DemoSection id="dokumentation" title="Digitale Baustellendokumentation">
            <figure className="rounded-xl border border-neutral-700 bg-neutral-900 p-4 sm:p-6">
              <figcaption className="mb-4 font-semibold text-orange-400">Sanierung Lindenweg · Demo mit fiktiven Daten</figcaption>
              <div className="grid gap-4 md:grid-cols-[2fr_1fr]">
                <ul className="divide-y divide-neutral-800 rounded-lg bg-neutral-950 px-4">
                  {['Wandverkleidung begonnen · Lea', 'Sanitärinstallation geprüft · Jonas', 'Estrich eingebracht · Mia'].map((entry, index) => (
                    <li key={entry} className="flex items-center gap-3 py-3">
                      <img src={index === 1 ? siteImage : renovationImage} alt="" loading="lazy" className="aspect-[4/3] w-16 rounded object-cover sm:w-24" />
                      <span>{entry}</span>
                    </li>
                  ))}
                </ul>
                <div className="rounded-lg bg-neutral-950 p-4">
                  <p className="font-semibold">Baufortschritt · 68 %</p>
                  <progress aria-label="Baufortschritt" value={68} max={100} className="mt-2 w-full accent-orange-500" />
                  <p className="mt-4 text-sm text-neutral-300">Nächster Schritt: Fliesen verlegen</p>
                </div>
              </div>
            </figure>
          </DemoSection>
          <DemoContact title="Projekt anfragen" description="Von der ersten Skizze bis zum Ausbau beginnt Ihr Bauvorhaben mit einem Gespräch." buttonClass={accent} />
        </main>
        <DemoFooter name="BauCraft" />
      </div>
    </div>
  )
}
