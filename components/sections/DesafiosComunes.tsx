import { ScrollReveal } from "@/components/ui/ScrollReveal";

const desafios = [
  {
    cita: "Siento que todo se está digitalizando y mi negocio se va quedando atrás.",
    respuesta:
      "Es una preocupación real, no una exageración. Digitalizarse no es seguir una moda: es no perder a los clientes que hoy buscan, comparan y deciden de otra forma.",
  },
  {
    cita: "Todo el mundo habla de digitalizarse, de IA, de automatizar… pero no sé cómo ayudaría a mi negocio.",
    respuesta:
      "Es entendible: mucho ruido, poca claridad. El valor no está en la palabra de moda, está en lo concreto — facilitar tu operación del día a día y tomar mejores decisiones con la información que tu propio negocio ya genera. Una foto más clara de cómo estás hoy, dónde están las oportunidades de mejora y qué conviene hacer primero. Eso buscamos, no sumar tecnología por sumarla.",
  },
  {
    cita: "Dudo de que un consultor entienda de verdad cómo funciona lo mío.",
    respuesta:
      "Cada negocio opera a su manera. Por eso nuestro compromiso parte por escucharte y conversar contigo — entender cómo funciona lo tuyo antes que nada — para construir juntos soluciones que de verdad le sirvan a tu negocio. Nada de recetas genéricas.",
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
            <p className="text-sm text-text-secondary">{desafio.respuesta}</p>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
