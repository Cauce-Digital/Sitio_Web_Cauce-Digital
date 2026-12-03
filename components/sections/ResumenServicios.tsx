import Image from "next/image";
import Link from "next/link";
import { servicios } from "@/lib/servicios";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function ResumenServicios() {
  return (
    <section className="bg-wave-pattern">
      <div className="mx-auto max-w-6xl px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
        <ScrollReveal>
          <h2 className="font-heading text-h2 md:text-h2-lg font-semibold text-text">
            En qué te podemos ayudar
          </h2>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {servicios.map((servicio) => {
            const [primeraPalabra, ...restoPalabras] = servicio.nombre.split(" ");

            return (
            <ScrollReveal key={servicio.slug}>
              <Link
                href={`/servicios/${servicio.slug}`}
                className="servicio-card group relative block h-48 overflow-hidden rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-primary-light focus-visible:ring-offset-2"
              >
                {/* Frente: imagen + título, visible en reposo */}
                <div className="absolute inset-0">
                  <Image
                    src={servicio.imagen}
                    alt=""
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/50" />
                  <div className="absolute inset-0 flex items-end p-6">
                    <h3 className="flex flex-col text-h3 font-semibold">
                      <span className="font-heading italic uppercase text-white">
                        {primeraPalabra}
                      </span>
                      <span className="font-heading italic uppercase text-white">
                        {restoPalabras.join(" ")}
                      </span>
                    </h3>
                  </div>
                </div>

                {/* Panel: sube desde abajo al hacer hover/focus, cubre la imagen */}
                <div className="servicio-card__panel absolute inset-0 flex flex-col justify-center gap-3 bg-card p-6">
                  <h3 className="card__title font-heading text-h3 font-semibold text-primary">
                    {servicio.nombre}
                  </h3>
                  <p className="card__description text-sm text-text-secondary">
                    {servicio.promesa}
                  </p>
                </div>
              </Link>
            </ScrollReveal>
            );
          })}
        </div>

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
