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
  founders: ['Nicolás', 'Martín'],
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

export type Service = {
  slug: string;
  title: string;
  short: string;
  icon: 'code' | 'search' | 'ads' | 'course';
};

export const SERVICES: Service[] = [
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
];
