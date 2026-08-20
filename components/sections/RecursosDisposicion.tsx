import Image from "next/image";
import { siteConfig } from "@/lib/config";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

// Nombre visible "Nuestras herramientas" (Copy Home R3 §6). El nombre de
// archivo se mantiene por convención del proyecto (§ alcance R3).
// Apagada por config al lanzar: siteConfig.herramientas.habilitado === false.
export function RecursosDisposicion() {
  if (!siteConfig.herramientas.habilitado) return null;

  return (
    <section className="mx-auto max-w-6xl px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
      <ScrollReveal className="max-w-2xl">
        <h2 className="font-heading text-h2 md:text-h2-lg font-semibold text-text">
          Nuestras herramientas
        </h2>
        <p className="mt-2 text-base text-text-secondary">
          Estas son las herramientas que dominamos y operamos por ti. No
          necesitas aprender a usarlas ni contratar a nadie más — nosotros las
          hacemos funcionar para tu negocio.
        </p>
      </ScrollReveal>

      <div className="mt-10 grid grid-cols-2 items-center gap-8 sm:grid-cols-3 md:grid-cols-4">
        {siteConfig.herramientas.lista.map((herramienta) => (
          <Image
            key={herramienta.nombre}
            src={herramienta.logo}
            alt={herramienta.nombre}
            width={120}
            height={40}
            className="mx-auto h-10 w-auto object-contain"
          />
        ))}
      </div>
    </section>
  );
}
