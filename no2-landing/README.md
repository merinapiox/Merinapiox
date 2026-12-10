# NO2 Performance · Landing de detailing

Landing de alto impacto para el estudio de detailing NO2 Performance.
React 19 + Vite + Tailwind CSS v4 + Framer Motion.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # salida en dist/
```

## Tokens de diseño (`src/index.css` → `@theme`)

| Token | Valor | Uso |
|---|---|---|
| `carbon` | `#09090B` | Fondo principal |
| `pure` | `#FAFAFA` | Texto y CTAs |
| `silver` | `#A1A1AA` | Texto secundario, reflejos |
| `bone` | `#F4F4F5` | Sección de contraste (servicios) |
| `graphite` / `line` / `ash` | `#18181B` / `#27272A` / `#52525B` | Superficies, bordes, texto terciario |
| `font-display` | Sora Variable | Titulares geométricos |
| `font-sans` | Inter Tight Variable | Texto |
| `ease-lux` | `cubic-bezier(0.22, 1, 0.36, 1)` | Curva común CSS y JS (`EASE_LUX`) |

## Arquitectura

```
App (LazyMotion domMax + MotionConfig reducedMotion="user")
├─ Nav            estado solo al cruzar 40px de scroll
├─ Hero           MaskText + parallax de 3 capas + MagneticButton
├─ BeforeAfter    slider con MotionValue + clip-path; paneles SVG memoizados
├─ Services       fila activa (estado) + tarjeta flotante (MotionValues)
├─ Process        useScroll → scaleY de la barra; 4 cambios de estado en total
├─ QuoteCTA       inputs con label flotante, chips con layoutId, estado enviado
└─ Footer
```

## Reglas para 60 fps

- Todo lo que depende del puntero o del scroll vive en `MotionValue`s: no hay renders de React por frame.
- Solo se animan `transform`, `opacity` y el `clip-path` del comparador.
- Los efectos de cursor (parallax, magnético, tarjeta flotante) solo se activan con puntero fino (`useFinePointer`); en móvil no se montan.
- Los paneles de pintura son SVG generados una vez y memoizados: cero imágenes que descargar.
- `prefers-reduced-motion` desactiva parallax, magnetismo y el barrido de luz.

## Pendiente

- Conectar el formulario de presupuesto a un backend o CRM (`QuoteCTA.tsx`, marcado con `TODO`).
- Sustituir los paneles SVG por fotos reales antes/después cuando las haya.
