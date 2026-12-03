// R8a — Listas cerradas de etiquetas de los casos del portafolio. El frontmatter
// de cada caso (content/casos/*.md) solo puede usar estos valores: lib/content.ts
// hace fallar el build si aparece uno que no esté aquí. Para sumar una etiqueta
// nueva, se agrega primero a esta lista.
export const SECTORES = ["Turismo de bienestar", "Importación"] as const;

export const CAPACIDADES = [
  "Sitio web",
  "SEO local",
  "Gestión operativa",
] as const;

export type Sector = (typeof SECTORES)[number];
export type Capacidad = (typeof CAPACIDADES)[number];
