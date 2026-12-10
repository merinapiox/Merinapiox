import { m, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import type { ComponentPropsWithoutRef, PointerEvent, ReactNode } from 'react'
import { SPRING_SNAP, useFinePointer } from '../lib/motion'

type Props = {
  children: ReactNode
  strength?: number
  variant?: 'light' | 'dark'
  href?: string
} & Omit<ComponentPropsWithoutRef<'button'>, 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart' | 'style'>

/**
 * Botón magnético: el contenedor sigue al cursor y el texto lo sigue el doble
 * (efecto de profundidad). Solo MotionValues → cero renders de React por frame.
 */
export function MagneticButton({ children, strength = 0.35, variant = 'light', href, className = '', ...rest }: Props) {
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  const active = fine && !reduce

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, SPRING_SNAP)
  const sy = useSpring(y, SPRING_SNAP)
  const tx = useTransform(sx, (v) => v * 0.5)
  const ty = useTransform(sy, (v) => v * 0.5)

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (!active) return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const onLeave = () => {
    x.set(0)
    y.set(0)
  }

  const tone =
    variant === 'light'
      ? 'bg-pure text-carbon hover:bg-bone'
      : 'bg-carbon text-pure ring-1 ring-line hover:ring-silver/60'
  const base = `sheen group inline-flex items-center gap-3 rounded-full px-8 py-4 font-display text-sm font-medium tracking-wide transition-colors duration-500 ${tone} ${className}`

  const inner = (
    <m.span style={{ x: tx, y: ty }} className="relative z-10 inline-flex items-center gap-3">
      {children}
      <span aria-hidden className="inline-block transition-transform duration-500 ease-lux group-hover:translate-x-1">
        →
      </span>
    </m.span>
  )

  if (href) {
    return (
      <m.a href={href} style={{ x: sx, y: sy }} onPointerMove={onMove} onPointerLeave={onLeave} className={base}>
        {inner}
      </m.a>
    )
  }
  return (
    <m.button style={{ x: sx, y: sy }} onPointerMove={onMove} onPointerLeave={onLeave} className={base} {...rest}>
      {inner}
    </m.button>
  )
}
