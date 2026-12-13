// Equipo de Dupla Web. Para sumar la foto de alguien, se importa acá y se
// asigna en `photo`; mientras no tenga, la página muestra su inicial.
import type { ImageMetadata } from 'astro';
import fotoMartin from '../assets/img/Martin.jpg';
import fotoNicolas from '../assets/img/Nicolas.jpg';

export type Member = {
  name: string;
  /** Qué hace en el estudio, en pocas palabras. */
  role: string;
  /** Una frase sobre su trabajo, para la tarjeta de Nosotros. */
  bio: string;
  photo?: ImageMetadata;
};

export const TEAM: readonly Member[] = [
  {
    name: 'Nicolás',
    role: 'Diseño y desarrollo web',
    bio: 'Arma cada sitio: diseño, programación y que todo funcione rápido en cualquier pantalla.',
    photo: fotoNicolas,
  },
  {
    name: 'Martín',
    role: 'Infraestructura, seguridad y Google',
    bio: 'Se ocupa de que tu sitio esté siempre online y seguro, y de que te encuentren: SEO, Google Ads y Analytics.',
    photo: fotoMartin,
  },
];

/** "Nicolás y Martín" */
export const teamNames = TEAM.map((m) => m.name).join(' y ');
