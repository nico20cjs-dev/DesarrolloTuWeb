# DesarrolloTuWeb

Sitio de DesarrolloTuWeb (Nicolás y Martín).

- Producción: https://desarrollotuweb.netlify.app (se publica solo con cada push a `main`)
- Hosting: Netlify, configurado en `netlify.toml`
- Sitio estático: `index.html`, `css/`, `js/`, `img/`
- Guía de diseño: `docs/DESIGN.md`

## Probar en local

```
python -m http.server 8000
```

y abrir http://localhost:8000

## Formularios

Por ahora los formularios abren el mail del visitante con los datos completos.
La versión definitiva (envío directo con anti-spam) llega en la reconstrucción.
