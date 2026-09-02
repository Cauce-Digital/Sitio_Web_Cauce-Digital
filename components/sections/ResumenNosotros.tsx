import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function ResumenNosotros() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
        <ScrollReveal className="flex max-w-2xl flex-col gap-4">
          <h2 className="font-heading text-h2 md:text-h2-lg font-semibold text-text">
            Quiénes somos
          </h2>
          <p className="text-base text-text-secondary">
            Cauce es una consultora de digitalización nacida en Valdivia, para
            las PYMEs de nuestra región y de todo Chile. Trabajamos de una
            forma simple: escuchamos tu negocio, te hablamos claro y ponemos
            la tecnología a trabajar por ti — sin tecnicismos y sin venderte
            lo que no necesitas. Para nosotros, digitalizarse bien no es
            acumular herramientas, sino recuperar tiempo y tomar mejores
            decisiones.
          </p>
          <Link
            href="/nosotros"
            className="text-sm font-semibold text-primary outline-none hover:text-primary-hover focus-visible:ring-2 focus-visible:ring-primary-light rounded-md"
          >
            Conoce más sobre nosotros →
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
