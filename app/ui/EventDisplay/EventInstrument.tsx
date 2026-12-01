'use client'

import { useRef, useState } from 'react'
import { EventDisplay } from './EventDisplay'
import { DOMAINS, type DomainKey } from './domains'

export function EventInstrument (): JSX.Element {
  const [active, setActive] = useState<DomainKey | null>(null)
  const [offset, setOffset] = useState({ dx: 0, dy: 0 })
  const ref = useRef<HTMLDivElement>(null)

  function onMove (e: React.MouseEvent): void {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const nx = (e.clientX - r.left) / r.width - 0.5
    const ny = (e.clientY - r.top) / r.height - 0.5
    setOffset({ dx: nx * 16, dy: ny * 11 })
  }

  return (
    <div>
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => setOffset({ dx: 0, dy: 0 })}
        className="flex justify-center"
      >
        <EventDisplay activeDomain={active} dx={offset.dx} dy={offset.dy} />
      </div>

      <ul className="mt-6 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
        {DOMAINS.map((d) => {
          const on = active === d.key
          const faded = active && !on
          return (
            <li key={d.key}>
              <button
                type="button"
                onMouseEnter={() => setActive(d.key)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(d.key)}
                onBlur={() => setActive(null)}
                className={`flex w-full items-baseline gap-3 py-1 text-left transition-opacity ${
                  faded ? 'opacity-40' : 'opacity-100'
                }`}
              >
                <span
                  className="mt-[1px] h-[9px] w-[9px] shrink-0 transition-transform"
                  style={{ background: d.color, transform: on ? 'scale(1.5)' : 'scale(1)' }}
                  aria-hidden
                />
                <span>
                  <span className={`text-[15px] font-medium tracking-[-0.01em] ${on ? 'text-ink' : 'text-ink'}`}>
                    {d.name}
                  </span>
                  <span className="ml-2 font-mono text-[12px] text-muted">{d.tag}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
