import Link from "next/link";
import { getCasosPublicados } from "@/lib/content";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { CasoCard } from "@/components/cards/CasoCard";

export function CasosDestacados() {
  const casos = getCasosPublicados();

  // Si no hay casos publicados, la sección se oculta (no renderizar bloque huérfano).
  if (casos.length === 0) return null;

  return (
    <section className="bg-bg-alt">
      <div className="mx-auto max-w-6xl px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
        <ScrollReveal className="max-w-2xl">
          <h2 className="font-heading text-h2 md:text-h2-lg font-semibold text-text">
            Casos reales
          </h2>
          <p className="mt-2 text-base text-text-secondary">
            Proyectos que hemos acompañado de principio a fin. Mira cómo
            abordamos necesidades parecidas a la tuya.
          </p>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {casos.map((caso) => (
            <ScrollReveal key={caso.slug}>
              <CasoCard caso={caso} />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-8">
          <Link
            href="/portafolio"
            className="text-sm font-semibold text-primary outline-none hover:text-primary-hover focus-visible:ring-2 focus-visible:ring-primary-light rounded-md"
          >
            Ver todos los casos →
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
