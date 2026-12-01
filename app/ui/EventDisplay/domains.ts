// The threads of the work, by signal colour — breadth, not one project.
export type DomainKey = 'arquitectura' | 'pagos' | 'legacy' | 'plataforma' | 'equipo'

export type Domain = { key: DomainKey; name: string; tag: string; color: string }

export const DOMAINS: Domain[] = [
  { key: 'arquitectura', name: 'Arquitectura', tag: 'hexagonal, DDD, eventos', color: 'var(--cyan)' },
  { key: 'pagos', name: 'Pagos & ledger', tag: 'doble partida, resiliencia', color: 'var(--gold)' },
  { key: 'legacy', name: 'Legacy a fintech', tag: 'strangler fig acotado', color: 'var(--steel)' },
  { key: 'plataforma', name: 'Plataforma', tag: 'orientada a eventos, durable', color: 'var(--gold)' },
  { key: 'equipo', name: 'Equipo & estándares', tag: 'SDLC, ADRs, code review', color: 'var(--energy)' },
]

export const DOMAIN_COLOR: Record<DomainKey, string> = DOMAINS.reduce(
  (acc, d) => ({ ...acc, [d.key]: d.color }),
  {} as Record<DomainKey, string>,
)
