import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { WaveDivider } from "@/components/WaveDivider";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src="/images/cauce_hero_rio.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
        <ScrollReveal className="flex max-w-2xl flex-col items-start gap-6">
          <h1 className="font-heading text-h1 md:text-h1-lg font-semibold text-white">
            Donde el turismo y lo digital confluyen.
          </h1>
          <p className="max-w-xl text-base text-white/90 md:text-lg">
            Acompañamos a guías, operadores, transportistas y restoranes a
            mostrarse, llegar a más viajeros, ordenar su operación y
            formalizarse. Te explicamos todo en simple y ponemos las
            herramientas a trabajar por ti.
          </p>
          <Button asChild size="lg" className="font-semibold hover:bg-primary-hover">
            <Link href="/contacto">Agenda tu diagnóstico gratuito</Link>
          </Button>
        </ScrollReveal>
      </div>
      <WaveDivider className="relative z-10" />
    </section>
  );
}
