import { ScrollReveal } from "@/components/ui/ScrollReveal";

const pasos = [
  {
    nombre: "Diagnóstico",
    descripcion:
      "Partimos por entender tu negocio: cómo operas hoy, qué te está frenando y dónde están las oportunidades reales. Sin esto, cualquier propuesta sería a ciegas.",
  },
  {
    nombre: "Implementación",
    descripcion:
      "Ponemos manos a la obra y dejamos la solución funcionando — operándola por ti y explicándote cada paso en simple, sin tecnicismos.",
  },
  {
    nombre: "Resultados",
    descripcion:
      "Miramos juntos qué cambió: una operación más ordenada, decisiones más claras y tiempo que recuperas. Ajustamos si hace falta.",
  },
];

export function FormulaTrabajo() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
      <ScrollReveal className="max-w-2xl">
        <h2 className="font-heading text-h2 md:text-h2-lg font-semibold text-text">
          Cómo hacemos nuestro trabajo
        </h2>
        <p className="mt-2 text-base text-text-secondary">
          Trabajemos en lo que trabajemos, seguimos siempre los mismos tres
          pasos.
        </p>
      </ScrollReveal>

      <ol className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
        {pasos.map((paso, index) => (
          <ScrollReveal key={paso.nombre} className="flex flex-col gap-3">
            <span className="font-heading text-3xl font-semibold text-secondary">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="font-heading text-h3 font-semibold text-text">
              {paso.nombre}
            </h3>
            <p className="text-sm text-text-secondary">{paso.descripcion}</p>
          </ScrollReveal>
        ))}
      </ol>
    </section>
  );
}
