# INTENT — Plataforma del Salón de Eventos

## 1. Propósito general

Administrar un salón de eventos (bodas, XV años, bautizos, etc.). El proyecto crecerá por fases; la **Fase 1** es la presencia web pública del salón.

## 2. Fase 1 — Sitio web público (alcance actual)

### Objetivo
Diseñar y construir una página web elegante e impactante que presente el salón, muestre los tipos de eventos que se ofrecen y facilite que un cliente potencial nos contacte.

### Qué debe lograr
- Causar una primera impresión de lujo y calidez (elegante, "wow").
- Mostrar el salón con fotografías y video propios (serán proporcionados por el cliente).
- Comunicar claramente qué eventos ofrecemos.
- Convertir visitas en contactos (WhatsApp / correo) con el menor esfuerzo posible.

### Secciones previstas
1. **Hero** — video o imagen a pantalla completa, nombre del salón, llamado a la acción ("Cotiza tu evento").
2. **Eventos que ofrecemos** — bodas, fiestas de XV años, bautizos y otros (comuniones, cumpleaños, graduaciones, eventos corporativos; por confirmar).
3. **El salón / Instalaciones** — galería de imágenes y video, capacidad, servicios incluidos.
4. **Galería** — imágenes con lightbox y transiciones suaves.
5. **Contacto** — ver sección 3.
6. **Footer** — redes sociales, ubicación (mapa), derechos.

### Requisitos de diseño
- Estética elegante: tipografía refinada (serif para títulos + sans para texto), paleta sobria (p. ej. marfil, dorado/champagne, negro/azul profundo; por confirmar).
- Imágenes y video como protagonistas.
- Transiciones y animaciones sutiles (fade, parallax suave, reveal al hacer scroll) sin sacrificar rendimiento.
- **Responsive, mobile-first**: prioridad en móviles (Android e iOS), luego tablet y escritorio.
- Rendimiento: imágenes optimizadas (WebP/AVIF, lazy loading), video comprimido, carga rápida en redes móviles.
- Accesibilidad básica (contraste, textos alternativos, navegación por teclado).
- Compatibilidad con Safari iOS y Chrome Android (cuidar `autoplay` de video: `muted`, `playsinline`, y la altura `100vh`/`dvh`).

### Requisitos de contacto (obligatorios)
- **2 teléfonos**, cada uno con enlace directo a **WhatsApp** (`https://wa.me/<número>?text=<mensaje prellenado>`).
- **1 correo electrónico** con enlace `mailto:`.
- Botón flotante de WhatsApp visible en móvil.
- Los números y el correo se configuran en un solo lugar para cambiarlos fácilmente.

### Hosting y restricciones técnicas
- Se hospedará en un **servidor gratuito** → sitio **estático** (HTML + CSS + JS, sin backend).
- Opciones candidatas: GitHub Pages, Cloudflare Pages, Netlify, Vercel.
- Sin dependencias de pago. Formulario de contacto, si se agrega, vía servicio gratuito (p. ej. Formspree) o simplemente enlaces a WhatsApp/correo.
- Preparado para reutilizarse más adelante como parte de un sistema mayor.

## 3. Datos pendientes por proporcionar
- [ ] Nombre del salón y eslogan
- [ ] Logotipo
- [ ] Imágenes y videos
- [ ] Teléfono 1 y Teléfono 2 (con lada/código de país)
- [ ] Correo electrónico
- [ ] Dirección y ubicación (mapa)
- [ ] Redes sociales (Facebook, Instagram, TikTok)
- [ ] Tipos de evento definitivos y servicios incluidos
- [ ] Capacidad del salón y paquetes/precios (si se publicarán)
- [ ] Preferencia de paleta de colores / referencias de estilo
- [ ] Dominio propio (opcional; si no, subdominio gratuito)

## 4. Fases futuras (fuera de alcance por ahora)
Aún no definidas. Posibles: calendario de disponibilidad, cotizador, reservaciones y apartados, gestión de clientes y pagos, panel administrativo. Se definirán cuando la Fase 1 esté concluida.

## 5. Criterios de éxito de la Fase 1
- El sitio se ve y se siente elegante en móvil (Android/iOS), tablet y escritorio.
- Los botones de WhatsApp (x2) y el correo funcionan correctamente.
- Carga rápida en móvil (objetivo: Lighthouse > 90 en rendimiento y accesibilidad).
- Publicado en un hosting gratuito con URL accesible.
- Fácil de actualizar (cambiar fotos, textos y contactos sin reescribir el sitio).

## 6. Enfoque técnico propuesto
HTML5 + CSS moderno + JavaScript vanilla (sin framework, para máxima simplicidad y velocidad), estructura de carpetas:

```
salon-de-eventos/
├─ INTENT.md
├─ index.html
├─ css/
├─ js/
└─ assets/
   ├─ img/
   └─ video/
```

## 7. Identidad de marca (fuente: `docs/manualdemarDIALVORE.pdf`)
- **Marca:** Di Alvore · Centro de Eventos. Personalidad: elegante, delicada y acogedora. El isotipo es la fachada del salón.
- **Colores:** `#EAEAEA` (hueso), `#C5B5AE` (arena), `#6F7C86` (azul pizarra, color principal), `#CBD2D0` (niebla).
- **Tipografías:** serif de alto contraste para títulos (Next Southerland Serif, de pago → se usa Cormorant Garamond) y Comfortaa Light para textos.
- **Misión, visión y valores** (puntualidad, responsabilidad, hospitalidad, innovación): incluidos en la sección "Nosotros".
- **Contacto del manual:** teléfonos 75905666 y 70741400 (el sitio usa por ahora solo +591 72732222), correo dialvore@gmail.com, C. Barquisimeto Carabobo esq. Idelfonso Murguía y Av. Tadeo Haenke. Se asumió código de país 591 (Bolivia) y ciudad Cochabamba: confirmar.
- Logos extraídos del PDF en `assets/img/brand/` (versión transparente en blanco; para fondos claros se necesita el archivo vectorial original).

## 8. Estructura actual
`index.html`, `css/styles.css`, `js/main.js`, `js/config.js` (teléfonos, correo, dirección y redes), `assets/img/`, `assets/video/`, `docs/` (manual de marca).

## 9. Actualización (media)
- Fotos del salón en `assets/img/galeria/` (optimizadas desde `media/`, que queda fuera del repo) y video de presentación en `assets/video/presentacion.mp4` con póster.
- Correo vigente: dialvore@gmail.com. Ubicación: ficha de Google Maps "DIALVORE eventos" (Cochabamba).
