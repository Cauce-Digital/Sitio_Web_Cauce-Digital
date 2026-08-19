// Campo mínimo para R3 (Copy Home R3 §3). R4 extiende cada pilar con el copy
// completo de su landing (/servicios/[slug]) sin migrar código fuera de este archivo.
export type Pilar = {
  nombre: string;
  slug: string;
  bajada: string;
};

export const pilares: Pilar[] = [
  {
    nombre: "Diagnóstico Digital",
    slug: "diagnostico-digital",
    bajada:
      "Miramos tu negocio con calma y te decimos, en simple, por dónde empezar y qué conviene priorizar. El primer paso, sin comprometerte a nada más.",
  },
  {
    nombre: "Presencia Digital",
    slug: "presencia-digital",
    bajada:
      "Que tus clientes te encuentren y te compren donde ya están: un sitio y canales de venta que trabajan por ti, sin complicaciones.",
  },
  {
    nombre: "Gestión Digital",
    slug: "gestion-digital",
    bajada:
      "Menos tareas repetitivas y planillas sueltas. Ordenamos y automatizamos tu operación para que dejes de perder horas en lo manual.",
  },
  {
    nombre: "Decisiones Digitales",
    slug: "decisiones-digitales",
    bajada:
      "Ordenamos la información que tu negocio ya genera para que decidas con datos, no con corazonadas.",
  },
];
