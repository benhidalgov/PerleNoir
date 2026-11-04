import { useEffect } from 'react';

export const DEFAULT_TITLE = 'Perle Noire | Diseño de Vestuario';
export const DEFAULT_DESCRIPTION =
  'Perle Noire, portafolio de diseño de vestuario: moda alternativa, delicada y expresiva. Colecciones como Umbral de Lucidez y Amuleto, manifiesto y contacto.';
export const DEFAULT_CANONICAL = 'https://www.perlenoire.cl/';
export const DEFAULT_IMAGE = '/og/perle-noire.jpg';

/**
 * Resuelve una ruta relativa o absoluta a una URL canónica absoluta.
 */
export function toAbsoluteUrl(path) {
  if (!path) return DEFAULT_CANONICAL;
  if (/^https?:\/\//i.test(path)) return path;
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://www.perlenoire.cl';
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${origin.replace(/\/+$/, '')}${cleanPath}`;
}

/**
 * Busca o crea un elemento <meta> en <head> y actualiza su atributo content.
 */
export function setMetaTag(attrName, attrValue, content) {
  if (typeof document === 'undefined' || content === undefined || content === null) return;
  let element = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attrName, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

/**
 * Busca o crea el elemento <link rel="canonical"> en <head> y actualiza su href.
 */
export function setCanonicalTag(href) {
  if (typeof document === 'undefined' || href === undefined || href === null) return;
  let element = document.querySelector('link[rel="canonical"]');
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

/**
 * Hook para sincronizar metadatos SEO y Open Graph / Twitter Cards por ruta.
 *
 * Admite:
 * - Objeto: usePageMeta({ title, description, canonical, image, url })
 * - Sobrecarga retrocompatible: usePageMeta(title, description)
 * - Sin argumentos: usePageMeta() (restaura valores por defecto del sitio)
 */
export function usePageMeta(optionsOrTitle, maybeDescription) {
  let options = {};
  if (typeof optionsOrTitle === 'string') {
    options = {
      title: optionsOrTitle,
      description: maybeDescription,
    };
  } else if (optionsOrTitle && typeof optionsOrTitle === 'object') {
    options = optionsOrTitle;
  }

  const { title, description, canonical, image, url } = options;

  useEffect(() => {
    if (typeof document === 'undefined') return;

    const fullTitle = !title
      ? DEFAULT_TITLE
      : title.startsWith('Perle Noire | ')
        ? title
        : `Perle Noire | ${title}`;

    const resolvedDescription = description || DEFAULT_DESCRIPTION;
    const resolvedCanonical = toAbsoluteUrl(canonical || '/');
    const resolvedUrl = toAbsoluteUrl(url || canonical || '/');
    const resolvedImage = toAbsoluteUrl(image || DEFAULT_IMAGE);

    document.title = fullTitle;

    setMetaTag('name', 'description', resolvedDescription);
    setCanonicalTag(resolvedCanonical);

    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', resolvedDescription);
    setMetaTag('property', 'og:url', resolvedUrl);
    setMetaTag('property', 'og:image', resolvedImage);
    setMetaTag('property', 'og:image:alt', fullTitle);

    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('name', 'twitter:description', resolvedDescription);
    setMetaTag('name', 'twitter:image', resolvedImage);
  }, [title, description, canonical, image, url]);
}
