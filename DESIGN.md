# Design

Sistema visual de la web de NO2 Performance (`no2-performance/`). Producto y público en `PRODUCT.md`.

## Mundo
Una cabina de detailing de noche: techo de hexágonos LED que se encienden, superficies negras, luz blanca y el verde lima del logo marcando lo que se puede tocar. Debajo conviven el taller y el código: la portada enseña el código real del CRM en un editor.

## Estructura
Portada con dos entradas (El taller / El software). Después, dos capítulos con título grande en cursiva y punto lima: **El taller** (servicios, antes/después, proceso, precios, reserva) y **El software** (código del CRM, cómo funciona, CRM y webs, planes, piloto). Cierra con Nosotros, FAQ y pie. El menú navega por capítulos; el logo va solo, sin PERFORMANCE.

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
| `--lime` | `#dcfe45` | Color del logo. Único acento: botones primarios, estado activo, segunda línea del titular, precio, palabras clave del código |
| `--lime-d` | `rgba(220,254,69,.14)` | Fondo de elementos activos y chips |

Texto sobre lima siempre en negro. Sin halos ni brillos de color (el detector los marca como decoración): las sombras son neutras y con desplazamiento.

## Tipografía
- **Montserrat** 800 para titulares y 400–600 para texto. El titular principal, el precio y PERFORMANCE van en cursiva para acompañar la inclinación del logo. Decisión de marca aprobada por Jorge, aunque el detector la marque como muy usada.
- **JetBrains Mono** solo para código y nombres de tecnologías.
- Sin texto en contorno (`-webkit-text-stroke`): Montserrat muestra líneas internas. La segunda línea de un titular va en gris `#8f8f8f`.

## Logo
Logo actual: NO² en cursiva verde lima, vectorizado del PNG de Jorge (`img/logo-no2.svg`, símbolos `#no2-mark` y `#no2-full` en `index.html`; el color viene de `currentColor`). El logo anterior en cajas blanco/negro queda en `img/` solo como referencia. No rellenarlo con animaciones.

## Movimiento
Un momento principal: el techo LED se enciende y el editor escribe el código. Easing exponencial `cubic-bezier(.16,1,.3,1)`, sin rebotes. `prefers-reduced-motion` deja todo visible y estático.

## Excepciones aceptadas del detector
- `overused-font`: Montserrat es la tipografía aprobada por Jorge.
- `repeating-stripes-gradient`: es la textura de remolinos del antes/después de ejemplo; desaparece al poner fotos reales.
- `cramped-padding` en `.ed-top`: la línea de la pestaña activa se apoya a propósito en el borde.

## Rechazado por Jorge
Plateado/cromado, letras anchas «arqueadas» (Unbounded), NO2 que se rellena, coche dibujado en línea, colores de acento azul/naranja (el acento es el lima del logo).
