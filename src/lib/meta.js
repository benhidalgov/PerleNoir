import { useEffect } from 'react';

export const DEFAULT_TITLE = 'Perle Noire | Diseño de Vestuario';
export const DEFAULT_DESCRIPTION =
  'Perle Noire, portafolio de diseño de vestuario: moda alternativa, delicada y expresiva. Colecciones como Umbral de Lucidez y Amuleto, manifiesto y contacto.';

/**
 * Título y descripción por ruta, sin dependencias.
 *
 * Alcanza para Google (ejecuta el JS) y para el historial del navegador; las
 * etiquetas og:/twitter: de index.html —que sí son estáticas— cubren a los
 * crawlers sociales, que no ejecutan JS.
 */
export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `Perle Noire | ${title}` : DEFAULT_TITLE;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', description || DEFAULT_DESCRIPTION);
  }, [title, description]);
}
