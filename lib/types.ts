import type { LucideIcon } from "lucide-react";
import type { Capacidad, Sector } from "@/lib/etiquetas";

export type Caso = {
  titulo: string;
  cliente: string;
  fecha: string; // ISO 8601
  publicado: boolean;
  resumen: string;
  imagenPortada: string;
  urlSitio?: string;
  servicios: SlugServicio[]; // ≥1; el primero es el servicio principal
  sector: Sector; // lista cerrada (lib/etiquetas.ts)
  capacidades?: Capacidad[]; // opcional, lista cerrada (lib/etiquetas.ts)
  slug: string;
  contenido: string;
};

export type Articulo = {
  titulo: string;
  fecha: string; // ISO 8601
  descripcion: string;
  publicado: boolean;
  slug: string;
  contenido: string;
};

export type FormulaTrabajoItem = {
  titulo: string;
  texto: string;
};

// Un elemento de "Lo que incluye hoy": título en negrita + descripción.
export type ItemAlcance = {
  titulo: string;
  texto: string;
};

export type SlugServicio =
  | "presencia-digital"
  | "marketing-digital"
  | "operacion-digital"
  | "formalizacion-turistica";

export type Servicio = {
  nombre: string;
  slug: SlugServicio;
  imagen: string;
  icono: LucideIcon;
  promesa: string; // encabezado, 1 línea
  aQuienLeSirve: string; // 1 línea, para el índice /servicios
  queResuelve: string;
  alcanceHoy: ItemAlcance[]; // "Lo que incluye hoy" — largo variable entre servicios
  formulaTrabajo: FormulaTrabajoItem[]; // "Cómo lo trabajamos" — 3 pasos en la landing
  pruebaConfianza?: string; // opcional — no todos los servicios tienen caso aún
  seoTitulo: string;
  seoDescripcion: string;
};
