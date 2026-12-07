import { Droplets, Flame, QrCode, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { DemoBackButton, DemoContact, DemoFooter, DemoGallery, DemoSection } from '@/components/demos/DemoSections'
import FlyInNavigation from '@/components/demos/FlyInNavigation'

const services = [
  { id: 'elektro', name: 'Elektro', description: 'Installationen, Verteilungen und Beleuchtung für Neubau und Modernisierung.', icon: Zap },
  { id: 'heizung', name: 'Heizung', description: 'Wärmepumpen und Heizsysteme passend zum Gebäude.', icon: Flame },
  { id: 'sanitaer', name: 'Sanitär', description: 'Trinkwasserinstallation, Leitungen und zeitgemäße Bäder.', icon: Droplets },
]
const links = [{ label: 'Tickets', id: 'tickets' }, { label: 'Leistungen', id: 'leistungen' }, { label: 'Projekte', id: 'projekte' }, { label: 'Material', id: 'material' }, { label: 'Service', id: 'kontakt' }]
const accent = 'bg-cyan-300 font-semibold text-slate-950 hover:bg-cyan-200'
const technicalRoom = '/demos/elektrosan/technikraum.png'
const heatPump = '/demos/elektrosan/waermepumpe.png'
const tickets = [
  { id: 'ES-104', title: 'Wärmepumpe meldet Störung', status: 'Neu', detail: 'Bergstraße 8 · Rückruf gewünscht, Fehlercode wurde übermittelt.' },
  { id: 'ES-103', title: 'Verteilung im Anbau prüfen', status: 'Eingeplant', detail: 'Lindenweg 12 · Vor-Ort-Termin am Mittwoch um 09:30 Uhr.' },
  { id: 'ES-102', title: 'Undichtes Eckventil tauschen', status: 'Erledigt', detail: 'Parkallee 4 · Ventil gewechselt und Dichtheit geprüft.' },
]
const materials = [
  { id: 'EL-042', name: 'Leitungsschutzschalter B16', stock: '24 Stück', shelf: 'Regal A-03' },
  { id: 'HZ-017', name: 'Pressfitting 22 mm', stock: '8 Stück', shelf: 'Regal B-02' },
  { id: 'SA-031', name: 'Absperrventil DN 15', stock: '16 Stück', shelf: 'Regal C-01' },
]

export default function ElektroSanPage() {
  return (
    <div id="start" className="min-h-dvh bg-slate-950 text-slate-100">
      <DemoBackButton />
      <FlyInNavigation name="ElektroSan" links={links} />
      <main>
        <section className="relative isolate overflow-hidden bg-slate-900">
          <img
            src="/demos/elektrosan/handwerker-team.jpg"
            alt="Das fiktive ElektroSan-Team im Betrieb"
            fetchPriority="high"
            className="absolute inset-x-0 top-0 -z-20 h-[min(60vw,16rem)] w-full object-cover object-right md:inset-0 md:size-full md:object-[75%_center]"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-slate-950/5 via-slate-950 to-slate-950 md:bg-linear-to-r md:from-slate-950 md:via-slate-950/75 md:to-slate-950/10" />
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-center px-5 pt-[min(57vw,15rem)] pb-10 md:min-h-[34rem] md:py-20">
            <p className="font-mono text-sm text-cyan-300">Elektro · Heizung · Sanitär</p>
            <h1 className="mt-3 max-w-xl text-4xl font-bold tracking-tight sm:text-6xl">Haustechnik, die zusammenarbeitet.</h1>
            <p className="mt-4 max-w-md text-lg text-slate-300">Vom Stromverteiler bis zur Wärmepumpe. ElektroSan plant und installiert Technik für moderne Gebäude.</p>
            <Button asChild size="lg" className={`mt-6 ${accent}`}><a href="#tickets">Service-Tickets ansehen</a></Button>
          </div>
        </section>
        <div className="mx-auto max-w-6xl px-5 py-8">
          <img src={technicalRoom} alt="Moderner Technikraum mit Leitungen und Elektroverteilung" loading="lazy" className="aspect-video w-full rounded-xl border border-cyan-500/30 object-cover sm:aspect-[21/9]" />
        </div>
        <div className="border-y border-slate-800 bg-slate-900/60">
          <DemoSection id="tickets" title="Service-Tickets im Überblick">
            <p className="mb-4 text-slate-300">Demo mit fiktiven Vorgängen. Öffnen Sie ein Ticket für die Details.</p>
            <div className="grid items-start gap-3 lg:grid-cols-3">
              {tickets.map(({ id, title, status, detail }) => (
                <details key={id} className="rounded-xl border border-slate-700 bg-slate-950 p-4">
                  <summary className="cursor-pointer marker:text-cyan-300">
                    <span className="font-mono text-sm text-cyan-300">{id} · {status}</span>
                    <span className="mt-2 block font-semibold">{title}</span>
                  </summary>
                  <p className="mt-3 border-t border-slate-800 pt-3 text-sm text-slate-300">{detail}</p>
                </details>
              ))}
            </div>
          </DemoSection>
        </div>
        <DemoSection id="leistungen" title="Leistungen im Überblick">
          <nav aria-label="Leistungsbereiche" className="mb-5 flex flex-wrap gap-3">
            {services.map(({ id, name }) => (
              <a key={id} href={`#${id}`} className="rounded-md border border-cyan-400/40 px-4 py-2 font-medium text-cyan-200 hover:bg-cyan-400/10">{name}</a>
            ))}
          </nav>
          <div className="grid gap-4 sm:grid-cols-3">
            {services.map(({ id, name, description, icon: Icon }) => (
              <Card key={id} id={id} className="scroll-mt-4 bg-slate-900 text-slate-100 ring-slate-700">
                <CardHeader>
                  <Icon aria-hidden="true" className="mb-2 text-cyan-300" />
                  <CardTitle className="text-lg">{name}</CardTitle>
                  <CardDescription className="text-slate-300">{description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </DemoSection>
        <DemoSection id="projekte" title="Moderne Haustechnik im Einsatz">
          <DemoGallery projects={[
            { title: 'Technikzentrale · Wohnanlage Nord', image: technicalRoom, alt: 'Technikraum mit modernen Anlagen und Leitungen' },
            { title: 'Wärmepumpe · Einfamilienhaus am Feld', image: heatPump, alt: 'Außeneinheit einer Wärmepumpe am Wohnhaus' },
          ]} />
        </DemoSection>
        <DemoSection id="material" title="Material und Lager im Blick">
          <figure className="rounded-xl border border-slate-700 bg-slate-900 p-4 sm:p-6">
            <figcaption className="mb-5 font-medium text-cyan-300">Lagervorschau · Fiktive Bestände</figcaption>
            <div className="grid gap-4 md:grid-cols-[2fr_1fr]">
              <ul className="divide-y divide-slate-800 rounded-lg bg-slate-950 px-4">
                {materials.map(({ id, name, stock, shelf }) => (
                  <li key={id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3">
                    <div><p className="font-medium">{name}</p><p className="text-sm text-slate-400">{id} · {shelf}</p></div>
                    <span className="text-sm font-semibold text-cyan-200">{stock}</span>
                  </li>
                ))}
              </ul>
              <div className="rounded-lg border border-dashed border-cyan-500/40 bg-slate-950 p-4">
                <QrCode aria-hidden="true" className="size-12 text-cyan-300" />
                <p className="mt-3 font-semibold">QR-Erfassung · Beispiel</p>
                <p className="mt-1 text-sm text-slate-300">Musterartikel EL-042 erkannt. Die Vorschau zeigt Artikel, Lagerplatz und Bestand.</p>
              </div>
            </div>
          </figure>
        </DemoSection>
        <DemoContact title="Kontakt und Service" description="Ob Modernisierung, Wartung oder Neuinstallation: Beschreiben Sie uns Ihr Anliegen." buttonClass={accent} />
      </main>
      <DemoFooter name="ElektroSan" />
    </div>
  )
}
