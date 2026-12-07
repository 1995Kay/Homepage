import { Button } from '@/components/ui/button'
import BeforeAfter from '@/components/demos/BeforeAfter'
import { DemoBackButton, DemoContact, DemoFooter, DemoNavigation, DemoSection } from '@/components/demos/DemoSections'

const links = [{ label: 'Kundenportal', id: 'kundenportal' }, { label: 'Vorher & Nachher', id: 'vergleich' }, { label: 'Referenzen', id: 'referenzen' }, { label: 'Leistungen', id: 'leistungen' }, { label: 'Beratung', id: 'kontakt' }]
const accent = 'bg-[#774a34] text-white hover:bg-[#5e3727]'
const interior = '/demos/wohnwerk/innenausbau.png'
const bathroom = '/demos/wohnwerk/bad-vergleich.png'

export default function WohnWerkPage() {
  return (
    <div id="start" className="min-h-dvh bg-[#f7f1e8] text-[#35291f]">
      <DemoBackButton />
      <DemoNavigation name="WohnWerk" links={links} className="border-b border-[#d7c6b4] bg-[#f7f1e8]" />
      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 md:grid-cols-2 md:py-16">
          <div>
            <p className="font-medium text-[#774a34]">Sanierung und Innenausbau</p>
            <h1 className="mt-3 font-serif text-5xl leading-tight sm:text-6xl">Räume modernisieren. Werte steigern.</h1>
            <p className="mt-4 max-w-md text-lg">Verfolgen Sie Ihre Sanierung vom ersten Rückbau bis zur Übergabe. Im Kundenportal sehen Sie, was erledigt ist und was als Nächstes ansteht.</p>
            <Button asChild size="lg" className={`mt-6 ${accent}`}><a href="#kundenportal">Kundenansicht entdecken</a></Button>
          </div>
          <img src={interior} alt="Renovierter Wohnraum mit Eichenparkett und Einbauregal" className="aspect-[4/3] w-full rounded-t-full rounded-b-lg object-cover" fetchPriority="high" />
        </section>

        <DemoSection id="kundenportal" title="Ihre Sanierung auf einen Blick">
          <figure className="grid overflow-hidden rounded-2xl border border-[#d7c6b4] bg-white md:grid-cols-[2fr_1fr]">
            <figcaption className="px-5 pt-5 text-sm font-medium text-[#774a34] sm:px-8 sm:pt-8 md:col-span-2">Kundenansicht · Fiktive Projektdaten</figcaption>
            <div className="p-5 sm:p-8">
              <h3 className="font-serif text-3xl">Badumbau am Stadtpark</h3>
              <p className="mt-4 font-medium">Baufortschritt · 75 %</p>
              <progress aria-label="Baufortschritt" max={100} value={75} className="mt-2 w-full accent-[#774a34]" />
              <ol className="mt-4 divide-y divide-[#d7c6b4]">
                <li className="py-2">Rückbau und Vorbereitung · Abgeschlossen</li>
                <li className="py-2">Fliesen und Oberflächen · In Arbeit</li>
                <li className="py-2">Armaturen und Übergabe · Geplant</li>
              </ol>
            </div>
            <div className="bg-[#eee3d5] p-5 sm:p-8">
              <h4 className="font-semibold">Letztes Update</h4>
              <p className="mt-2">Die Wandfliesen sind gesetzt. Am Donnerstag beginnt die Verfugung.</p>
              <h4 className="mt-5 font-semibold">Nächster Termin</h4>
              <p className="mt-2">Gemeinsame Begehung · Freitag, 15:00 Uhr</p>
            </div>
          </figure>
        </DemoSection>

        <DemoSection id="vergleich" title="Ein Bad vor und nach dem Umbau">
          <BeforeAfter image={bathroom} />
        </DemoSection>

        <DemoSection id="referenzen" title="Abgeschlossene Beispielprojekte">
          <div className="grid gap-5 sm:grid-cols-2">
            <figure>
              <img src={interior} alt="Fertig renovierter Wohnbereich in warmen Naturtönen" loading="lazy" className="aspect-[16/10] w-full rounded-xl object-cover" />
              <figcaption className="mt-2 font-medium">Innenausbau · Altbauwohnung Eichenhof</figcaption>
            </figure>
            <figure>
              <div role="img" aria-label="Fertiges Bad mit hellen Fliesen und Messingarmaturen" className="aspect-[16/10] w-full rounded-xl bg-position-[100%_center] bg-size-[200%_auto]" style={{ backgroundImage: `url(${bathroom})` }} />
              <figcaption className="mt-2 font-medium">Badumbau · Wohnung am Stadtpark</figcaption>
            </figure>
          </div>
        </DemoSection>

        <DemoSection id="leistungen" title="Leistungen für Ihr Zuhause">
          <dl className="grid gap-4 sm:grid-cols-3">
            {[
              ['Badumbau', 'Durchdachte Grundrisse, pflegeleichte Oberflächen und zeitlose Armaturen.'],
              ['Innenausbau', 'Trockenbau, Böden und Einbauten passend zur Architektur.'],
              ['Renovierung', 'Wände, Decken und Oberflächen sorgfältig erneuern.'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-xl border border-[#d7c6b4] bg-[#eee3d5] p-5">
                <dt className="font-serif text-2xl">{title}</dt><dd className="mt-2">{text}</dd>
              </div>
            ))}
          </dl>
        </DemoSection>

        <DemoContact title="Beratung anfragen" description="Besprechen Sie Ihre Räume, Wünsche und den passenden Zeitrahmen für Ihre Sanierung." buttonClass={accent} />
      </main>
      <DemoFooter name="WohnWerk" />
    </div>
  )
}
