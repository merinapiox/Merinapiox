# NO2 Performance · Paso 1: ordenar la oferta y validarla

## Catálogo y precios
Los precios viven en `js/data.js` y la web entera (tarjetas, calculadora, lista de precios, reserva y panel) se actualiza al cambiarlos. Son **orientativos** y hay que ajustarlos a tu zona y tus costes.

| Servicio | Desde | Tiempo | Varía por tamaño |
|---|---:|---|---|
| Lavado premium a mano | 49 € | 1,5 h | Sí |
| Limpieza interior completa | 89 € | 3 h | Sí |
| Detailing integral | 159 € | 5 h | Sí |
| Tratamiento cerámico | 349 € | 1 día | Sí |
| Corrección de pintura 1 paso | 249 € | 1 día | Sí |
| Corrección de pintura 2 pasos | 399 € | 2 días | Sí |
| Reparación de arañazos (por pieza) | 60 € | 1–2 h | No |
| Apple CarPlay y Android Auto | 149 € | 2 h | No |
| Insonorización 2 puertas | 180 € | 3 h | No |
| Insonorización 4 puertas | 320 € | 5 h | No |
| Web para concesionario | 690 € + 29 €/mes | 2–3 semanas | — |
| CRM / ERP para concesionario | 49 €/mes | 1 día | — |
| Pack web + CRM | 490 € + 69 €/mes | 2–3 semanas | — |

Multiplicador por tamaño: compacto ×1, berlina/SUV medio ×1,15, SUV grande/furgoneta ×1,3.

**Para revisar tú:** coste real de producto por servicio, horas que te lleva cada uno, y si cobras desplazamiento (servicio a domicilio).

## Validación con concesionarios (2 semanas)
Objetivo: hablar con **5 concesionarios pequeños** (menos de 150 coches) antes de programar el CRM.

1. Entra en la sección *Concesionarios* de la web y comparte el enlace `#piloto` por WhatsApp o en persona.
2. Las solicitudes llegan al panel (`admin.html` › Concesionarios). El panel ya resume cuál es el problema que más se repite.
3. Llama a cada uno con este guion (15 minutos):
   - ¿Cuántos coches tenéis en stock y cuánto rotan al mes?
   - ¿En qué portales publicáis (coches.net, Milanuncios, Wallapop…)? ¿Quién lo hace y cuánto tiempo le lleva?
   - ¿Usáis alguna herramienta de multipublicación o de gestión de stock? ¿Cuánto pagáis?
   - ¿Por dónde os llegan los leads y cómo los seguís? ¿Se os escapa alguno?
   - ¿Tenéis web propia? ¿Os trae clientes?
   - Si mañana tuvierais una herramienta que resolviera lo más pesado, ¿cuánto pagaríais al mes?
4. Apunta cada respuesta en el comentario del lead y mueve su estado (contactado → demo → piloto).

**Criterio para pasar al paso 3 (CRM):** al menos 3 de 5 dicen el mismo problema principal y 2 aceptan un piloto.

**Por verificar:** qué vía ofrecen coches.net, Milanuncios y Wallapop PRO a profesionales para cargar stock (API, fichero XML o solo a través de herramientas de multipublicación). Pregúntalo en las entrevistas y a los propios portales; marca qué se puede automatizar.

## Particulares
- Publica en Instagram el comparador antes/después y el enlace de reserva.
- Mide: reservas por semana, servicio más pedido, ticket medio (el panel lo calcula en «Facturación prevista»).
