export const siteConfig = {
  nombre: "Cauce Digital",
  // TODO (deuda de contenido): reemplazar por la bajada definitiva de una línea.
  descripcion:
    "Digitalización simple y cercana para pequeñas y medianas empresas.",
  correo: "caucedigital.cl@gmail.com",
  whatsapp: "56982494342", // línea personal, pública en v1; se cambia si hay línea dedicada
  redes: {
    instagram: "https://www.instagram.com/caucedigital.cl",
    linkedin: "https://www.linkedin.com/company/cauce-digital",
    youtube: null, // no existe aún → el Footer no lo renderiza
  },
  // Indexación provisoria: mientras no haya dominio definitivo, el sitio se
  // bloquea a buscadores (robots.txt + meta robots). Se activa poniendo
  // NEXT_PUBLIC_SITE_INDEXABLE="true" en Vercel y redeployando (al ser
  // NEXT_PUBLIC_, el valor se fija en build time). Cualquier otro valor = bloqueado.
  sitioIndexable: process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true",
  // Logos de "Nuestras herramientas" (Copy Home R3 §6). Sin logos por ahora:
  // cargar `lista` queda diferido a una rebanada posterior. Si la sección se
  // muestra o no lo decide `home.recursosVisible` (fuente única).
  herramientas: {
    lista: [] as { nombre: string; logo: string }[],
  },
  // Interruptores de contenido (Esquema de Backend #5, §3b): se cambian aquí,
  // sin tocar ningún otro archivo.
  home: {
    // Sección "Nuestras herramientas" de la Home. Apagada al lanzar.
    recursosVisible: false,
  },
  portafolio: {
    // Qué tipos de etiqueta se muestran en las tarjetas de caso (R8d).
    etiquetasVisibles: ["sector", "capacidades"],
  },
  productos: {
    // /productos llega en R8f; todavía no hay página que lea esta clave.
    visible: false,
  },
} as const;
