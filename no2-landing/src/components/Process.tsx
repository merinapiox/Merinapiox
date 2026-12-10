import { m, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import { EASE_LUX } from '../lib/motion'
import { MaskText } from './MaskText'

const steps = [
  {
    title: 'Diagnóstico',
    text: 'Inspección bajo luz de alta CRI y medición de espesor de pintura panel a panel. Sabemos cuánto barniz hay antes de tocarlo.',
    meta: '30–45 min',
  },
  {
    title: 'Descontaminación',
    text: 'Lavado a dos cubos con prelavado de espuma, descontaminante férrico y clay bar para dejar la superficie desnuda.',
    meta: '2–3 h',
  },
  {
    title: 'Corrección',
    text: 'Pulido rotorbital por fases: corte, refinado y abrillantado. Eliminamos defectos retirando el mínimo de barniz posible.',
    meta: '1–2 días',
  },
  {
    title: 'Protección y entrega',
    text: 'Aplicación de coating cerámico o PPF, curado por infrarrojos y entrega con guía de mantenimiento personalizada.',
    meta: '1 día',
  },
]

/**
 * Timeline con progreso ligado al scroll.
 * useScroll → scaleY de la barra (transform puro). El índice activo solo
 * actualiza estado cuando cambia de paso: 4 renders en todo el recorrido.
 */
export function Process() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 65%', 'end 65%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 })
  const percent = useTransform(progress, (v) => `${Math.round(v * 100)}`.padStart(2, '0'))

  const [current, setCurrent] = useState(-1)
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const idx = Math.min(steps.length - 1, Math.floor(v * steps.length + 0.15))
    const next = v <= 0 ? -1 : idx
    if (next !== current) setCurrent(next)
  })

  return (
    <section id="proceso" className="relative bg-carbon px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-[0.9fr_1.1fr]">
        <div className="md:sticky md:top-32 md:self-start">
          <p className="eyebrow mb-6 text-silver">03 · Proceso</p>
          <h2 className="font-display text-[clamp(2.2rem,5.5vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
            <MaskText inView lines={['Cuatro fases.', 'Cero atajos.']} />
          </h2>
          <p className="mt-8 max-w-sm text-silver">Cada coche sigue el mismo protocolo técnico, documentado con fotos en cada paso.</p>
          <div className="mt-12 hidden items-baseline gap-3 md:flex">
            <m.span className="font-display text-6xl font-light tabular-nums tracking-tight">{percent}</m.span>
            <span className="eyebrow text-ash">% completado</span>
          </div>
        </div>

        <div ref={ref} className="relative pl-12 md:pl-16">
          {/* Raíl + progreso */}
          <span className="absolute left-[7px] top-2 bottom-2 w-px bg-line" />
          <m.span
            style={{ scaleY: progress }}
            className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-silver via-pure to-pure"
          />

          <ol className="space-y-24 md:space-y-32">
            {steps.map((s, i) => {
              const on = i <= current
              return (
                <li key={s.title} className="relative">
                  <span
                    className={`absolute -left-12 top-1.5 size-[15px] rounded-full border transition-[background-color,border-color,box-shadow] duration-700 md:-left-16 ${
                      on ? 'border-pure bg-pure shadow-[0_0_0_6px_rgb(250_250_250/0.08)]' : 'border-ash bg-carbon'
                    }`}
                  />
                  <m.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-20% 0px' }}
                    transition={{ duration: 1, ease: EASE_LUX }}
                  >
                    <div className="mb-4 flex items-baseline justify-between gap-6">
                      <span className="eyebrow text-ash">Paso 0{i + 1}</span>
                      <span className="eyebrow text-ash">{s.meta}</span>
                    </div>
                    <h3
                      className={`font-display text-3xl font-medium tracking-[-0.02em] transition-colors duration-700 md:text-4xl ${
                        on ? 'text-pure' : 'text-ash'
                      }`}
                    >
                      {s.title}
                    </h3>
                    <p className="mt-4 max-w-lg leading-relaxed text-silver">{s.text}</p>
                  </m.div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
