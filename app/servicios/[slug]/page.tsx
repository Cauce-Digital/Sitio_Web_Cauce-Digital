import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/forms/ContactForm";
import { RutaPasos } from "@/components/sections/RutaPasos";
import { servicios } from "@/lib/servicios";
import type { Servicio } from "@/lib/types";

// Fija las rutas a los 4 servicios conocidos: cualquier otro slug da 404
// en vez de intentar renderizar en tiempo de request (sitio 100% SSG).
export const dynamicParams = false;

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return servicios.map((servicio) => ({ slug: servicio.slug }));
}

function getServicioBySlug(slug: string): Servicio {
  const servicio = servicios.find((item) => item.slug === slug);
  if (!servicio) {
    throw new Error(`Servicio "${slug}" no existe en lib/servicios.ts`);
  }
  return servicio;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const servicio = getServicioBySlug(slug);
  return {
    title: servicio.seoTitulo,
    description: servicio.seoDescripcion,
  };
}

export default async function ServicioPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const servicio = getServicioBySlug(slug);

  return (
    <>
      <section className="relative h-48 w-full overflow-hidden md:h-72">
        <Image
          src={servicio.imagen}
          alt={servicio.nombre}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-6xl px-4 md:px-6">
            <h1 className="font-heading text-h1 md:text-h1-lg font-semibold text-white">
              {servicio.nombre}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-white md:text-lg">
              {servicio.promesa}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
        <div className="max-w-3xl space-y-4 text-base text-text-secondary">
          {servicio.queResuelve.split("\n\n").map((parrafo) => (
            <p key={parrafo.slice(0, 40)}>{parrafo}</p>
          ))}
        </div>
      </section>

      <section className="bg-bg-alt">
        <div className="mx-auto max-w-6xl px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
          <h2 className="font-heading text-h2 md:text-h2-lg font-semibold text-text">
            Lo que incluye hoy
          </h2>

          <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {servicio.alcanceHoy.map((item) => (
              <li
                key={item.titulo}
                className="rounded-xl bg-card p-6 ring-1 ring-foreground/10"
              >
                <strong className="block font-semibold text-text">
                  {item.titulo}
                </strong>
                <span className="mt-1 block text-sm text-text-secondary">
                  {item.texto}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
        <h2 className="font-heading text-h2 md:text-h2-lg font-semibold text-text">
          Cómo lo trabajamos
        </h2>
        <div className="mt-10">
          <RutaPasos pasos={servicio.formulaTrabajo} />
        </div>
      </section>

      {servicio.pruebaConfianza && (
        <section className="mx-auto max-w-6xl px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
          <p className="max-w-2xl border-l-2 border-secondary pl-6 text-base italic text-text-secondary">
            {servicio.pruebaConfianza}
          </p>
        </section>
      )}

      <section className="bg-bg-alt">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
          <h2 className="font-heading text-h2 md:text-h2-lg font-semibold text-text">
            ¿Este es tu próximo paso?
          </h2>
          <div className="w-full max-w-2xl">
            <ContactForm origen={servicio.slug} />
          </div>
        </div>
      </section>
    </>
  );
}
