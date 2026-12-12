// Trabajos del portafolio. Se muestran en /portafolio y los primeros en la portada.
import type { ImageMetadata } from 'astro';
import mensajes from '../assets/img/mensajes-con-alas.png';
import verSalud from '../assets/img/ver-salud.png';
import fotoLore from '../assets/img/lore-mensajes-con-alas.jpg';

export type Testimonial = {
  quote: string;
  author: string;
  photo?: ImageMetadata;
};

export type Project = {
  id: string;
  name: string;
  url: string;
  rubro: string;
  /** Resumen corto para la tarjeta de la portada. */
  summary: string;
  image: ImageMetadata;
  alt: string;
  services: readonly string[];
  text: string;
  /** Opinión del cliente, tal como la mandó. */
  testimonial?: Testimonial;
};

export const PROJECTS: readonly Project[] = [
  {
    id: 'mensajes-con-alas',
    name: 'Mensajes con Alas',
    url: 'https://mensajesconalas.com/',
    rubro: 'Bienestar y desarrollo personal',
    summary: 'Sitio en tres idiomas · Bienestar y desarrollo personal',
    image: mensajes,
    alt: 'Página de inicio del sitio Mensajes con Alas, con selector de idioma español, inglés e italiano',
    services: ['Desarrollo web', 'SEO', 'Multiidioma'],
    text: 'Sitio a medida en tres idiomas (español, inglés e italiano), liviano y rápido, con Google Analytics y Search Console para medir las visitas y aparecer en Google.',
    testimonial: {
      quote: 'La página quedó increíble, lo que más valoro es la buena predisposición para hacer cambios, y trabajar duramente para lograr el resultado que quería. Los súper recomiendo por su paciencia y dedicación.',
      author: 'Lore',
      photo: fotoLore,
    },
  },
  {
    id: 'ver-salud',
    name: 'Ver Salud',
    url: 'https://versalud.com.ar/',
    rubro: 'Salud domiciliaria',
    summary: 'Sitio + Google Ads · Salud domiciliaria',
    image: verSalud,
    alt: 'Página de inicio del sitio Ver Salud',
    services: ['Desarrollo web', 'SEO', 'Google Ads'],
    text: 'Sitio para un servicio de atención médica domiciliaria, con campañas de Google Ads y medición con Google Analytics.',
  },
];
