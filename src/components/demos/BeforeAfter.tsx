import { ChevronsLeftRight } from 'lucide-react'
import { useState } from 'react'

export default function BeforeAfter({ image }: { image: string }) {
  const [position, setPosition] = useState(50)

  return (
    <figure className="relative aspect-3/2 overflow-hidden rounded-2xl bg-[#e5dacb] sm:aspect-16/9">
      <div role="img" aria-label="Dasselbe Badezimmer vor der Sanierung mit offenen Wänden und danach mit hellen Fliesen und einem Waschtisch aus Holz" className="absolute inset-0">
        <div className="absolute inset-0 bg-position-[100%_center] bg-size-[200%_auto]" style={{ backgroundImage: `url(${image})` }} />
        <div className="absolute inset-0 bg-position-[0%_center] bg-size-[200%_auto]" style={{ backgroundImage: `url(${image})`, clipPath: `inset(0 ${100 - position}% 0 0)` }} />
        <span className="absolute top-3 left-3 rounded bg-stone-950/80 px-2 py-1 text-sm text-white">Vorher</span>
        <span className="absolute top-3 right-3 rounded bg-stone-950/80 px-2 py-1 text-sm text-white">Nachher</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={position}
        aria-label="Vorher und nachher vergleichen"
        aria-valuetext={`${position} Prozent Vorher-Ansicht`}
        onChange={(event) => setPosition(event.currentTarget.valueAsNumber)}
        className="peer absolute inset-0 m-0 size-full cursor-ew-resize appearance-none opacity-0 [&::-moz-range-thumb]:w-1 [&::-webkit-slider-thumb]:w-1 [&::-webkit-slider-thumb]:appearance-none"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow" style={{ left: `${position}%` }} />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[#35291f] shadow-md peer-focus-visible:ring-4 peer-focus-visible:ring-[#774a34]"
        style={{ left: `clamp(1.25rem, ${position}%, 100% - 1.25rem)` }}
      >
        <ChevronsLeftRight size={20} />
      </span>
    </figure>
  )
}
