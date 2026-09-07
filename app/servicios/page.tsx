import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ServicioCard } from "@/components/cards/ServicioCard";
import { pilares } from "@/lib/pilares";

export const metadata: Metadata = {
  title: "Nuestros servicios | Cauce Digital",
  description:
    "Los cuatro pilares con los que ayudamos a las PYMEs a digitalizarse: diagnóstico, presencia, gestión y decisiones basadas en datos.",
};

export default function ServiciosPage() {
  return (
    <>
      <section className="bg-wave-pattern">
        <div className="mx-auto max-w-6xl px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
          <h1 className="font-heading text-h1 md:text-h1-lg font-semibold text-text">
            Nuestros servicios
          </h1>
          <p className="mt-4 max-w-2xl text-base text-text-secondary md:text-lg">
            Cuatro formas concretas de ayudarte a digitalizar tu negocio. Elige
            por dónde partir según lo que necesitas hoy.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {pilares.map((pilar) => (
              <ServicioCard key={pilar.slug} pilar={pilar} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bg-alt">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
          <h2 className="font-heading text-h2 md:text-h2-lg font-semibold text-text">
            ¿No sabes por dónde empezar?
          </h2>
          <Button asChild size="lg" className="font-semibold hover:bg-primary-hover">
            <Link href="/contacto">Conversemos</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
