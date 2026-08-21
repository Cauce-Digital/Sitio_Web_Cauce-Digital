import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CasoCard } from "@/components/cards/CasoCard";
import { getCasosPublicados } from "@/lib/content";

export const metadata: Metadata = {
  title: "Portafolio | Cauce Digital",
  description:
    "Proyectos reales que hemos acompañado de principio a fin: cómo digitalizamos negocios como el tuyo.",
};

export default function PortafolioPage() {
  const casos = getCasosPublicados();

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
        <h1 className="font-heading text-h1 md:text-h1-lg font-semibold text-text">
          Portafolio
        </h1>
        <p className="mt-4 max-w-2xl text-base text-text-secondary md:text-lg">
          Proyectos que hemos acompañado de principio a fin. Mira cómo
          abordamos necesidades parecidas a la tuya.
        </p>

        {casos.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {casos.map((caso) => (
              <CasoCard key={caso.slug} caso={caso} />
            ))}
          </div>
        ) : (
          <p className="mt-10 max-w-xl text-base text-text-secondary">
            Estamos preparando los primeros casos para mostrar aquí.
            Mientras tanto, cuéntanos tu proyecto y conversamos directamente.
          </p>
        )}
      </section>

      <section className="bg-bg-alt">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
          <h2 className="font-heading text-h2 md:text-h2-lg font-semibold text-text">
            ¿Tu proyecto se parece a alguno de estos?
          </h2>
          <Button asChild size="lg" className="font-semibold hover:bg-primary-hover">
            <Link href="/contacto">Conversemos</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
