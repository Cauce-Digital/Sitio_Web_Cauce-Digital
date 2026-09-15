import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SitioWebButton } from "@/components/portafolio/SitioWebButton";
import { getCasoBySlug, getCasosPublicados, parsearBloquesCaso } from "@/lib/content";

// Regla dura (Contrato #7 §6): solo los casos publicados generan ruta.
// dynamicParams=false hace que cualquier otro slug (incl. publicado:false) 404.
export const dynamicParams = false;

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getCasosPublicados().map((caso) => ({ slug: caso.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const caso = getCasoBySlug(slug);
  return {
    title: `${caso.titulo} | Portafolio Cauce Digital`,
    description: caso.resumen,
  };
}

export default async function CasoPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const caso = getCasoBySlug(slug);
  const bloques = parsearBloquesCaso(caso.contenido);

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pt-8 md:px-6">
        <nav aria-label="Breadcrumb" className="text-sm text-text-secondary">
          <Link href="/portafolio" className="hover:text-primary">
            Portafolio
          </Link>
          <span className="mx-2">/</span>
          <span className="text-text">{caso.titulo}</span>
        </nav>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
        <span className="text-xs font-semibold uppercase tracking-wide text-secondary-text">
          {caso.cliente}
        </span>
        <h1 className="mt-2 font-heading text-h1 md:text-h1-lg font-semibold text-text">
          {caso.titulo}
        </h1>

        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-xl">
          <Image
            src={caso.imagenPortada}
            alt={caso.titulo}
            fill
            className="object-cover"
            priority
          />
        </div>

        {caso.urlSitio && <SitioWebButton url={caso.urlSitio} />}

        <div className="mt-10 max-w-3xl space-y-10">
          {bloques.map((bloque) => (
            <div key={bloque.titulo} className="space-y-4">
              <h2 className="font-heading text-h2 font-semibold text-text">
                {bloque.titulo}
              </h2>
              {bloque.parrafos.map((parrafo) => (
                <p key={parrafo.slice(0, 40)} className="text-base text-text-secondary">
                  {parrafo}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-bg-alt">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
          <h2 className="font-heading text-h2 md:text-h2-lg font-semibold text-text">
            ¿Tu situación se parece?
          </h2>
          <Button asChild size="lg" className="font-semibold hover:bg-primary-hover">
            <Link href="/contacto?origen=portafolio">Conversemos</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
