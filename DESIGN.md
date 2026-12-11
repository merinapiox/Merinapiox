# Design

Sistema visual de la web de NO2 Performance (`no2-performance/`). Producto y público en `PRODUCT.md`.

## Mundo
Una cabina de detailing de noche: techo de hexágonos LED que se encienden, superficies negras y luz blanca. Debajo conviven el taller y el código: la portada enseña el código real del CRM en un editor.

## Color
| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#000` | Fondo de página |
| `--bg2` | `#0b0b0b` | Bandas y superficies |
| `--panel` | `rgba(255,255,255,.035)` | Tarjetas y formularios |
| `--line` | `rgba(255,255,255,.1)` | Bordes y separadores |
| `--wax` | `#fff` | Texto principal, botones primarios |
| `--chrome` | `#cfcfcf` | Texto secundario |
| `--mute` | `#8a8a8a` | Texto terciario y placeholders |

Sin colores de acento: el contraste blanco/negro es la marca, como el logo. Solo los estados del panel usan color funcional (pendiente, terminado).

## Tipografía
- **Montserrat** 800 para titulares y 400–600 para texto. Es la letra del logo: decisión de marca, se mantiene aunque el detector la marque como muy usada.
- **JetBrains Mono** solo para código y nombres de tecnologías.
- Sin texto en contorno (`-webkit-text-stroke`): Montserrat muestra líneas internas. La segunda línea de un titular va en gris `#8f8f8f`.

## Logo
Recreado en SVG (`#no2-mark`, `#no2-full` en `index.html`). No sustituir por imagen ni rellenarlo con animaciones.

## Movimiento
Un momento principal: el techo LED se enciende y el editor escribe el código. Easing exponencial `cubic-bezier(.16,1,.3,1)`, sin rebotes. `prefers-reduced-motion` deja todo visible y estático.

## Excepciones aceptadas del detector
- `overused-font`: Montserrat es la letra del logo.
- `repeating-stripes-gradient`: es la textura de remolinos del antes/después de ejemplo; desaparece al poner fotos reales.
- `cramped-padding` en `.ed-top`: la línea de la pestaña activa se apoya a propósito en el borde.

## Rechazado por Jorge
Plateado/cromado, letras anchas «arqueadas» (Unbounded), NO2 que se rellena, coche dibujado en línea, colores de acento azul/naranja.
