import { m } from 'framer-motion'
import { EASE_LUX } from '../lib/motion'

type Props = {
  lines: string[]
  className?: string
  lineClassName?: string
  delay?: number
  /** Animar al entrar en viewport (true) o al montar (false). */
  inView?: boolean
}

/**
 * Revelado con máscara: cada línea vive en un contenedor overflow-hidden y el
 * texto sube desde el 110%. Solo transform → compuesto en GPU.
 */
export function MaskText({ lines, className = '', lineClassName = '', delay = 0, inView = false }: Props) {
  const trigger = inView
    ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-12% 0px' } }
    : { initial: 'hidden', animate: 'show' }

  return (
    <m.span
      {...trigger}
      className={`block ${className}`}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: delay } } }}
    >
      {lines.map((line) => (
        <span key={line} className="block overflow-hidden pb-[0.08em]">
          <m.span
            className={`block will-change-transform ${lineClassName}`}
            variants={{
              hidden: { y: '110%', rotate: 2 },
              show: { y: '0%', rotate: 0, transition: { duration: 1.1, ease: EASE_LUX } },
            }}
          >
            {line}
          </m.span>
        </span>
      ))}
    </m.span>
  )
}
