import Link from "next/link";
import { Button } from "@/components/ui/button";
import { WaveDivider } from "@/components/WaveDivider";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Hero() {
  return (
    <section className="bg-bg-alt">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
        <ScrollReveal className="flex max-w-2xl flex-col items-start gap-6">
          <h1 className="font-heading text-h1 md:text-h1-lg font-semibold text-text">
            Digitalizamos tu negocio sin que tengas que volverte experto en
            tecnología.
          </h1>
          <p className="max-w-xl text-base text-text-secondary md:text-lg">
            En Cauce te escuchamos para entender tu rubro, te explicamos todo
            en simple y ponemos las herramientas a trabajar por ti.
          </p>
          <Button asChild size="lg" className="font-semibold hover:bg-primary-hover">
            <Link href="/contacto">Conversemos, sin compromiso</Link>
          </Button>
        </ScrollReveal>
      </div>
      <WaveDivider />
    </section>
  );
}
