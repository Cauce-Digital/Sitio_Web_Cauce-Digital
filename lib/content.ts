import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Caso, Articulo } from "@/lib/types";
import { SLUGS_SERVICIOS } from "@/lib/servicios";
import { CAPACIDADES, SECTORES } from "@/lib/etiquetas";

const CASOS_DIR = path.join(process.cwd(), "content/casos");
const BLOG_DIR = path.join(process.cwd(), "content/blog");

// gray-matter (via js-yaml) convierte una fecha sin comillas en el frontmatter
// (ej. "fecha: 2026-07-08") en un objeto Date, no en string. Normalizamos acá
// para que el tipo Caso/Articulo ("fecha: string") se cumpla siempre.
function normalizarFecha(fecha: unknown): string {
  if (fecha instanceof Date) {
    return fecha.toISOString().slice(0, 10);
  }
  return String(fecha);
}

function getSlugsDeArchivosMarkdown(directorio: string): string[] {
  if (!fs.existsSync(directorio)) return [];
  return fs
    .readdirSync(directorio)
    .filter((archivo) => archivo.endsWith(".md"))
    .map((archivo) => archivo.replace(/\.md$/, ""));
}

// Valida el frontmatter de un caso. Lanza un error (y por lo tanto falla el
// build) si falta un campo obligatorio o si algún valor no está en las listas
// cerradas: evita publicar un caso con etiquetas inventadas por accidente.
function validarFrontmatterCaso(slug: string, data: Record<string, unknown>): void {
  const camposFaltantes = ["titulo", "fecha", "publicado", "servicios", "sector"].filter(
    (campo) => data[campo] === undefined
  );
  if (camposFaltantes.length > 0) {
    throw new Error(
      `Caso "${slug}" tiene frontmatter incompleto: falta ${camposFaltantes.join(", ")}`
    );
  }

  const serviciosDelCaso = data.servicios;
  if (!Array.isArray(serviciosDelCaso) || serviciosDelCaso.length === 0) {
    throw new Error(
      `Caso "${slug}": "servicios" debe ser una lista con al menos un servicio (el primero es el principal)`
    );
  }
  const serviciosInvalidos = serviciosDelCaso.filter(
    (servicio) => !(SLUGS_SERVICIOS as readonly unknown[]).includes(servicio)
  );
  if (serviciosInvalidos.length > 0) {
    throw new Error(
      `Caso "${slug}": servicios inválidos (${serviciosInvalidos.join(", ")}). Válidos: ${SLUGS_SERVICIOS.join(", ")}`
    );
  }

  if (!(SECTORES as readonly unknown[]).includes(data.sector)) {
    throw new Error(
      `Caso "${slug}": sector inválido (${String(data.sector)}). Válidos: ${SECTORES.join(", ")}`
    );
  }

  if (data.capacidades !== undefined) {
    if (!Array.isArray(data.capacidades)) {
      throw new Error(`Caso "${slug}": "capacidades" debe ser una lista`);
    }
    const capacidadesInvalidas = data.capacidades.filter(
      (capacidad) => !(CAPACIDADES as readonly unknown[]).includes(capacidad)
    );
    if (capacidadesInvalidas.length > 0) {
      throw new Error(
        `Caso "${slug}": capacidades inválidas (${capacidadesInvalidas.join(", ")}). Válidas: ${CAPACIDADES.join(", ")}`
      );
    }
  }
}

export function getCasoBySlug(slug: string): Caso {
  const raw = fs.readFileSync(path.join(CASOS_DIR, `${slug}.md`), "utf-8");
  const { data, content } = matter(raw);

  validarFrontmatterCaso(slug, data);

  return {
    ...data,
    fecha: normalizarFecha(data.fecha),
    slug,
    contenido: content,
  } as Caso;
}

export function getCasosPublicados(): Caso[] {
  return getSlugsDeArchivosMarkdown(CASOS_DIR)
    .map((slug) => getCasoBySlug(slug))
    .filter((caso) => caso.publicado);
}

export function getArticuloBySlug(slug: string): Articulo {
  const raw = fs.readFileSync(path.join(BLOG_DIR, `${slug}.md`), "utf-8");
  const { data, content } = matter(raw);

  const camposFaltantes = ["titulo", "fecha", "descripcion", "publicado"].filter(
    (campo) => data[campo] === undefined
  );
  if (camposFaltantes.length > 0) {
    throw new Error(
      `Artículo "${slug}" tiene frontmatter incompleto: falta ${camposFaltantes.join(", ")}`
    );
  }

  return {
    ...data,
    fecha: normalizarFecha(data.fecha),
    slug,
    contenido: content,
  } as Articulo;
}

export function getArticulosPublicados(): Articulo[] {
  return getSlugsDeArchivosMarkdown(BLOG_DIR)
    .map((slug) => getArticuloBySlug(slug))
    .filter((articulo) => articulo.publicado);
}

export type BloqueCaso = {
  titulo: string;
  parrafos: string[];
};

// Los casos siguen una convención fija de 3 bloques "## Título" (R2): no es
// markdown libre, por lo que se parsea por heading en vez de sumar un
// renderer de markdown genérico (remark/rehype no están completos en el repo).
export function parsearBloquesCaso(contenido: string): BloqueCaso[] {
  return contenido
    .trim()
    .split(/\n(?=## )/)
    .map((bloque) => {
      const [primeraLinea, ...resto] = bloque.trim().split("\n");
      return {
        titulo: primeraLinea.replace(/^##\s*/, "").trim(),
        parrafos: resto
          .join("\n")
          .trim()
          .split(/\n\s*\n/)
          .map((parrafo) => parrafo.trim())
          .filter(Boolean),
      };
    });
}
