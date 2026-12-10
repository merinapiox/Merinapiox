import { m, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import type { PointerEvent } from 'react'
import { EASE_LUX, SPRING_SOFT, useFinePointer } from '../lib/motion'
import { MagneticButton } from './MagneticButton'
import { MaskText } from './MaskText'

const facts = [
  { k: 'Pulido', v: 'Corrección en 3 fases' },
  { k: 'Coating', v: 'Cerámico de dureza 9H' },
  { k: 'PPF', v: 'Film autorregenerante' },
]

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const fine = useFinePointer()
  const reduce = useReducedMotion()

  // Puntero normalizado a [-1, 1]; muelle para suavizar
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, SPRING_SOFT)
  const sy = useSpring(py, SPRING_SOFT)

  // Capas a distinta profundidad (px de desplazamiento máximo)
  const farX = useTransform(sx, (v) => v * -14)
  const farY = useTransform(sy, (v) => v * -10)
  const midX = useTransform(sx, (v) => v * 26)
  const midY = useTransform(sy, (v) => v * 16)
  const nearX = useTransform(sx, (v) => v * -8)
  const nearY = useTransform(sy, (v) => v * -6)

  // Al hacer scroll el hero se hunde ligeramente
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const sinkY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (!fine || reduce) return
    px.set((e.clientX / window.innerWidth) * 2 - 1)
    py.set((e.clientY / window.innerHeight) * 2 - 1)
  }

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={onMove}
      className="relative flex min-h-svh flex-col overflow-hidden bg-carbon"
    >
      {/* Capa lejana: luz de estudio */}
      <m.div aria-hidden style={{ x: farX, y: farY }} className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-20%] h-[80vh] w-[90vw] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(250_250_250/0.10),transparent)]" />
        {/* Tubos de luz del techo del estudio */}
        <div className="absolute left-[8%] top-[14%] flex w-[84%] -skew-x-12 justify-between opacity-60">
          {Array.from({ length: 5 }, (_, i) => (
            <span key={i} className="h-px w-[14%] bg-gradient-to-r from-transparent via-pure/70 to-transparent" />
          ))}
        </div>
      </m.div>

      {/* Capa media: superficie de carrocería con reflejos */}
      <m.div aria-hidden style={{ x: midX, y: midY }} className="pointer-events-none absolute inset-x-[-10%] bottom-[-55vh] h-[95vh]">
        <m.div style={{ y: sinkY }} className="relative h-full w-full">
          <div className="absolute inset-0 rounded-[50%] bg-[linear-gradient(180deg,#27272a_0%,#121214_22%,#09090b_60%)] shadow-[inset_0_1px_0_rgb(250_250_250/0.5),0_-40px_120px_-40px_rgb(250_250_250/0.18)]" />
          {/* Reflejo de los tubos sobre la "chapa" */}
          <div className="absolute inset-0 overflow-hidden rounded-[50%]">
            <div className="absolute left-[20%] top-[6%] h-[3px] w-[60%] rounded-full bg-gradient-to-r from-transparent via-pure/50 to-transparent blur-[1px]" />
            <div className="absolute left-[28%] top-[11%] h-[2px] w-[44%] rounded-full bg-gradient-to-r from-transparent via-silver/40 to-transparent" />
            {!reduce && (
              <div className="absolute top-0 h-[30%] w-[18%] bg-gradient-to-r from-transparent via-pure/10 to-transparent [animation:streak_7s_var(--ease-lux)_infinite]" />
            )}
          </div>
        </m.div>
      </m.div>

      {/* Contenido */}
      <m.div style={{ x: nearX, y: nearY, opacity: fade }} className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pt-28 pb-16 md:px-10">
        <m.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE_LUX, delay: 0.2 }}
          className="eyebrow mb-8 text-silver"
        >
          Estudio de detailing · Estética automotriz
        </m.p>

        <h1 className="font-display text-[clamp(3.2rem,11vw,10.5rem)] font-semibold leading-[0.9] tracking-[-0.045em]">
          <MaskText lines={['Precisión', 'en cada']} delay={0.3} />
          <MaskText lines={['reflejo.']} delay={0.48} lineClassName="chrome-text font-light italic pr-[0.08em]" />
        </h1>

        <div className="mt-12 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <m.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE_LUX, delay: 1 }}
            className="max-w-md text-base leading-relaxed text-silver md:text-lg"
          >
            Corrección de pintura, coating cerámico y PPF para quien entiende que el detalle no es un extra.
          </m.p>
          <m.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE_LUX, delay: 1.15 }}
            className="flex items-center gap-6"
          >
            <MagneticButton href="#presupuesto">Reservar cita</MagneticButton>
            <a href="#servicios" className="text-sm text-silver underline-offset-8 transition-colors hover:text-pure hover:underline">
              Ver servicios
            </a>
          </m.div>
        </div>
      </m.div>

      {/* Datos técnicos al pie */}
      <m.dl
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.4 }}
        className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-3 border-t border-line/80 px-6 md:px-10"
      >
        {facts.map((f) => (
          <div key={f.k} className="py-6 pr-4">
            <dt className="eyebrow text-ash">{f.k}</dt>
            <dd className="mt-2 font-display text-sm text-bone md:text-base">{f.v}</dd>
          </div>
        ))}
      </m.dl>
    </section>
  )
}
