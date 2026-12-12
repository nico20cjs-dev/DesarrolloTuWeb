# Dupla Web

Sitio de Dupla Web (Nicolás y Martín), hecho con [Astro](https://astro.build) y Tailwind, publicado en Netlify.

- Producción: https://duplaweb.com.ar (Netlify; se publica solo con cada push a `main`)
- Configuración de Netlify (build, cabeceras de seguridad): `netlify.toml`
- Logo y marca: `docs/marca/logo/` (abrí `vista.html` para ver todas las versiones)

## Trabajar en local

Requiere Node 22 o superior.

```
npm install
npm run dev        # servidor de desarrollo en http://localhost:4321
npm run check      # revisión de tipos y errores de Astro
npm run build      # genera el sitio en dist/
npm run verificar  # controles de calidad y seguridad sobre dist/
npm run preview    # sirve dist/ para revisarlo
```

## Antes de publicar

Nada llega a `main` sin pasar los controles. En cada push y pull request, GitHub
corre el workflow **Calidad y seguridad** (`.github/workflows/calidad.yml`):

1. `npm ci` y `npm audit`: dependencias exactas y sin vulnerabilidades conocidas.
2. `npm run check`: tipos y errores de Astro.
3. `npm run build`.
4. `npm run verificar` (`scripts/verificar.mjs`): sin estilos ni scripts en línea, hash
   de la CSP al día, un `<h1>` por página, imágenes con `alt` y medidas, links internos
   que existen, links externos con `noopener` y cabeceras de seguridad presentes.
5. Lighthouse (`lighthouserc.json`): rendimiento ≥ 90 y accesibilidad, buenas prácticas
   y SEO en 100. Los informes completos quedan como artefacto del run.

Dependabot avisa todas las semanas si hay actualizaciones (`.github/dependabot.yml`).

## Reglas del código

- **Sin estilos en el HTML.** Nada de `style=""` ni `<style>`: todo sale de las clases.
- **Sin colores sueltos.** Los colores son tokens en `@theme` (`src/styles/global.css`);
  las combinaciones que se repiten son utilidades con nombre (`heading-1`, `section`,
  `text-accent`, `form-field`…), cada una comentada.
- **Sin código en línea.** La CSP no permite scripts ni estilos en línea. La única
  excepción es el script del tema en `Base.astro`, autorizado por su hash: si se
  modifica, `npm run verificar` indica el hash nuevo para poner en `netlify.toml`.
- **Datos en un solo lugar.** Ver la tabla de abajo.

## Dónde está cada cosa

| Qué | Dónde |
| --- | --- |
| Nombre, mail, WhatsApp, menú, servicios, ID de Analytics | `src/config/site.ts` |
| Equipo y sus fotos | `src/config/team.ts` |
| Trabajos del portafolio | `src/config/projects.ts` |
| Datos estructurados (schema.org) | `src/config/schema.ts` y `src/layouts/Base.astro` |
| Páginas | `src/pages/` (una por archivo; los servicios en `src/pages/servicios/`) |
| Plantilla general (cabecera, pie, SEO) | `src/layouts/Base.astro` |
| Plantilla de las páginas de servicio (con paquetes opcionales) | `src/layouts/ServicePage.astro` |
| Formulario de contacto (Netlify Forms) | `src/components/ContactForm.astro` |
| Aviso de cookies y Google Analytics | `src/components/CookieConsent.astro` |
| Colores, tipografías, utilidades | `src/styles/global.css` |
| Imágenes (se optimizan solas al compilar) | `src/assets/img/` |
| Archivos que se copian tal cual (favicon, robots, security.txt, imagen para compartir) | `public/` |

## Formularios

Netlify detecta el formulario al publicar. Los envíos se ven en el panel de Netlify
(Forms) y se pueden reenviar por mail desde ahí (Forms → Form notifications).
Conviene activar también el filtro de spam (Akismet) en la configuración de Forms.
