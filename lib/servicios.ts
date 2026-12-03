import { FileCheck, Globe, Megaphone, Workflow } from "lucide-react";
import type { Servicio, SlugServicio } from "@/lib/types";

// R8a — Los 4 servicios del sitio, en orden de exhibición fijo: coincide con
// /servicios, ResumenServicios (Home), el dropdown del Header y el Footer.
// No reordenar.
//
// Los campos marcados TODO-COPY son textos provisorios: el copy definitivo
// llega antes de R8c. Las promesas y los nombres sí son definitivos.
//
// Sin `pruebaConfianza` a propósito: ningún servicio tiene hoy un caso propio
// que lo respalde, y la landing omite ese bloque cuando el campo no existe.
export const servicios: Servicio[] = [
  {
    nombre: "Presencia Digital",
    slug: "presencia-digital",
    imagen: "/images/cauce_servicios_02.jpg",
    icono: Globe,
    promesa:
      "Tu vitrina para que clientes de Chile y el mundo conozcan tus servicios",
    aQuienLeSirve: "TODO-COPY: a quién le sirve Presencia Digital.",
    queResuelve: "TODO-COPY: qué resuelve Presencia Digital.",
    alcanceHoy: "TODO-COPY: alcance de Presencia Digital hoy.",
    formulaTrabajo: [
      { titulo: "TODO-COPY Presencia: paso 1", texto: "TODO-COPY: texto del paso 1." },
      { titulo: "TODO-COPY Presencia: paso 2", texto: "TODO-COPY: texto del paso 2." },
      { titulo: "TODO-COPY Presencia: paso 3", texto: "TODO-COPY: texto del paso 3." },
    ],
    seoTitulo: "TODO-COPY: título SEO de Presencia Digital | Cauce Digital",
    seoDescripcion: "TODO-COPY: descripción SEO de Presencia Digital.",
  },
  {
    nombre: "Marketing Digital",
    slug: "marketing-digital",
    imagen: "/images/cauce_servicios_01.jpg",
    icono: Megaphone,
    promesa: "Anuncia tus servicios y llega a quienes los están buscando",
    aQuienLeSirve: "TODO-COPY: a quién le sirve Marketing Digital.",
    queResuelve: "TODO-COPY: qué resuelve Marketing Digital.",
    alcanceHoy: "TODO-COPY: alcance de Marketing Digital hoy.",
    formulaTrabajo: [
      { titulo: "TODO-COPY Marketing: paso 1", texto: "TODO-COPY: texto del paso 1." },
      { titulo: "TODO-COPY Marketing: paso 2", texto: "TODO-COPY: texto del paso 2." },
      { titulo: "TODO-COPY Marketing: paso 3", texto: "TODO-COPY: texto del paso 3." },
    ],
    seoTitulo: "TODO-COPY: título SEO de Marketing Digital | Cauce Digital",
    seoDescripcion: "TODO-COPY: descripción SEO de Marketing Digital.",
  },
  {
    nombre: "Operación Digital",
    slug: "operacion-digital",
    imagen: "/images/cauce_servicios_03.jpg",
    icono: Workflow,
    promesa:
      "Facilita tu operación y lleva el control sin perder tiempo ni información",
    aQuienLeSirve: "TODO-COPY: a quién le sirve Operación Digital.",
    queResuelve: "TODO-COPY: qué resuelve Operación Digital.",
    alcanceHoy: "TODO-COPY: alcance de Operación Digital hoy.",
    formulaTrabajo: [
      { titulo: "TODO-COPY Operación: paso 1", texto: "TODO-COPY: texto del paso 1." },
      { titulo: "TODO-COPY Operación: paso 2", texto: "TODO-COPY: texto del paso 2." },
      { titulo: "TODO-COPY Operación: paso 3", texto: "TODO-COPY: texto del paso 3." },
    ],
    seoTitulo: "TODO-COPY: título SEO de Operación Digital | Cauce Digital",
    seoDescripcion: "TODO-COPY: descripción SEO de Operación Digital.",
  },
  {
    nombre: "Formalización Turística",
    slug: "formalizacion-turistica",
    imagen: "/images/cauce_servicios_04.jpg",
    icono: FileCheck,
    promesa:
      "Te apoyamos para formalizar tu negocio y te conectamos con quienes ya recorrieron ese camino",
    aQuienLeSirve: "TODO-COPY: a quién le sirve Formalización Turística.",
    queResuelve: "TODO-COPY: qué resuelve Formalización Turística.",
    alcanceHoy: "TODO-COPY: alcance de Formalización Turística hoy.",
    formulaTrabajo: [
      { titulo: "TODO-COPY Formalización: paso 1", texto: "TODO-COPY: texto del paso 1." },
      { titulo: "TODO-COPY Formalización: paso 2", texto: "TODO-COPY: texto del paso 2." },
      { titulo: "TODO-COPY Formalización: paso 3", texto: "TODO-COPY: texto del paso 3." },
    ],
    seoTitulo: "TODO-COPY: título SEO de Formalización Turística | Cauce Digital",
    seoDescripcion: "TODO-COPY: descripción SEO de Formalización Turística.",
  },
];

// Slugs válidos de servicio, en el mismo orden de exhibición. Los usa la
// validación del frontmatter de los casos (lib/content.ts).
export const SLUGS_SERVICIOS: SlugServicio[] = servicios.map(
  (servicio) => servicio.slug
);

// Opción extra del formulario de contacto: no es un servicio, no tiene
// landing ni ícono.
export const OPCION_EVALUACION = {
  slug: "evaluacion",
  etiqueta: "Evaluación — aún no sé qué necesito",
} as const;
