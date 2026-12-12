// Equipo de Dupla Web. Para sumar la foto de alguien, se importa acá y se
// asigna en `photo`; mientras no tenga, la página muestra su inicial.
import type { ImageMetadata } from 'astro';
import fotoMartin from '../assets/img/Martin.jpg';

export type Member = {
  name: string;
  photo?: ImageMetadata;
};

export const TEAM: readonly Member[] = [
  { name: 'Nicolás' },
  { name: 'Martín', photo: fotoMartin },
];

/** "Nicolás y Martín" */
export const teamNames = TEAM.map((m) => m.name).join(' y ');
