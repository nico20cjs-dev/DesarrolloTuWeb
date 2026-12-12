// Datos centrales del sitio. Para cambiar el nombre de la marca, el mail o el
// WhatsApp, se cambia acá y se actualiza en todas las páginas.

export const SITE = {
  name: 'Dupla Web',
  tagline: 'Estudio digital: sitios web, SEO, Google Ads y cursos online',
  url: 'https://duplaweb.com.ar',
  email: 'info.duplaweb@gmail.com',
  whatsappNumber: '5491131285865',
  whatsappDisplay: '+54 9 11 3128-5865',
  whatsappMessage: 'Hola, vengo desde la web y quiero hacer una consulta.',
  locale: 'es_AR',
  // ID de medición de Google Analytics 4 (G-XXXXXXX). Vacío = sin Analytics ni aviso de cookies.
  analyticsId: 'G-LM4WFNT5FH',
} as const;

export const whatsappUrl = (message: string = SITE.whatsappMessage) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const NAV = [
  { href: '/servicios', label: 'Servicios' },
  { href: '/portafolio', label: 'Portafolio' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/contacto', label: 'Contacto' },
] as const;

/** Nombres de los íconos disponibles en components/Icon.astro. */
export type IconName = 'code' | 'search' | 'ads' | 'course' | 'whatsapp' | 'mail' | 'menu' | 'sun' | 'moon' | 'check' | 'arrow';

export type Service = {
  slug: string;
  title: string;
  short: string;
  icon: IconName;
};

export const SERVICES = [
  {
    slug: 'desarrollo-web',
    title: 'Desarrollo web',
    short: 'Sitios rápidos, seguros y fáciles de usar, hechos a medida para tu negocio.',
    icon: 'code',
  },
  {
    slug: 'seo',
    title: 'SEO',
    short: 'Que te encuentren en Google cuando buscan lo que ofrecés.',
    icon: 'search',
  },
  {
    slug: 'google-ads',
    title: 'Google Ads',
    short: 'Campañas que llevan clientes a tu sitio desde el primer día.',
    icon: 'ads',
  },
  {
    slug: 'asesoria-cursos',
    title: 'Asesoría de cursos online',
    short: 'Te ayudamos a armar y vender tu curso en Tiendup o Hotmart.',
    icon: 'course',
  },
] as const satisfies readonly Service[];

export type ServiceSlug = (typeof SERVICES)[number]['slug'];

/** Devuelve un servicio por su slug; si no existe, la compilación falla. */
export function getService(slug: ServiceSlug): Service {
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) throw new Error(`Servicio inexistente: ${slug}`);
  return service;
}
