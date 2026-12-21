import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { servicios } from "@/lib/servicios";

// Sub-tarea 1 de R8d: versión estática. Todo el contenido está en el HTML; la
// versión con movimiento (sticky scroll, solo transform y opacity) llega en la
// sub-tarea 3. Los 4 servicios salen de lib/servicios.ts, en su orden fijo.
export function Afluentes() {
  return (
    <section className="bg-wave-pattern">
      <div className="mx-auto max-w-6xl px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
        <ScrollReveal className="max-w-2xl">
          <h2 className="font-heading text-h2 md:text-h2-lg font-semibold text-text">
            No existe un único camino correcto
          </h2>
          <p className="mt-2 text-base text-text-secondary">
            La estrategia es ordenar lo que tienes y seguir el camino natural
            hacia tus objetivos. Cada negocio llega en una etapa distinta:
            entras por lo que necesitas hoy, y todos los caminos llevan al
            mismo cauce.
          </p>
        </ScrollReveal>

        <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {servicios.map((servicio) => {
            const Icono = servicio.icono;

            return (
              <li key={servicio.slug}>
                <ScrollReveal className="h-full">
                  <Link
                    href={`/servicios/${servicio.slug}`}
                    className="flex h-full flex-col gap-3 rounded-xl bg-card p-6 ring-1 ring-foreground/10 outline-none hover:ring-foreground/25 focus-visible:ring-2 focus-visible:ring-primary-light"
                  >
                    <span className="flex size-10 items-center justify-center rounded-full bg-primary-subtle text-primary">
                      <Icono className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-h3 font-semibold text-primary">
                      {servicio.nombre}
                    </h3>
                    <p className="text-sm text-text-secondary">
                      {servicio.promesa}
                    </p>
                  </Link>
                </ScrollReveal>
              </li>
            );
          })}
        </ul>

        <ScrollReveal className="mt-8">
          <Link
            href="/servicios"
            className="text-sm font-semibold text-primary outline-none hover:text-primary-hover focus-visible:ring-2 focus-visible:ring-primary-light rounded-md"
          >
            Ver todos los servicios
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
