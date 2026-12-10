# NO2 Performance · Web y panel

Web pública (detailing, pintura, CarPlay, insonorización, webs y CRM para concesionarios) con reservas online y un panel interno para el equipo.

**Coste: 0 €.** HTML, CSS y JavaScript sin dependencias ni compilación, alojado gratis, y Supabase (plan gratuito) como base de datos y login.

## Estructura
```
index.html          Web pública: túnel 3D, servicios, antes/después, concesionarios, calculadora, reserva
admin.html          Panel interno: reservas, clientes y leads de concesionarios
css/style.css       Estilos y efectos
js/config.js        Tus datos: Supabase, WhatsApp, Instagram, email, ciudad
js/data.js          Catálogo de servicios y precios (edita aquí)
js/api.js           Acceso a Supabase por REST (o modo demo con localStorage)
js/main.js          Efectos e interacción de la web
js/admin.js         Lógica del panel
supabase/schema.sql Tablas, seguridad (RLS) y función de franjas libres
img/                Logos originales y, cuando las tengas, fotos del antes/después
docs/plan-negocio.md Paso 1: catálogo, precios y guion de validación con concesionarios
```

## Probar en local
```bash
cd no2-performance
python3 -m http.server 8080   # o: npx serve
```
Abre http://localhost:8080. Sin configurar Supabase funciona en **modo demo**: las reservas se guardan en tu navegador y el panel (`/admin.html`, cualquier email y contraseña) las muestra.

## Pasar a producción (gratis)
1. **Supabase:** crea un proyecto en supabase.com, abre *SQL Editor* y ejecuta `supabase/schema.sql`.
2. En *Authentication › Users* crea tu usuario y desactiva el registro público (*Providers › Email › Allow new users to sign up*).
3. Copia *Project URL* y *anon public key* (*Project Settings › API*) en `js/config.js`, junto con tu WhatsApp, Instagram y email.
4. **Hosting:** sube esta carpeta a Netlify, Cloudflare Pages o GitHub Pages (los tres gratis). En Netlify basta con arrastrar la carpeta.
5. Opcional: dominio propio (~10 €/año) apuntando al hosting.

La *anon key* es pública por diseño. La seguridad la ponen las políticas RLS: la web solo puede **crear** reservas y leads; leer y modificar requiere iniciar sesión.

## Siguientes pasos
- Fotos reales del antes/después: guárdalas en `img/` y pon sus rutas en `fotoAntes` y `fotoDespues` de `js/config.js`.
- Avisos automáticos (email o WhatsApp) al recibir una reserva con una Edge Function de Supabase.
- Paso 3 del plan: convertir el panel en CRM multiempresa con stock de vehículos.
