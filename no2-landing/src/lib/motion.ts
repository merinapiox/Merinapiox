import { useSyncExternalStore } from 'react'

/** Curva "lux": salida rápida, aterrizaje largo. Igual que --ease-lux en CSS. */
export const EASE_LUX = [0.22, 1, 0.36, 1] as const

/** Muelles compartidos: todos los efectos de puntero usan los mismos valores. */
export const SPRING_SOFT = { stiffness: 120, damping: 20, mass: 0.6 }
export const SPRING_SNAP = { stiffness: 260, damping: 22, mass: 0.4 }

const finePointerQuery = '(hover: hover) and (pointer: fine)'

function subscribe(cb: () => void) {
  const mq = window.matchMedia(finePointerQuery)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

/** true en ratón/trackpad. Los efectos de cursor solo se montan aquí. */
export function useFinePointer() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(finePointerQuery).matches,
    () => false,
  )
}
