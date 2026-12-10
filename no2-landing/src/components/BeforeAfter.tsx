import { m, useMotionValue, useMotionValueEvent, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import { MaskText } from './MaskText'
import { MirrorPanel, SwirledPanel } from './PaintPanel'

const clamp = (v: number) => Math.min(100, Math.max(0, v))

/**
 * Comparador antes/después.
 * - La posición es un MotionValue (0-100): mover el slider no re-renderiza React.
 * - Los paneles SVG están memoizados; solo cambia el clip-path de la capa superior
 *   y el transform del tirador.
 * - Pointer Events + setPointerCapture: ratón, dedo y lápiz con el mismo código.
 * - Accesible por teclado (role="slider", flechas, Inicio/Fin).
 */
export function BeforeAfter() {
  const frame = useRef<HTMLDivElement>(null)
  const pos = useMotionValue(50)
  const smooth = useSpring(pos, { stiffness: 400, damping: 40, mass: 0.3 })
  const clip = useTransform(smooth, (v) => `inset(0 0 0 ${v}%)`)
  const left = useTransform(smooth, (v) => `${v}%`)
  const beforeOpacity = useTransform(smooth, [0, 15], [0, 1])
  const afterOpacity = useTransform(smooth, [85, 100], [1, 0])

  // aria-valuenow se escribe directo en el DOM: accesible sin re-renders
  const handle = useRef<HTMLDivElement>(null)
  useMotionValueEvent(pos, 'change', (v) => handle.current?.setAttribute('aria-valuenow', String(Math.round(v))))

  const setFromEvent = (e: PointerEvent<HTMLDivElement>) => {
    const r = frame.current!.getBoundingClientRect()
    pos.set(clamp(((e.clientX - r.left) / r.width) * 100))
  }

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2
    const map: Record<string, number> = {
      ArrowLeft: pos.get() - step,
      ArrowRight: pos.get() + step,
      Home: 0,
      End: 100,
    }
    if (e.key in map) {
      e.preventDefault()
      pos.set(clamp(map[e.key]))
    }
  }

  return (
    <section id="comparador" className="relative bg-carbon px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-6 text-silver">01 · Resultado</p>
            <h2 className="font-display text-[clamp(2.2rem,5.5vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
              <MaskText inView lines={['De swirls', 'a espejo.']} />
            </h2>
          </div>
          <p className="max-w-sm text-silver">
            Desliza para ver cómo la corrección de pintura y el coating cerámico devuelven la nitidez del reflejo.
          </p>
        </div>

        <div
          ref={frame}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId)
            setFromEvent(e)
          }}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) setFromEvent(e)
          }}
          className="relative aspect-[4/5] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-[28px] ring-1 ring-line sm:aspect-[16/9]"
        >
          {/* Antes: base */}
          <div className="absolute inset-0">
            <SwirledPanel />
          </div>
          {/* Después: recortado */}
          <m.div style={{ clipPath: clip }} className="absolute inset-0 will-change-[clip-path]">
            <MirrorPanel />
          </m.div>

          <m.span style={{ opacity: beforeOpacity }} className="eyebrow absolute left-5 top-5 rounded-full bg-carbon/70 px-4 py-2 text-bone backdrop-blur md:left-8 md:top-8">
            Antes · Swirls
          </m.span>
          <m.span style={{ opacity: afterOpacity }} className="eyebrow absolute right-5 top-5 rounded-full bg-pure/90 px-4 py-2 text-carbon md:right-8 md:top-8">
            Después · Espejo cerámico
          </m.span>

          {/* Tirador */}
          <m.div
            ref={handle}
            role="slider"
            tabIndex={0}
            aria-label="Comparar antes y después"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={50}
            onKeyDown={onKey}
            style={{ left }}
            className="absolute inset-y-0 -ml-px w-0.5 bg-pure/90 outline-none"
          >
            <span className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-1.5 rounded-full bg-pure text-carbon shadow-[0_8px_40px_rgb(0_0_0/0.5)] ring-8 ring-pure/15 transition-transform duration-300 hover:scale-110">
              <svg width="8" height="12" viewBox="0 0 8 12" aria-hidden><path d="M6 1 1 6l5 5" stroke="currentColor" strokeWidth="1.6" fill="none" /></svg>
              <svg width="8" height="12" viewBox="0 0 8 12" aria-hidden><path d="m2 1 5 5-5 5" stroke="currentColor" strokeWidth="1.6" fill="none" /></svg>
            </span>
          </m.div>
        </div>

        <div className="mt-6 flex justify-between text-sm text-ash">
          <span>Pintura con micro-arañazos y hologramas</span>
          <span>Corrección + coating cerámico</span>
        </div>
      </div>
    </section>
  )
}
