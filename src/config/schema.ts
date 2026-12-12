// Identificadores de schema.org: permiten que cada página haga referencia a la
// empresa y al sitio sin repetir sus datos.
import { SITE } from './site';

export const ORGANIZATION_ID = `${SITE.url}/#organizacion`;
export const WEBSITE_ID = `${SITE.url}/#sitio`;

/** Ruta de navegación (Inicio › … › página actual) para Google. */
export function breadcrumb(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Inicio', path: '/' }, ...items].map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: new URL(item.path, SITE.url).href,
    })),
  };
}
