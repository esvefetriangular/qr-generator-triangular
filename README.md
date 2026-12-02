# Generador de QR · Triangular

Generador de códigos QR estáticos con el logo de la marca, listo para descargar e imprimir. Next.js (App Router) + Sass (BEM) + Radix UI Primitives.

Funciones: contenido tipo Enlace, WhatsApp, Wi‑Fi o Texto; logos de las marcas del grupo o uno propio (subir, arrastrar o pegar); estilos de módulo; fondo blanco (código negro) o fondo oscuro (código blanco); texto bajo el código; descarga PNG/SVG con nombre y resolución; copiar imagen/SVG; historial "Recientes" guardado en el navegador (máx. 30). En teléfonos: barra inferior fija y hoja de descarga.

El diseño de la interfaz sigue el canvas "QR con logo · Triangular" (escritorio + vistas móviles).

## Scripts

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de producción
npm run lint
npm run typecheck
```

## Estructura

```
src/
├── app/                 # layout, página y favicon
├── components/
│   ├── ui/              # genéricos sobre Radix: Button, Tabs, Switch, Slider, Select, TileGroup, Sheet, Toast, Menu…
│   ├── layout/          # AppHeader, AppFooter
│   └── qr/              # secciones del generador, vista previa, hoja de descarga, historial
├── constants/           # texts.ts (toda la copia), content, logos, brand, qr, icons, app, ui
├── hooks/               # estado y efectos (useQrSettings, useLogo, useQrCode, useCopyActions…)
├── styles/
│   ├── abstracts/       # variables, mixins y temas (sin salida CSS)
│   ├── base/            # tokens :root, reset, tipografía
│   ├── layout/          # bloques de estructura de página
│   ├── components/      # un parcial por bloque BEM
│   └── main.scss        # punto de entrada
├── types/               # tipos compartidos
└── utils/               # lógica pura: matriz QR, escena, render a canvas/SVG, color, portapapeles
```

### Flujo del QR

`buildQrPayload` (contenido → texto estándar: URL, `wa.me`, `WIFI:`…) → `buildQrMatrix` (módulos + hueco del logo) → `buildQrScene` (figuras en unidades de módulo, incluido el texto inferior) → `renderQrToCanvas` / `renderQrToSvg`. Todo lo orquesta `generateQr`. Ambos formatos salen de la misma escena, así que el PNG y el SVG siempre coinciden.

### Convención de estilos

Bloque + elementos con BEM (`.dropzone__thumb`) y modificadores encadenados como clases:

```html
<button class="button size-lg solid primary">…</button>
<div class="status warn">…</div>
```

Los estados de Radix se estilizan con sus atributos (`[data-state="checked"]`, `[data-highlighted]`).

### Logos de marca

Se definen en `src/constants/logos.ts`. Las marcas sin archivo usan un monograma (p. ej. "IA"); para usar su logo real, copia el SVG/PNG en `public/brand/` y agrega `src` al preset.

## Despliegue en Vercel

Importa el repositorio en Vercel; detecta Next.js automáticamente, sin variables de entorno.

`legacy/qr-con-logo.html` es la herramienta original de un solo archivo, como referencia.
