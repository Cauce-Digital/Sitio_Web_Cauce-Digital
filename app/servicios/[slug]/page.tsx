import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { pilares } from "@/lib/pilares";
import type { Pilar } from "@/lib/types";

// Fija las rutas a los 4 pilares conocidos: cualquier otro slug da 404
// en vez de intentar renderizar en tiempo de request (sitio 100% SSG).
export const dynamicParams = false;

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return pilares.map((pilar) => ({ slug: pilar.slug }));
}

function getPilarBySlug(slug: string): Pilar {
  const pilar = pilares.find((item) => item.slug === slug);
  if (!pilar) {
    throw new Error(`Pilar "${slug}" no existe en lib/pilares.ts`);
  }
  return pilar;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pilar = getPilarBySlug(slug);
  return {
    title: pilar.seoTitulo,
    description: pilar.seoDescripcion,
  };
}

export default async function PilarPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const pilar = getPilarBySlug(slug);

  return (
    <>
      <section className="bg-bg-alt">
        <div className="mx-auto max-w-6xl px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
          <h1 className="font-heading text-h1 md:text-h1-lg font-semibold text-text">
            {pilar.nombre}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-text-secondary md:text-lg">
            {pilar.promesa}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
        <div className="max-w-3xl space-y-4 text-base text-text-secondary">
          {pilar.queResuelve.split("\n\n").map((parrafo) => (
            <p key={parrafo.slice(0, 40)}>{parrafo}</p>
          ))}
        </div>
      </section>

      <section className="bg-bg-alt">
        <div className="mx-auto max-w-6xl px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
          <h2 className="font-heading text-h2 md:text-h2-lg font-semibold text-text">
            Cómo lo hacemos
          </h2>

          <ol className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {pilar.formulaTrabajo.map((paso, index) => (
              <li key={paso.titulo} className="flex flex-col gap-3">
                <span className="font-heading text-3xl font-semibold text-secondary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-body text-h3 font-semibold text-text">
                  {paso.titulo}
                </h3>
                <p className="text-sm text-text-secondary">{paso.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {pilar.pruebaConfianza && (
        <section className="mx-auto max-w-6xl px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
          <p className="max-w-2xl border-l-2 border-secondary pl-6 text-base italic text-text-secondary">
            {pilar.pruebaConfianza}
          </p>
        </section>
      )}

      <section className="bg-bg-alt">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
          <h2 className="font-heading text-h2 md:text-h2-lg font-semibold text-text">
            ¿Este es tu próximo paso?
          </h2>
          <Button asChild size="lg" className="font-semibold hover:bg-primary-hover">
            <Link href={`/contacto?origen=${pilar.slug}`}>
              Conversemos, sin compromiso
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
