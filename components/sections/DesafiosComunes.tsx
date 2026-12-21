import { ScrollReveal } from "@/components/ui/ScrollReveal";

const desafios = [
  {
    cita: "Casi todo lo vendo cuando el cliente ya llegó, y así es difícil proyectar la temporada.",
  },
  {
    cita: "Mi negocio depende de la temporada, y me gustaría llegar a nuevos clientes y oportunidades el resto del año.",
  },
  {
    cita: "Escucho que la tecnología podría ayudarme, pero no sé cómo aplicarla a lo mío.",
  },
  {
    cita: "Mi negocio ya funciona y quiero formalizarlo, pero no sé por dónde empezar.",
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

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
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
          Podemos resolver estas y otras dudas en una{" "}
          <a href="/contacto" className="font-semibold text-primary hover:text-primary-hover underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-primary-light rounded-md">
            conversación sincera
          </a>
          .
        </p>
      </ScrollReveal>
    </section>
  );
}
