export type Caso = {
  titulo: string;
  cliente: string;
  fecha: string; // ISO 8601
  publicado: boolean;
  resumen: string;
  imagenPortada: string;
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
