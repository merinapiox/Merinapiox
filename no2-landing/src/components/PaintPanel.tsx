import { memo } from 'react'

/**
 * Panel de pintura generado en SVG (sin imágenes que descargar).
 * Ambas variantes comparten geometría para que el comparador encaje al píxel.
 * Se memoiza: el slider nunca provoca que se vuelva a renderizar.
 */

const W = 1600
const H = 900
// Foco de luz reflejado: los swirls son círculos concéntricos alrededor de él
const LX = 800
const LY = 320

function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

function buildSwirls() {
  const r = rng(42)
  const arcs: string[] = []
  for (let i = 0; i < 420; i++) {
    const radius = 40 + r() * 620
    const start = r() * Math.PI * 2
    const len = 0.15 + r() * 0.7
    const cx = LX + (r() - 0.5) * 60
    const cy = LY + (r() - 0.5) * 60
    const x1 = cx + radius * Math.cos(start)
    const y1 = cy + radius * Math.sin(start)
    const x2 = cx + radius * Math.cos(start + len)
    const y2 = cy + radius * Math.sin(start + len)
    arcs.push(`M${x1.toFixed(1)} ${y1.toFixed(1)}A${radius.toFixed(1)} ${radius.toFixed(1)} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`)
  }
  const scratches: string[] = []
  for (let i = 0; i < 40; i++) {
    const x = r() * W
    const y = r() * H
    const a = r() * Math.PI
    const l = 30 + r() * 140
    scratches.push(`M${x.toFixed(0)} ${y.toFixed(0)}l${(Math.cos(a) * l).toFixed(0)} ${(Math.sin(a) * l).toFixed(0)}`)
  }
  return { arcs: arcs.join(''), scratches: scratches.join('') }
}

const SWIRLS = buildSwirls()

function Base({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-paint`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1c1c20" />
          <stop offset="0.45" stopColor="#0d0d10" />
          <stop offset="1" stopColor="#050506" />
        </linearGradient>
        <linearGradient id={`${id}-crease`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fafafa" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fafafa" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fafafa" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}-paint)`} />
      {/* Arista de la carrocería */}
      <path d={`M0 620 C 400 560, 1100 540, ${W} 600`} stroke={`url(#${id}-crease)`} strokeWidth="2" fill="none" />
      <path d={`M0 622 C 400 562, 1100 542, ${W} 602 L ${W} ${H} L 0 ${H} Z`} fill="#000" opacity="0.35" />
    </>
  )
}

export const SwirledPanel = memo(function SwirledPanel() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <Base id="sw" />
      <defs>
        <filter id="sw-haze" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
        <radialGradient id="sw-fade" cx={LX / W} cy={LY / H} r="0.7">
          <stop offset="0" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="sw-mask">
          <rect width={W} height={H} fill="url(#sw-fade)" />
        </mask>
      </defs>
      {/* Reflejo del softbox: difuso y lechoso por la pintura dañada */}
      <g filter="url(#sw-haze)" opacity="0.55">
        <rect x={LX - 190} y={LY - 90} width="380" height="180" rx="16" fill="#d4d4d8" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={120 + i * 150} y={180 + i * 16} width="110" height="8" rx="4" fill="#fafafa" />
        ))}
      </g>
      <rect x="0" y="0" width={W} height={H} fill="#a1a1aa" opacity="0.06" />
      {/* Hologramas / swirls concéntricos alrededor del foco */}
      <g mask="url(#sw-mask)" fill="none" strokeLinecap="round">
        <path d={SWIRLS.arcs} stroke="#fafafa" strokeOpacity="0.45" strokeWidth="1.2" />
      </g>
      <path d={SWIRLS.scratches} stroke="#fafafa" strokeOpacity="0.22" strokeWidth="0.9" fill="none" />
    </svg>
  )
})

export const MirrorPanel = memo(function MirrorPanel() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <Base id="mr" />
      <defs>
        <linearGradient id="mr-box" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fafafa" />
          <stop offset="1" stopColor="#d4d4d8" />
        </linearGradient>
        <linearGradient id="mr-depth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      {/* Más profundidad de negro: el coating satura el color */}
      <rect width={W} height={H} fill="url(#mr-depth)" />
      {/* Softbox nítido, como un espejo */}
      <rect x={LX - 190} y={LY - 90} width="380" height="180" rx="6" fill="url(#mr-box)" />
      <rect x={LX - 190} y={LY - 2} width="380" height="4" fill="#09090b" opacity="0.7" />
      <rect x={LX - 2} y={LY - 90} width="4" height="180" fill="#09090b" opacity="0.7" />
      {/* Tubos de luz lejanos reflejados */}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={120 + i * 150} y={180 + i * 16} width="110" height="5" rx="2.5" fill="#fafafa" opacity={0.75 - i * 0.12} />
      ))}
      {/* Reflejo de la arista, limpio */}
      <path d="M0 640 C 400 580, 1100 560, 1600 620" stroke="#fafafa" strokeOpacity="0.18" strokeWidth="1" fill="none" />
    </svg>
  )
})
