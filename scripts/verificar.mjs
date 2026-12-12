// Controles de calidad y seguridad sobre el sitio compilado (dist/).
// Se corre con `npm run verificar` (local) y en GitHub Actions antes de publicar.
// Si algo falla, el proceso termina con error y la publicación se frena.
import { readFile, readdir, access } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join, relative, sep } from 'node:path';

const DIST = 'dist';
const errores = [];
const toml = await readFile('netlify.toml', 'utf8');
const csp = toml.match(/Content-Security-Policy = "([^"]+)"/)?.[1] ?? '';
const directiva = (n) => csp.split(';').map((d) => d.trim()).find((d) => d.startsWith(`${n} `)) ?? '';
const fallar = (archivo, mensaje) => errores.push(`${archivo}: ${mensaje}`);

async function listarHtml(dir) {
  const entradas = await readdir(dir, { withFileTypes: true });
  const archivos = await Promise.all(
    entradas.map((e) => (e.isDirectory() ? listarHtml(join(dir, e.name)) : e.name.endsWith('.html') ? [join(dir, e.name)] : [])),
  );
  return archivos.flat();
}

async function existe(ruta) {
  try { await access(ruta); return true; } catch { return false; }
}

// Una ruta interna como /servicios/seo existe si hay dist/servicios/seo.html,
// dist/servicios/seo/index.html o un archivo con ese nombre exacto.
async function rutaInternaExiste(ruta) {
  const limpia = decodeURIComponent(ruta.split(/[?#]/)[0]).replace(/\/$/, '') || '/';
  if (limpia === '/') return existe(join(DIST, 'index.html'));
  const base = join(DIST, ...limpia.split('/'));
  return (await existe(base)) || (await existe(`${base}.html`)) || (await existe(join(base, 'index.html')));
}

// Devuelve el valor del atributo, '' si está sin valor (alt a secas) o undefined si no está.
const atributo = (etiqueta, nombre) => {
  const m = etiqueta.match(new RegExp(`\\s${nombre}(?:="([^"]*)")?(?=[\\s/>]|$)`, 'i'));
  return m ? (m[1] ?? '') : undefined;
};

for (const archivo of await listarHtml(DIST)) {
  const html = await readFile(archivo, 'utf8');
  const nombre = relative(DIST, archivo).split(sep).join('/');

  // 1. Sin estilos dentro del HTML: todo va en la hoja de estilos.
  if (/\sstyle=["']/i.test(html)) fallar(nombre, 'tiene un atributo style="" (los estilos van en el CSS)');
  if (/<style[\s>]/i.test(html)) fallar(nombre, 'tiene un bloque <style> (los estilos van en el CSS)');

  // 2. Scripts: solo archivos propios o el JSON-LD; nada de código suelto
  //    salvo el script de tema, que está autorizado por hash en la CSP.
  for (const [, abre, cuerpo] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/type="application\/ld\+json"/.test(abre)) {
      try { JSON.parse(cuerpo); } catch { fallar(nombre, 'JSON-LD inválido'); }
      continue;
    }
    if (atributo(abre, 'src')) continue;
    if (!/data-csp-hash/.test(abre)) { fallar(nombre, 'tiene un <script> en línea sin autorizar en la CSP'); continue; }
    const hash = `'sha256-${createHash('sha256').update(cuerpo).digest('base64')}'`;
    if (!directiva('script-src').includes(hash)) fallar(nombre, `el script del tema cambió: poné ${hash} en script-src de netlify.toml`);
  }

  // 3. Un solo <h1>, idioma declarado, título y descripción presentes.
  const h1 = (html.match(/<h1[\s>]/gi) ?? []).length;
  if (h1 !== 1) fallar(nombre, `tiene ${h1} <h1> (debe haber exactamente uno)`);
  if (!/<html[^>]*\slang="/i.test(html)) fallar(nombre, 'falta lang en <html>');
  if (!/<title>[^<]+<\/title>/i.test(html)) fallar(nombre, 'falta <title>');
  if (!/<meta name="description" content="[^"]+"/i.test(html)) fallar(nombre, 'falta la meta descripción');

  // 4. Imágenes con texto alternativo y medidas (evita saltos de diseño).
  for (const [img] of html.matchAll(/<img\b[^>]*>/gi)) {
    if (atributo(img, 'alt') === undefined) fallar(nombre, `imagen sin alt: ${img.slice(0, 80)}`);
    if (!atributo(img, 'width') || !atributo(img, 'height')) fallar(nombre, `imagen sin width/height: ${img.slice(0, 80)}`);
  }

  // 5. Links: los externos que abren pestaña llevan noopener; los internos existen.
  for (const [a] of html.matchAll(/<a\b[^>]*>/gi)) {
    const href = atributo(a, 'href');
    if (!href) { fallar(nombre, `link sin href: ${a.slice(0, 80)}`); continue; }
    // noreferrer también implica noopener en los navegadores actuales.
    if (atributo(a, 'target') === '_blank' && !/noopener|noreferrer/.test(atributo(a, 'rel') ?? '')) {
      fallar(nombre, `link a otra pestaña sin rel="noopener": ${href}`);
    }
    if (href.startsWith('/') && !href.startsWith('//') && !(await rutaInternaExiste(href))) {
      fallar(nombre, `link interno roto: ${href}`);
    }
  }
}

// 6. Cabeceras de seguridad en netlify.toml.
if (!csp) fallar('netlify.toml', 'falta la Content-Security-Policy');
if (directiva('script-src').includes("'unsafe-inline'")) fallar('netlify.toml', "script-src no debe permitir 'unsafe-inline'");
if (directiva('style-src').includes("'unsafe-inline'")) fallar('netlify.toml', "style-src no debe permitir 'unsafe-inline'");
// Solo cuentan las cabeceras realmente definidas (no las que aparecen en un comentario).
const definidas = new Set([...toml.matchAll(/^\s*([A-Za-z-]+)\s*=\s*"/gm)].map((m) => m[1]));
for (const cabecera of ['Strict-Transport-Security', 'X-Content-Type-Options', 'Referrer-Policy', 'Permissions-Policy', 'Cross-Origin-Opener-Policy', 'Cross-Origin-Resource-Policy']) {
  if (!definidas.has(cabecera)) fallar('netlify.toml', `falta la cabecera ${cabecera}`);
}

if (errores.length) {
  console.error(`✗ ${errores.length} problema(s):\n  - ${errores.join('\n  - ')}`);
  process.exit(1);
}
console.log('✓ Verificación completa: sin problemas.');
