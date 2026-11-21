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
  // "Nuestras herramientas" (Copy Home R3 §6) — apagada al lanzar, sin logos.
  // Encender y cargar `lista` queda diferido a una rebanada posterior.
  herramientas: {
    habilitado: false,
    lista: [] as { nombre: string; logo: string }[],
  },
} as const;
