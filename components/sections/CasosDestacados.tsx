import Image from "next/image";
import Link from "next/link";
import { getCasosPublicados } from "@/lib/content";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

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
              <Link
                href={`/portafolio/${caso.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10 outline-none transition-colors hover:ring-primary-light focus-visible:ring-2 focus-visible:ring-primary-light"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={caso.imagenPortada}
                    alt={caso.titulo}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2 p-6">
                  <span className="text-xs font-semibold uppercase tracking-wide text-secondary-text">
                    {caso.cliente}
                  </span>
                  <h3 className="font-body text-h3 font-semibold text-text group-hover:text-primary">
                    {caso.titulo}
                  </h3>
                  <p className="text-sm text-text-secondary">{caso.resumen}</p>
                  <span className="mt-2 text-sm font-semibold text-primary">
                    Ver caso →
                  </span>
                </div>
              </Link>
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
