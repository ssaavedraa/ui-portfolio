'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { label: 'Trabajo', route: '/' },
  { label: 'Proyectos', route: '/projects' },
  { label: 'Contacto', route: '/contact' },
]

export function Header (): JSX.Element {
  const pathname = usePathname()

  return (
    <header className='fixed top-0 left-0 right-0 z-50 bg-ground border-b border-rule'>
      <div className='mx-auto flex h-[72px] max-w-[1180px] items-center justify-between px-6 md:px-10'>
        <Link
          href='/'
          aria-label='Santiago Saavedra — inicio'
          className='hidden text-[14px] font-semibold tracking-[-0.01em] text-ink sm:block'
        >
          Santiago&nbsp;Saavedra
        </Link>
        <nav>
          <ul className='flex items-center gap-5 sm:gap-7 md:gap-9'>
            {links.map(({ label, route }) => {
              const active =
                route === '/' ? pathname === '/' : pathname.startsWith(route)
              return (
                <li key={route}>
                  <Link
                    href={route}
                    aria-current={active ? 'page' : undefined}
                    className={`text-[14px] tracking-[-0.005em] transition-colors hover:text-ink ${
                      active ? 'text-cyan' : 'text-muted'
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
