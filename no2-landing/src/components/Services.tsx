import { AnimatePresence, m, useMotionValue, useSpring } from 'framer-motion'
import { useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { EASE_LUX, SPRING_SOFT, useFinePointer } from '../lib/motion'
import { MaskText } from './MaskText'

type Service = {
  name: string
  tagline: string
  price: string
  time: string
  specs: string[]
  /** Fondo de la vista previa: cada servicio tiene su "material" */
  swatch: string
}

const services: Service[] = [
  {
    name: 'Corrección de pintura',
    tagline: 'Eliminamos swirls, hologramas y micro-arañazos.',
    price: 'desde 350 €',
    time: '1–3 días',
    specs: ['Medición de espesor con galga', 'Pulido rotorbital en 1–3 fases', 'Inspección con luz de alta CRI'],
    swatch: 'bg-[conic-gradient(from_200deg_at_70%_30%,#09090b,#3f3f46,#09090b,#a1a1aa,#09090b)]',
  },
  {
    name: 'Coating cerámico',
    tagline: 'Brillo profundo y protección química duradera.',
    price: 'desde 590 €',
    time: '2–3 días',
    specs: ['Dureza 9H, efecto hidrofóbico', 'Curado controlado por infrarrojos', 'Mantenimiento programado incluido'],
    swatch: 'bg-[linear-gradient(160deg,#fafafa_0%,#a1a1aa_22%,#09090b_48%,#27272a_70%,#d4d4d8_100%)]',
  },
  {
    name: 'PPF',
    tagline: 'Film de poliuretano contra piedras y roces.',
    price: 'desde 1.200 €',
    time: '3–5 días',
    specs: ['Film transparente autorregenerante', 'Kit frontal o carrocería completa', 'Acabado brillo o satinado'],
    swatch: 'bg-[linear-gradient(115deg,#18181b_0%,#18181b_40%,#e4e4e7_50%,#18181b_60%,#18181b_100%)]',
  },
  {
    name: 'Detailing interior',
    tagline: 'Habitáculo higienizado y materiales nutridos.',
    price: 'desde 180 €',
    time: '1 día',
    specs: ['Limpieza a vapor y extracción', 'Hidratación de piel y plásticos', 'Ozono y tratamiento de olores'],
    swatch: 'bg-[radial-gradient(circle_at_30%_20%,#52525b,#18181b_55%,#09090b)]',
  },
]

/**
 * Lista de servicios con hover dinámico.
 * - Ratón: una tarjeta flotante sigue al cursor (transform + muelle) y la fila
 *   activa despliega su ficha técnica.
 * - Táctil: toque para desplegar; la tarjeta flotante no se monta.
 * - El estado React solo cambia al entrar en otra fila, nunca por frame.
 */
const CARD_W = 256
const CARD_H = 288

export function Services() {
  const fine = useFinePointer()
  const [active, setActive] = useState<number | null>(null)
  const list = useRef<HTMLDivElement>(null)

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, SPRING_SOFT)
  const sy = useSpring(y, SPRING_SOFT)

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!fine) return
    const r = list.current!.getBoundingClientRect()
    // X anclada a la columna derecha (no tapa la ficha) con un leve arrastre;
    // Y sigue al cursor. Todo vía transform.
    x.set(r.width - CARD_W - 140 + (e.clientX - r.left - r.width / 2) * 0.04)
    y.set(e.clientY - r.top - CARD_H / 2)
  }

  return (
    <section id="servicios" className="relative bg-bone px-6 py-28 text-carbon md:px-10 md:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="eyebrow mb-6 text-ash">02 · Servicios</p>
            <h2 className="font-display text-[clamp(2.2rem,5.5vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
              <MaskText inView lines={['Tratamientos', 'de estudio.']} />
            </h2>
          </div>
          <p className="max-w-xs text-sm text-ash">Precios orientativos con IVA incluido. El presupuesto final depende del estado y tamaño del vehículo.</p>
        </div>

        <div
          ref={list}
          onPointerMove={onMove}
          onPointerLeave={() => fine && setActive(null)}
          className="relative border-t border-carbon/15"
        >
          {services.map((s, i) => {
            const open = active === i
            return (
              <div
                key={s.name}
                onPointerEnter={() => fine && setActive(i)}
                className="relative border-b border-carbon/15"
              >
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setActive(open ? null : i)}
                  className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 py-8 text-left md:grid-cols-[4rem_1fr_auto] md:py-10"
                >
                  <span className="font-display text-sm text-ash">0{i + 1}</span>
                  <span
                    className={`font-display text-[clamp(1.6rem,4.2vw,3.4rem)] font-medium leading-none tracking-[-0.03em] transition-[transform,color] duration-700 ease-lux ${
                      open ? 'translate-x-3 text-carbon' : active !== null ? 'text-carbon/35' : 'text-carbon'
                    }`}
                  >
                    {s.name}
                  </span>
                  <span className="font-display text-sm tabular-nums text-ash md:text-base">{s.price}</span>
                </button>

                {/* Ficha técnica: grid-rows 0fr → 1fr, sin medir alturas en JS */}
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-700 ease-lux ${
                    open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className={`grid gap-6 pb-10 pl-[3.5rem] md:pl-[5rem] ${fine ? 'md:grid-cols-2 md:pr-[25rem]' : 'md:grid-cols-[1fr_1fr_auto]'}`}>
                      <p className="text-carbon/80">{s.tagline}</p>
                      <ul className="space-y-2 text-sm text-ash">
                        {s.specs.map((t) => (
                          <li key={t} className="flex gap-3">
                            <span className="mt-2 h-px w-3 shrink-0 bg-ash" />
                            {t}
                          </li>
                        ))}
                      </ul>
                      {!fine && <p className="eyebrow text-ash">{s.time}</p>}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}

          {/* Vista previa flotante (solo puntero fino) */}
          {fine && (
            <m.div
              aria-hidden
              style={{ x: sx, y: sy }}
              className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block"
            >
              <AnimatePresence>
                {active !== null && (
                  <m.div
                    key="card"
                    initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.85, rotate: 4 }}
                    transition={{ duration: 0.5, ease: EASE_LUX }}
                    className="h-72 w-64 overflow-hidden rounded-2xl bg-carbon text-pure shadow-[0_30px_80px_-20px_rgb(9_9_11/0.6)]"
                  >
                    <AnimatePresence mode="popLayout" initial={false}>
                      <m.div
                        key={active}
                        initial={{ y: '100%' }}
                        animate={{ y: '0%' }}
                        exit={{ y: '-100%' }}
                        transition={{ duration: 0.6, ease: EASE_LUX }}
                        className="flex h-full flex-col"
                      >
                        <div className={`sheen relative h-40 ${services[active].swatch}`}>
                          <span className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-carbon to-transparent" />
                        </div>
                        <div className="flex flex-1 flex-col justify-between p-5">
                          <p className="eyebrow text-silver">{services[active].time}</p>
                          <div className="flex items-end justify-between">
                            <p className="font-display text-lg leading-tight">{services[active].name}</p>
                          </div>
                          <p className="font-display text-2xl font-light tracking-tight">{services[active].price}</p>
                        </div>
                      </m.div>
                    </AnimatePresence>
                  </m.div>
                )}
              </AnimatePresence>
            </m.div>
          )}
        </div>
      </div>
    </section>
  )
}
