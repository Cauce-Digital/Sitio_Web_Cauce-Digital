import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ServicioCard } from "@/components/cards/ServicioCard";
import { servicios } from "@/lib/servicios";

export const metadata: Metadata = {
  title: "Servicios para negocios turísticos | Cauce Digital",
  description:
    "Presencia, marketing, operación y formalización para guías, operadores, transporte y restoranes. Entra por el servicio que necesitas hoy.",
};

export default function ServiciosPage() {
  return (
    <>
      <section className="bg-wave-pattern">
        <div className="mx-auto max-w-6xl px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
          <h1 className="font-heading text-h1 md:text-h1-lg font-semibold text-text">
            Servicios
          </h1>
          <p className="mt-4 max-w-2xl text-base text-text-secondary md:text-lg">
            Cada negocio turístico llega en una etapa distinta. Por eso no hay
            un primer paso correcto: entras por el que necesitas hoy, y todos
            llevan al mismo cauce.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {servicios.map((servicio) => (
              <ServicioCard key={servicio.slug} servicio={servicio} />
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
            <Link href="/contacto">Agenda tu diagnóstico gratuito</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
