import Link from "next/link";
import { pilares } from "@/lib/pilares";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function ResumenServicios() {
  return (
    <section className="bg-bg-alt">
      <div className="mx-auto max-w-6xl px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
        <ScrollReveal>
          <h2 className="font-heading text-h2 md:text-h2-lg font-semibold text-text">
            En qué te podemos ayudar
          </h2>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {pilares.map((pilar) => (
            <ScrollReveal key={pilar.slug}>
              <Link
                href={`/servicios/${pilar.slug}`}
                className="group flex h-full flex-col gap-3 rounded-xl bg-card p-6 ring-1 ring-foreground/10 outline-none transition-colors hover:ring-primary-light focus-visible:ring-2 focus-visible:ring-primary-light"
              >
                <h3 className="font-body text-h3 font-semibold text-primary group-hover:text-primary-hover">
                  {pilar.nombre}
                </h3>
                <p className="text-sm text-text-secondary">{pilar.promesa}</p>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-8">
          <Link
            href="/servicios"
            className="text-sm font-semibold text-primary outline-none hover:text-primary-hover focus-visible:ring-2 focus-visible:ring-primary-light rounded-md"
          >
            Ver todos los servicios →
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
