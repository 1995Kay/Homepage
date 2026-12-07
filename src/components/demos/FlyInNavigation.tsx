import { useRef } from 'react'
import './FlyInNavigation.css'

export default function FlyInNavigation({ name, links }: {
  name: string
  links: { label: string; id: string }[]
}) {
  const menu = useRef<HTMLDialogElement>(null)

  return (
    <header className="border-b border-slate-700 bg-slate-900 text-cyan-200">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <a href="#start" className="text-xl font-bold">{name}</a>
        <button type="button" aria-haspopup="dialog" onClick={() => menu.current?.showModal()} className="rounded-md border border-cyan-400/40 px-4 py-2 hover:bg-cyan-400/10">
          Menü
        </button>
      </div>
      <dialog ref={menu} aria-label={`Menü für ${name}`} className="m-0 ml-auto h-dvh max-h-none w-full max-w-md overflow-y-auto bg-slate-900 p-6 text-cyan-100 backdrop:bg-slate-950/75 sm:p-10">
        <form method="dialog" className="mb-10 flex justify-end">
          <button className="rounded-md border border-cyan-400/40 px-4 py-2">Menü schließen</button>
        </form>
        <nav aria-label={`Navigation für ${name}`} className="grid gap-3">
          {links.map(({ label, id }, row) => (
            <a key={id} href={`#${id}`} aria-label={label} onClick={() => menu.current?.close()} className="block rounded-lg px-2 py-3 text-3xl font-bold hover:bg-cyan-400/10 sm:text-4xl">
              {Array.from(label, (letter, column) => (
                <span key={column} aria-hidden="true" className="demo-menu-letter inline-block" style={{ animationDelay: `${row * 55 + column * 23}ms` }}>
                  {letter === ' ' ? '\u00a0' : letter}
                </span>
              ))}
            </a>
          ))}
        </nav>
      </dialog>
    </header>
  )
}
