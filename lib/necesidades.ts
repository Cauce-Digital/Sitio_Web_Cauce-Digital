import type { SlugServicio } from "@/lib/types";

// R8a — Necesidades que el visitante puede elegir en el formulario de contacto
// (se conecta en R8b). `servicioSugerido` es interno: nunca se muestra al
// visitante, solo ayuda a Cauce a orientar la respuesta.
export type ServicioSugerido = SlugServicio | "evaluacion";

export type Necesidad = {
  clave: string;
  texto: string;
  servicioSugerido: ServicioSugerido;
};

export const necesidades: Necesidad[] = [
  {
    clave: "solo-presencial",
    texto: "Mis clientes solo me conocen en persona",
    servicioSugerido: "presencia-digital",
  },
  {
    clave: "profesionalismo",
    texto: "Quiero proyectar más profesionalismo",
    servicioSugerido: "presencia-digital",
  },
  {
    clave: "llegar-viajeros",
    texto: "Quiero llegar a viajeros antes de que lleguen",
    servicioSugerido: "marketing-digital",
  },
  {
    clave: "se-pierde-info",
    texto: "Se me pierden reservas, pedidos o información",
    servicioSugerido: "operacion-digital",
  },
  {
    clave: "creciendo",
    texto: "Estoy creciendo y me cuesta ordenarme",
    servicioSugerido: "operacion-digital",
  },
  {
    clave: "formalizar",
    texto: "Quiero formalizar mi negocio",
    servicioSugerido: "formalizacion-turistica",
  },
  {
    clave: "no-claro",
    texto: "Aún no lo tengo claro",
    servicioSugerido: "evaluacion",
  },
];
