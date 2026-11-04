// Shared brand constants — single source of truth

export const CONTACT_EMAIL = "Design.perlenoire@gmail.com";

export const INSTAGRAM_HANDLE = "@perlenoire.design";
export const INSTAGRAM_URL = "https://www.instagram.com/perlenoire.design/";

// Theme: the same key is read by the inline script in index.html (pre-paint),
// so keep both in sync.
export const THEME_STORAGE_KEY = "perle-noire-theme";

// Browser chrome color per theme — must match the top of each theme's gradient
export const THEME_COLORS = {
  dark: "#2A0D10",
  light: "#faf8f6",
};

// Pantalla de entrada: una vez por sesión, nunca con prefers-reduced-motion.
// Duración medida como LCP: cada ms acá se suma al Largest Contentful Paint de
// la primera visita (el telón ocluye el hero). 1800 ms + salida de 450 ms deja
// el LCP alrededor de 2,2 s.
export const ENTRANCE_STORAGE_KEY = "perle-noire-entrada";
export const ENTRANCE_DURATION_MS = 1800;

// Intro de Amuleto: una vez por sesión, nunca con prefers-reduced-motion.
// Reemplaza la telaraña en /coleccion/amuleto.
export const AMULETO_INTRO_STORAGE_KEY = "perle-noire-amuleto-intro";
export const AMULETO_INTRO_DURATION_MS = 2700;
