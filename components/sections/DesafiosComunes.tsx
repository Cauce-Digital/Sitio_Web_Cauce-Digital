import { ScrollReveal } from "@/components/ui/ScrollReveal";

const desafios = [
  {
    cita: "Siento que todo se está digitalizando y mi negocio se va quedando atrás.",
  },
  {
    cita: "Todo el mundo habla de digitalizarse, de IA, de automatizar… pero no sé cómo ayudaría a mi negocio. Además, no sabría por dónde comenzar.",
  },
  {
    cita: "Dudo de que un consultor entienda de verdad cómo funciona lo mío.",
  },
];

export function DesafiosComunes() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
      <ScrollReveal>
        <h2 className="font-heading text-h2 md:text-h2-lg font-semibold text-text">
          Quizás algo de esto te suena
        </h2>
      </ScrollReveal>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {desafios.map((desafio) => (
          <ScrollReveal key={desafio.cita} className="flex flex-col gap-4 rounded-xl bg-card p-6 ring-1 ring-foreground/10">
            <p className="font-heading text-base italic text-text">
              &ldquo;{desafio.cita}&rdquo;
            </p>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal className="mt-8">
        <p className="text-base text-text-secondary">
          Podemos resolver estas y otras dudas con una{" "}
          <a href="/contacto" className="font-semibold text-primary hover:text-primary-hover underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-primary-light rounded-md">
            conversación sincera
          </a>
          .
        </p>
      </ScrollReveal>
    </section>
  );
}
