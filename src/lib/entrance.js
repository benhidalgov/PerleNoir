import { createContext, useContext } from 'react';

/**
 * Estado de la pantalla de entrada.
 *
 * El sitio se renderiza por debajo desde el primer momento, así que las
 * animaciones de montaje (el hero) tienen que esperar a que la entrada se vaya:
 * si no, se gastan detrás del overlay y el usuario nunca las ve.
 *
 * Viven fuera de App.jsx para que react-refresh no se queje de exportar algo
 * que no es un componente.
 */

/** true mientras el telón cubre el sitio; pasa a false cuando se levanta. */
export const EntranceVisibleContext = createContext(false);

/** true si la entrada se mostró al cargar: esa pantalla ya presentó la marca. */
export const EntranceShowcasedContext = createContext(false);

export function useEntranceVisible() {
  return useContext(EntranceVisibleContext);
}

export function useEntranceShowcased() {
  return useContext(EntranceShowcasedContext);
}
