import { m, useMotionValueEvent, useScroll } from 'framer-motion'
import { useState } from 'react'
import { EASE_LUX } from '../lib/motion'

const links = [
  { href: '#comparador', label: 'Resultados' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#proceso', label: 'Proceso' },
]

export function Nav() {
  const { scrollY } = useScroll()
  // Solo re-render cuando cruza el umbral, no en cada píxel de scroll
  const [solid, setSolid] = useState(false)
  useMotionValueEvent(scrollY, 'change', (v) => {
    const next = v > 40
    if (next !== solid) setSolid(next)
  })

  return (
    <m.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: EASE_LUX, delay: 0.6 }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid ? 'bg-carbon/80 backdrop-blur-md border-b border-line/70' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-10">
        <a href="#top" className="flex items-baseline gap-2 font-display">
          <span className="text-lg font-semibold tracking-tight">NO2</span>
          <span className="eyebrow text-silver">Performance</span>
        </a>
        <ul className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="group relative text-sm text-silver transition-colors hover:text-pure">
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-pure transition-transform duration-500 ease-lux group-hover:origin-left group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#presupuesto"
          className="rounded-full border border-line px-5 py-2 text-sm transition-colors duration-500 hover:border-pure hover:bg-pure hover:text-carbon"
        >
          Reservar
        </a>
      </nav>
    </m.header>
  )
}
