import Link from 'next/link'
import { EventInstrument } from './ui/EventDisplay/EventInstrument'

const nowReadout: [string, string][] = [
  ['Rol', 'Backend Engineer'],
  ['Lugar', 'Littio'],
  ['Foco', 'Ledger event-driven, resiliencia'],
  ['Stack', 'Go, ejecución durable'],
]

// Engineering point of view, in Santiago's own voice. Drafts to confirm.
type Principle = { code: string; color: string; text: string }
const principles: Principle[] = [
  { code: 'SYS', color: 'var(--cyan)', text: 'Diseño sistemas y ordeno los que crecieron sin plan. La arquitectura es una decisión, no un accidente.' },
  { code: 'LEGACY', color: 'var(--gold)', text: 'El legacy no se reescribe de cero. Se acota y se estrangula por partes.' },
  { code: 'RESIL', color: 'var(--energy)', text: 'Un sistema resiliente no pierde eventos. Lo demás es negociable.' },
  { code: 'SHARE', color: 'var(--steel)', text: 'El conocimiento no sirve si no se comparte.' },
]

type Station = {
  years: string
  role: string
  company: string
  line: string
  stack: string[]
  color: string
  now?: boolean
}

// Factual career record (from the CV). Final wording is Santiago's to confirm.
const stations: Station[] = [
  {
    years: '2026 —',
    role: 'Backend Engineer',
    company: 'Littio',
    now: true,
    color: 'var(--cyan)',
    line: 'Diseño y construyo el motor de ledger de doble partida de una fintech: agnóstico de proveedor, orientado a eventos, sobre ejecución durable.',
    stack: ['Go', 'Ejecución durable', 'Event-driven'],
  },
  {
    years: '2026',
    role: 'Technical Lead',
    company: 'Covinoc',
    color: 'var(--gold)',
    line: 'Llevé una financiera de 70 años hacia fintech: hexagonal y DDD en monolito modular, un sistema orientado a eventos en AWS con DLQ y circuit breaker, y los documentos fundacionales del equipo.',
    stack: ['Java 21', 'Spring Boot', 'SQS', 'Redis', 'Hexagonal', 'DDD'],
  },
  {
    years: '2024–26',
    role: 'Principal Engineer',
    company: 'plug&lend',
    color: 'var(--gold)',
    line: 'Refactoricé un monolito Node a módulos por dominio, cerca de 40% menos deuda técnica, con CI, QA en el ciclo y estándares de code review.',
    stack: ['Node', 'Modular', 'CI', 'QA'],
  },
  {
    years: '2023–24',
    role: 'Frontend',
    company: 'Zemoga',
    color: 'var(--steel)',
    line: 'Frontend para clientes internacionales.',
    stack: ['Next.js', 'GraphQL'],
  },
  {
    years: '2022–23',
    role: 'Full Stack',
    company: 'somos Dando',
    color: 'var(--steel)',
    line: 'Integraciones SOAP para aprobación de crédito.',
    stack: ['NestJS', 'SOAP'],
  },
  {
    years: '2019–21',
    role: 'Electrónica a software',
    company: 'Huawei, U. El Bosque',
    color: 'var(--steel)',
    line: 'Ingeniero electrónico. De las señales y el hardware al software.',
    stack: ['Ingeniería electrónica'],
  },
]

type Work = { code: string; color: string; title: string; problem: string; built: string; tags: string[] }
const work: Work[] = [
  {
    code: 'PAGOS',
    color: 'var(--gold)',
    title: 'Un ledger de doble partida',
    problem: 'Una fintech necesita mover dinero de entrada y salida sin perder un evento ni quedar atada a un proveedor.',
    built: 'Un motor de ledger de doble partida, agnóstico de proveedor, orientado a eventos y sobre ejecución durable: reserva, captura, reverso y entrega con reintentos.',
    tags: ['Go', 'Event-driven', 'Ejecución durable'],
  },
  {
    code: 'ARQUITECTURA',
    color: 'var(--cyan)',
    title: 'De financiera a fintech',
    problem: 'Setenta años de legacy y un equipo de más de quince ingenieros sin estándares comunes.',
    built: 'Arquitectura hexagonal y DDD en un monolito modular con strangler fig hacia microservicios, un sistema orientado a eventos en AWS, y los documentos fundacionales (SDLC, ADRs, guías) que alinearon al equipo.',
    tags: ['Java 21', 'Hexagonal', 'DDD', 'AWS'],
  },
  {
    code: 'PLATAFORMA',
    color: 'var(--steel)',
    title: 'Un monolito que frenaba',
    problem: 'Un monolito Node con deuda que hacía lenta cada entrega.',
    built: 'Módulos por dominio con cerca de 40% menos deuda, CI, QA en el ciclo y estándares de code review; mentoría a ingenieros y tech leads.',
    tags: ['Node', 'Modular', 'CI', 'QA'],
  },
]

const contacts = [
  { label: 'ssaavedraa@santiagosaavedra.com.co', href: 'mailto:ssaavedraa@santiagosaavedra.com.co', primary: true },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ssaavedraa' },
  { label: 'GitHub', href: 'https://github.com/ssaavedraa' },
]

// avoid-ai-design-ignore: SD4m mono is the Collider world's readout face for real
// data (years, stack, figures, labels), the measurement grammar, not decorative chrome.
function Label ({ children }: { children: React.ReactNode }): JSX.Element {
  return (
    <h2 className='mb-9 font-mono text-[12px] tracking-[0.04em] text-muted'>
      / {children}
    </h2>
  )
}

export default function Home (): JSX.Element {
  return (
    <main className='mx-auto max-w-[1180px] px-6 md:px-10'>
      {/* Hero */}
      <section className='grid items-center gap-8 pt-[120px] pb-12 md:pt-[140px] lg:grid-cols-[0.82fr_1fr] lg:gap-10 lg:pb-16'>
        <div className='order-2 lg:order-1'>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src='/firma.svg' alt='Santiago Saavedra' width={424} height={144} className='w-[min(460px,78vw)] h-auto' />
          <h1 className='mt-8 max-w-[15ch] text-[36px] font-semibold leading-[1.02] tracking-[-0.03em] text-ink md:text-[58px]'>
            Diseño sistemas. Ordeno los que crecieron sin plan.
          </h1>
          <p className='mt-6 max-w-[48ch] text-[17px] md:text-[19px] leading-[1.5] text-gray'>
            Ingeniero de backend e infraestructura: pagos, arquitectura y los
            estándares que la sostienen.
          </p>
          <Link
            href='mailto:ssaavedraa@santiagosaavedra.com.co'
            className='mt-8 inline-flex items-center gap-2 border border-cyan/60 px-5 py-2.5 font-mono text-[13px] text-cyan transition-colors hover:bg-cyan/10'
          >
            <span className='h-[7px] w-[7px] bg-cyan' aria-hidden /> Escríbeme
          </Link>

          <dl className='mt-10 grid max-w-[340px] gap-y-2 border-t border-rule pt-6'>
            <div className='mb-1 font-mono text-[11px] tracking-[0.06em] text-muted'>EVENTO ACTUAL</div>
            {nowReadout.map(([k, v]) => (
              <div key={k} className='flex items-baseline gap-4 font-mono text-[13px]'>
                <dt className='w-[52px] shrink-0 text-muted'>{k}</dt>
                <dd className='tnum text-ink'>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className='order-1 lg:order-2'>
          <EventInstrument />
        </div>
      </section>

      <hr className='border-0 border-t border-rule-strong' />

      {/* Principles */}
      <section className='relative overflow-hidden py-16 md:py-24'>
        <div
          aria-hidden
          className='pointer-events-none absolute -right-40 top-10 hidden h-[560px] w-[560px] rounded-full border border-ring/60 lg:block'
        />
        <div
          aria-hidden
          className='pointer-events-none absolute -right-24 top-28 hidden h-[400px] w-[400px] rounded-full border border-ring/40 lg:block'
        />
        <div className='relative'>
          <Label>principios</Label>
          <ul className='grid gap-0'>
            {principles.map((p, i) => (
              <li
                key={p.code}
                className={`grid gap-3 py-7 md:grid-cols-[120px_1fr] md:gap-8 md:py-10 ${
                  i > 0 ? 'border-t border-rule' : ''
                }`}
              >
                <div className='flex items-center gap-2.5 pt-1'>
                  <span className='h-[10px] w-[10px]' style={{ background: p.color }} aria-hidden />
                  <span className='font-mono text-[12px] tracking-[0.08em] text-muted'>{p.code}</span>
                </div>
                <p className='max-w-[32ch] text-[24px] leading-[1.18] tracking-[-0.025em] text-ink md:text-[32px]'>
                  {p.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <hr className='border-0 border-t border-rule-strong' />

      {/* Trajectory */}
      <section className='py-16 md:py-24'>
        <Label>trayectoria</Label>
        <ol className='relative [--rail:66px] md:[--rail:128px]'>
          <span aria-hidden className='absolute top-0 bottom-0 left-[var(--rail)] w-px bg-rule-strong' />
          {stations.map((s) => (
            <li
              key={s.company + s.years}
              className='relative border-t border-rule py-7 md:py-9 pl-[calc(var(--rail)+26px)] md:pl-[calc(var(--rail)+40px)]'
            >
              <span className='tnum absolute left-0 top-[30px] md:top-[40px] font-mono text-[12px] md:text-[13px] text-muted'>
                {s.years}
              </span>
              <span
                aria-hidden
                className='absolute top-[32px] md:top-[42px] left-[var(--rail)] h-[10px] w-[10px] -translate-x-1/2'
                style={{ background: s.color }}
              />
              <h3 className='flex flex-wrap items-baseline gap-x-3 text-[20px] md:text-[24px] font-medium tracking-[-0.02em] text-ink'>
                <span>{s.role}</span>
                <span className='text-muted'>·</span>
                <span className='text-gray'>{s.company}</span>
                {s.now && (
                  <span className='font-mono text-[12px] tracking-[0.02em]' style={{ color: 'var(--cyan)' }}>
                    ahora
                  </span>
                )}
              </h3>
              <p className='mt-2.5 max-w-[62ch] text-[15px] md:text-[16px] leading-[1.55] text-gray'>{s.line}</p>
              <ul className='mt-3 flex flex-wrap gap-x-5 gap-y-1'>
                {s.stack.map((t) => (
                  <li key={t} className='font-mono text-[12px] text-muted'>{t}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <hr className='border-0 border-t border-rule-strong' />

      {/* Selected work */}
      <section className='py-16 md:py-24'>
        <Label>trabajo seleccionado</Label>
        <div className='grid gap-4 md:gap-5'>
          {work.map((w) => (
            <article
              key={w.title}
              className='panel-glow group relative border border-rule p-6 transition-colors hover:border-rule-strong md:p-9'
            >
              <span aria-hidden className='absolute left-0 top-0 h-[3px] w-14' style={{ background: w.color }} />
              <div className='grid gap-y-5 md:grid-cols-[minmax(0,26ch)_1fr] md:gap-x-12'>
                <div>
                  <div className='mb-3 flex items-center gap-2.5'>
                    <span className='h-[9px] w-[9px]' style={{ background: w.color }} aria-hidden />
                    <span className='font-mono text-[11px] tracking-[0.08em] text-muted'>{w.code}</span>
                  </div>
                  <h3 className='text-[23px] md:text-[27px] font-medium leading-[1.1] tracking-[-0.02em] text-ink'>
                    {w.title}
                  </h3>
                </div>
                <div className='max-w-[64ch]'>
                  <p className='text-[15px] md:text-[16px] leading-[1.55] text-muted'>{w.problem}</p>
                  <p className='mt-3 text-[15px] md:text-[17px] leading-[1.55] text-gray'>{w.built}</p>
                  <ul className='mt-5 flex flex-wrap gap-x-2 gap-y-2'>
                    {w.tags.map((t) => (
                      <li key={t} className='border border-rule px-2.5 py-1 font-mono text-[11px] text-muted'>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <hr className='border-0 border-t border-rule-strong' />

      {/* Contact */}
      <section className='py-16 md:py-24'>
        <Label>contacto</Label>
        <ul className='grid gap-y-3'>
          {contacts.map((c) => (
            <li key={c.href}>
              <Link
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
                className={`inline-block text-[18px] md:text-[20px] tracking-[-0.01em] underline decoration-rule-strong underline-offset-4 transition-colors hover:decoration-cyan ${
                  c.primary ? 'text-ink' : 'text-gray'
                }`}
              >
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <footer className='border-t border-rule py-8 font-mono text-[12px] tracking-[0.02em] text-muted'>
        Santiago Saavedra, Bogotá · {new Date().getFullYear()}
      </footer>
    </main>
  )
}
