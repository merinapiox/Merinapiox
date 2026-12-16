# Product

<!-- impeccable:product-schema 1 -->

Escrito a partir de las respuestas de Jorge en el hilo del proyecto (10-12-2026). Lo marcado como *abierto* aún no está decidido.

## Platform

web

## Stack
Web pública y panel en HTML, CSS y JavaScript sin dependencias ni compilación (`no2-performance/`), con Supabase (plan gratuito) para reservas, leads y login. Requisito de Jorge: coste cero. El CRM para concesionarios se construirá con TypeScript, Next.js y Supabase (PostgreSQL en la UE).

## Users
- **Particulares** con coche que buscan detailing, corrección de pintura, reparación de arañazos, Apple CarPlay / Android Auto o insonorización de puertas. Llegan sobre todo por Instagram y quieren ver precio orientativo y reservar sin llamar.
- **Concesionarios pequeños** (menos de 150 coches) que necesitan web propia, publicar stock en portales (coches.net, Milanuncios, Wallapop) y no perder leads.
- **Jorge (y su futuro equipo)** gestionando citas, clientes y leads desde el panel interno.

## Product Purpose
NO2 Performance empezó como negocio de detailing de Jorge y quiere crecer hacia servicios de electrónica y confort y hacia software para concesionarios (web + CRM/ERP), con ingresos recurrentes. Éxito a corto plazo: reservas de particulares desde la web y 5 concesionarios entrevistados, de los que al menos 2 aceptan un piloto.

## Positioning
Un único interlocutor que conoce los coches desde el taller y además desarrolla el software (Jorge estudia DAM y trabaja en infraestructura cloud). Taller y estudio de software en la misma marca.

## Operating Context
Jorge trabaja solo de momento y es becario en NTT Data. El proyecto también se reutilizará en trabajos de clase del ciclo DAM.

## Capabilities and Constraints
- Web: servicios separados para particulares y concesionarios, calculadora de precios, reserva con franjas horarias, solicitud de piloto gratuito para concesionarios, panel con reservas, clientes y leads.
- Precios en `no2-performance/js/data.js`: **orientativos, sin confirmar por Jorge**.
- *Abierto:* cómo publicar en los portales (API, fichero XML o herramienta de multipublicación). Se valida en las entrevistas.
- *Abierto:* WhatsApp, Instagram, email y ciudad reales (`js/config.js`).

## Brand Commitments
- Nombre: NO2 Performance.
- Logo actual (11-12-2026): NO² en cursiva, verde lima #DCFE45 sin fondo (`no2-performance/img/logo-no2-lima.png`, vector en `logo-no2.svg`). El logo anterior en cajas blanco/negro queda como referencia.
- Negro de base con el verde lima del logo como acento. Jorge rechazó: plateado/cromado, letras en contorno, tipografías anchas «arqueadas», el NO2 que se rellena y el coche dibujado en línea.
- Le gustan: la estructura, las transiciones, la navegación translúcida y mostrar el código real del CRM.

## Evidence on Hand
- Logos originales (JPG 500×500).
- **No hay** fotos reales de trabajos, testimonios ni clientes todavía. No inventarlos. El antes/después espera fotos de Jorge (`fotoAntes` / `fotoDespues` en `js/config.js`).
- El código del editor de la portada es de ejemplo: el CRM aún no está construido.

## Product Principles
1. Precio claro antes de empezar: nada de sorpresas.
2. Validar antes de construir: el CRM se programa cuando los concesionarios confirman el problema.
3. Coste cero mientras no haya ingresos.
4. Mostrar el trabajo real (fotos propias, código propio), nunca resultados inventados.
