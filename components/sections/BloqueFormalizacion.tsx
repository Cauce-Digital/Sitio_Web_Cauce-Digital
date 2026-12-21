import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

// Sub-tarea 1 de R8d: versión estática sin diseño propio. El diseño del bloque
// (fondo bg-primary-subtle, borde Cobre y un solo CTA) llega en la sub-tarea 2.
export function BloqueFormalizacion() {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
        <ScrollReveal className="flex max-w-2xl flex-col items-start gap-4">
          <h2 className="font-heading text-h2 md:text-h2-lg font-semibold text-text">
            Formalizarte también es un camino
          </h2>
          <p className="text-base text-text-secondary">
            Formalizar tu negocio abre puertas: trabajar con agencias y otros
            operadores, postular a fondos y beneficios públicos, y dar más
            confianza a tus clientes. Te orientamos con los requisitos y las
            fichas, y te conectamos con actores del turismo local que ya
            recorrieron ese camino. Sin presiones: es un afluente más, no una
            condición para empezar.
          </p>
          <Button
            asChild
            size="lg"
            className="font-semibold hover:bg-primary-hover"
          >
            <Link href="/servicios/formalizacion-turistica">
              Conoce Formalización Turística
            </Link>
          </Button>
        </ScrollReveal>
      </div>
    </section>
  );
}
