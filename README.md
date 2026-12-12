# Dupla Web

Sitio de Dupla Web (Nicolás y Martín), hecho con [Astro](https://astro.build) y Tailwind, publicado en Netlify.

- Producción: https://duplaweb.com.ar (Netlify; se publica solo con cada push a `main`)
- Configuración de Netlify (build, cabeceras de seguridad): `netlify.toml`
- Logo y marca: `docs/marca/logo/` (abrí `vista.html` para ver todas las versiones)

## Trabajar en local

Requiere Node 22 o superior.

```
npm install
npm run dev       # servidor de desarrollo en http://localhost:4321
npm run build     # genera el sitio en dist/
npm run preview   # sirve dist/ para revisarlo
```

## Dónde está cada cosa

| Qué | Dónde |
| --- | --- |
| Nombre, mail, WhatsApp, menú y servicios | `src/config/site.ts` |
| Páginas | `src/pages/` (una por archivo; los servicios en `src/pages/servicios/`) |
| Plantilla general (cabecera, pie, SEO) | `src/layouts/Base.astro` |
| Plantilla de las páginas de servicio | `src/layouts/ServicePage.astro` |
| Formulario de contacto (Netlify Forms) | `src/components/ContactForm.astro` |
| Colores, tipografías y estilos | `src/styles/global.css` |
| Imágenes (se optimizan solas al compilar) | `src/assets/img/` |
| Archivos que se copian tal cual (logo, robots, imagen para compartir) | `public/` |

## Formularios

Netlify detecta el formulario al publicar. Los envíos se ven en el panel de Netlify
(Forms) y se pueden reenviar por mail desde ahí (Forms → Form notifications).
