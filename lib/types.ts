export type Caso = {
  titulo: string;
  cliente: string;
  fecha: string; // ISO 8601
  publicado: boolean;
  resumen: string;
  imagenPortada: string;
  urlSitio?: string;
  origenAtribucion?: string;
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

export type Pilar = {
  nombre: string;
  slug: string;
  imagen: string;
  promesa: string; // encabezado, 1 línea
  aQuienLeSirve: string; // 1 línea, para el índice /servicios
  queResuelve: string;
  formulaTrabajo: FormulaTrabajoItem[]; // largo variable entre pilares — no asumir un # fijo
  pruebaConfianza?: string; // opcional — no todos los pilares tienen caso aún
  seoTitulo: string;
  seoDescripcion: string;
};
