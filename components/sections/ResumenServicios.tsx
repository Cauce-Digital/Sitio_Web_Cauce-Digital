import Link from "next/link";
import { pilares } from "@/lib/pilares";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function ResumenServicios() {
  return (
    <section className="bg-bg-alt">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <ScrollReveal>
          <h2 className="font-heading text-2xl font-semibold text-text md:text-3xl">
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
                <h3 className="font-heading text-lg font-semibold text-primary group-hover:text-primary-hover">
                  {pilar.nombre}
                </h3>
                <p className="text-sm text-text-secondary">{pilar.bajada}</p>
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
