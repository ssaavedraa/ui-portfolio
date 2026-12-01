import { DOMAINS, DOMAIN_COLOR, type DomainKey } from './domains'

// A particle-collision event display — the signature visual.
// SVG + CSS motion; hover a domain to isolate its tracks. Pointer parallax adds depth.

const CX = 322
const CY = 338

const RINGS = [
  { r: 58, op: 0.55, dash: '' },
  { r: 108, op: 0.3, dash: '2 6' },
  { r: 168, op: 0.42, dash: '' },
  { r: 228, op: 0.26, dash: '1 7' },
  { r: 286, op: 0.5, dash: '' },
  { r: 318, op: 0.16, dash: '2 10' },
]

const MODULES = Array.from({ length: 26 }, (_, i) => {
  const ring = i % 2 === 0 ? 168 : 228
  const a = (i * 47.3) % 360
  return { a, r: ring, w: i % 3 === 0 ? 9 : 6 }
})

const TICKS = Array.from({ length: 72 }, (_, i) => i * 5)

type Track = { angle: number; r: number; curve: number; domain: DomainKey; w: number; bright?: boolean }

const PRIMARIES: Track[] = [
  { angle: -62, r: 318, curve: 20, domain: 'arquitectura', w: 2.6, bright: true },
  { angle: -54, r: 300, curve: 14, domain: 'arquitectura', w: 2.1, bright: true },
  { angle: -47, r: 288, curve: 10, domain: 'arquitectura', w: 1.7, bright: true },
  { angle: 34, r: 300, curve: -26, domain: 'equipo', w: 2.2, bright: true },
  { angle: 48, r: 286, curve: -34, domain: 'equipo', w: 1.7, bright: true },
  { angle: 150, r: 292, curve: 30, domain: 'pagos', w: 1.9, bright: true },
  { angle: 206, r: 296, curve: -22, domain: 'plataforma', w: 1.7, bright: true },
]
const KEYS: DomainKey[] = ['arquitectura', 'pagos', 'legacy', 'plataforma', 'equipo']
const SPRAY: Track[] = Array.from({ length: 30 }, (_, i) => {
  const angle = (i * 137.5 + 8) % 360
  const r = 150 + ((i * 53) % 150)
  const curve = (((i * 73) % 92) - 46) * 1.05
  return { angle, r, curve, domain: KEYS[i % KEYS.length], w: 1.1 + (i % 3) * 0.25 }
})
const TRACKS = [...SPRAY, ...PRIMARIES]

function trackPath (t: Track): { d: string; len: number } {
  const a = (t.angle * Math.PI) / 180
  const ex = CX + t.r * Math.cos(a)
  const ey = CY + t.r * Math.sin(a)
  const mx = CX + t.r * 0.55 * Math.cos(a)
  const my = CY + t.r * 0.55 * Math.sin(a)
  const px = -Math.sin(a)
  const py = Math.cos(a)
  const cx = mx + px * t.curve
  const cy = my + py * t.curve
  const d = `M${CX} ${CY} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`
  const len = Math.round(t.r * 1.2 + Math.abs(t.curve))
  return { d, len }
}

const CAL: { a: number; ring: 0 | 1 }[] = []
for (let k = 0; k < 13; k++) {
  CAL.push({ a: -42 + k * 7, ring: 0 })
  if (k % 2 === 0) CAL.push({ a: -42 + k * 7, ring: 1 })
}

const READOUTS = [
  { label: 'ARQUITECTURA', value: 'hexagonal, DDD', y: 96 },
  { label: 'RESILIENCIA', value: 'event-driven', y: 236 },
  { label: 'ESTANDARES', value: 'SDLC, ADRs', y: 418 },
  { label: 'ORIGEN', value: 'electronica, 2019', y: 540 },
]

const round = (n: number): number => Math.round(n * 100) / 100

function polar (a: number, r: number): [number, number] {
  const rad = (a * Math.PI) / 180
  return [round(CX + r * Math.cos(rad)), round(CY + r * Math.sin(rad))]
}

const PARTICLES = Array.from({ length: 9 }, (_, i) => {
  const a = (i * 79.3 + 20) % 360
  const r = 92 + ((i * 61) % 206)
  const [x, y] = polar(a, r)
  const c = ['var(--cyan)', 'var(--gold)', 'var(--steel)'][i % 3]
  return { x, y, c, delay: (i * 0.42).toFixed(2) }
})

export function EventDisplay ({
  activeDomain = null,
  dx = 0,
  dy = 0,
}: {
  activeDomain?: DomainKey | null
  dx?: number
  dy?: number
}): JSX.Element {
  return (
    <svg
      viewBox="0 0 770 660"
      role="img"
      aria-label="Event display: trazas que salen de un núcleo a través de anillos de detector, con lecturas por dominio."
      className="w-full h-auto max-w-[640px] overflow-visible"
    >
      <defs>
        <filter id="evtGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* tick dial */}
      <g className="evt-ring" style={{ animationDelay: '260ms' }}>
        {TICKS.map((deg) => {
          const [x1, y1] = polar(deg, 286)
          const [x2, y2] = polar(deg, deg % 15 === 0 ? 272 : 280)
          return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--ring)" strokeWidth={1} opacity={0.5} />
        })}
      </g>

      {/* rings */}
      {RINGS.map((ring, i) => (
        <circle
          key={i}
          className="evt-ring"
          cx={CX}
          cy={CY}
          r={ring.r}
          fill="none"
          stroke="var(--ring)"
          strokeWidth={1}
          strokeDasharray={ring.dash || undefined}
          style={{ opacity: ring.op, animationDelay: `${i * 60}ms` }}
        />
      ))}

      {/* detector modules */}
      {MODULES.map((m, i) => {
        const [x, y] = polar(m.a, m.r)
        return (
          <rect
            key={i}
            className="evt-ring"
            x={x - m.w / 2}
            y={y - 3}
            width={m.w}
            height={6}
            fill="var(--ring)"
            opacity={0.5}
            transform={`rotate(${m.a} ${x} ${y})`}
            style={{ animationDelay: `${120 + i * 14}ms` }}
          />
        )
      })}

      {/* calorimeter energy bank */}
      {CAL.map((c, i) => {
        const r1 = c.ring === 0 ? 292 : 316
        const r2 = c.ring === 0 ? 312 : 332
        const [x1, y1] = polar(c.a, r1)
        const [x2, y2] = polar(c.a, r2)
        const dim = activeDomain && activeDomain !== 'equipo'
        return (
          <line
            key={i}
            className="evt-wedge"
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="var(--energy)"
            strokeWidth={8}
            style={{
              opacity: dim ? 0.1 : c.ring === 0 ? 0.9 : 0.55,
              transition: 'opacity 240ms ease',
              animationDelay: `${720 + i * 26}ms`,
            }}
          />
        )
      })}

      {/* parallax layer: tracks + particles + core */}
      <g style={{ transform: `translate(${dx}px, ${dy}px)`, transition: 'transform 220ms ease-out' }}>
        {TRACKS.map((t, i) => {
          const { d, len } = trackPath(t)
          const match = !activeDomain || activeDomain === t.domain
          const op = activeDomain ? (match ? 1 : 0.07) : t.bright ? 0.95 : 0.55
          return (
            <path
              key={i}
              className="evt-track"
              d={d}
              fill="none"
              stroke={DOMAIN_COLOR[t.domain]}
              strokeWidth={t.w}
              strokeLinecap="round"
              filter={t.bright || (activeDomain && match) ? 'url(#evtGlow)' : undefined}
              style={{
                // @ts-expect-error CSS custom props
                '--len': len,
                '--delay': `${100 + (i % 12) * 48}ms`,
                opacity: op,
                transition: 'opacity 240ms ease',
              }}
            />
          )
        })}

        {PARTICLES.map((p, i) => (
          <circle
            key={i}
            className="evt-twinkle"
            cx={p.x}
            cy={p.y}
            r={1.7}
            fill={p.c}
            style={{ animationDelay: `${p.delay}s`, opacity: activeDomain ? 0.06 : undefined }}
          />
        ))}

        {/* ambient echoes + core */}
        <circle className="evt-ripple" cx={CX} cy={CY} r={284} fill="none" stroke="var(--cyan)" strokeWidth={1.2} style={{ animationDelay: '1.8s' }} />
        <circle className="evt-ripple" cx={CX} cy={CY} r={284} fill="none" stroke="var(--steel)" strokeWidth={1} style={{ animationDelay: '5.3s' }} />
        <circle className="evt-pulse" cx={CX} cy={CY} r={24} fill="var(--cyan)" />
        <circle className="evt-core" cx={CX} cy={CY} r={18} fill="var(--cyan)" opacity={0.13} filter="url(#evtGlow)" />
        <circle className="evt-core" cx={CX} cy={CY} r={6} fill="#ffffff" filter="url(#evtGlow)" />
      </g>

      {/* leader-line readouts */}
      {READOUTS.map((rd) => {
        const rx = CX + 300
        return (
          <g key={rd.label} className="evt-label" style={{ animationDelay: '1000ms' }}>
            <line x1={CX + 250} y1={rd.y} x2={rx} y2={rd.y} stroke="var(--rule-strong)" strokeWidth={1} />
            <circle cx={CX + 250} cy={rd.y} r={2} fill="var(--steel)" />
            <text x={rx + 10} y={rd.y - 4} fill="var(--muted)" fontSize="12.5" fontFamily="var(--font-mono)" letterSpacing="0.06em">
              {rd.label}
            </text>
            <text x={rx + 10} y={rd.y + 15} fill="var(--ink)" fontSize="13.5" fontFamily="var(--font-mono)">
              {rd.value}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

export { DOMAINS }
