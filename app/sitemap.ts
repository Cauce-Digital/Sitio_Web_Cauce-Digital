import type { MetadataRoute } from "next";
import { servicios } from "@/lib/servicios";
import { getCasosPublicados } from "@/lib/content";

const BASE_URL = "https://caucedigital.cl";

// /blog y /blog/[slug] quedan fuera a propósito: las páginas app/blog/page.tsx
// y app/blog/[slug]/page.tsx todavía no existen (solo la capa de datos en
// lib/content.ts) — listar una URL que hoy da 404 es contraproducente para
// SEO. Se agregan aquí cuando esas rutas se construyan.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const rutasEstaticas: MetadataRoute.Sitemap = [
    { url: BASE_URL },
    { url: `${BASE_URL}/servicios` },
    ...servicios.map((servicio) => ({ url: `${BASE_URL}/servicios/${servicio.slug}` })),
    { url: `${BASE_URL}/portafolio` },
    { url: `${BASE_URL}/nosotros` },
    { url: `${BASE_URL}/contacto` },
  ];

  const rutasCasos: MetadataRoute.Sitemap = getCasosPublicados().map((caso) => ({
    url: `${BASE_URL}/portafolio/${caso.slug}`,
    lastModified: caso.fecha,
  }));

  return [...rutasEstaticas, ...rutasCasos];
}
