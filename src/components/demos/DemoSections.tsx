import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export function DemoBackButton() {
  return (
    <div className="flex justify-center px-5 py-3">
      <Button asChild variant="outline" className="border-current/30 bg-transparent text-inherit hover:bg-current/10 hover:text-inherit">
        <Link to="/branchen#handwerk">Zurück zu den Handwerk-Demos</Link>
      </Button>
    </div>
  )
}

export function DemoNavigation({ name, links, className, sidebar = false }: {
  name: string
  links: { label: string; id: string }[]
  className: string
  sidebar?: boolean
}) {
  return (
    <header className={className}>
      <div className={`mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4 ${sidebar ? 'md:sticky md:top-0 md:flex-col md:items-start md:gap-8 md:py-8' : ''}`}>
        <a href="#start" className="text-xl font-bold tracking-tight">{name}</a>
        <nav aria-label={`Navigation für ${name}`} className={`flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium ${sidebar ? 'md:flex-col md:gap-5' : ''}`}>
          {links.map(({ label, id }) => <a key={id} href={`#${id}`} className="underline-offset-4 hover:underline">{label}</a>)}
        </nav>
      </div>
    </header>
  )
}

export function DemoSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-titel`} className="mx-auto max-w-6xl scroll-mt-4 px-5 py-10 sm:py-16">
      <h2 id={`${id}-titel`} className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {children}
    </section>
  )
}

export function DemoGallery({ projects }: { projects: { title: string; image: string; alt: string }[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {projects.map(({ title, image, alt }) => (
        <figure key={title}>
          <img src={image} alt={alt} loading="lazy" className="aspect-[16/10] w-full rounded-xl object-cover" />
          <figcaption className="mt-2 font-semibold">{title}</figcaption>
        </figure>
      ))}
    </div>
  )
}

export function DemoContact({ title, description, buttonClass }: { title: string; description: string; buttonClass: string }) {
  return (
    <DemoSection id="kontakt" title={title}>
      <p className="mb-4 max-w-xl">{description}</p>
      <p className="mb-5 text-sm opacity-80">Fiktiver Betrieb · Für eine echte Anfrage geht es zur Kontaktseite von Kay Hansen.</p>
      <Button asChild className={buttonClass}><Link to="/#kontakt">Kay Hansen kontaktieren</Link></Button>
    </DemoSection>
  )
}

export function DemoFooter({ name }: { name: string }) {
  return (
    <footer className="border-t border-current/20">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-5 py-6 text-sm">
        <span>{name} · Fiktive Demowebsite</span>
        <Link to="/branchen" className="underline underline-offset-4">Zur Branchenübersicht</Link>
      </div>
    </footer>
  )
}
