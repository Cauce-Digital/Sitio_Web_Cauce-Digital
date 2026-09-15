import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { FormulaTrabajo } from "@/components/sections/FormulaTrabajo";

export const metadata: Metadata = {
  title: "Nosotros — Cauce Digital",
  description:
    "Detrás de Cauce hay alguien que entiende primero tu negocio, y propone tecnología después. Conoce nuestra historia y forma de trabajar.",
};

export default function NosotrosPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
        <div className="flex flex-col-reverse items-center gap-10 md:flex-row md:items-start">
          <div className="flex-1">
            <ScrollReveal>
              <h1 className="font-heading text-h1 md:text-h1-lg font-semibold text-text">
                Detrás de Cauce hay alguien que entiende primero tu negocio, y
                propone tecnología después.
              </h1>
              <p className="mt-4 text-base text-text-secondary md:text-lg">
                Cauce nace de la consolidación de experiencias en grandes
                consultoras y empresas de innovación y desarrollo
                tecnológico — traduciendo capacidades técnicas en valor de
                negocio.
              </p>
            </ScrollReveal>
          </div>

          <div className="flex-shrink-0">
            <Image
              src="/images/cauce-quien-soy.png"
              alt="Luis Valdés — fundador de Cauce Digital"
              width={300}
              height={300}
              className="rounded-full object-cover"
              priority
            />
          </div>
        </div>
      </section>

      <section className="bg-bg-alt">
        <div className="mx-auto max-w-6xl px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
          <ScrollReveal className="flex max-w-2xl flex-col gap-4">
            <h2 className="font-heading text-h2 md:text-h2-lg font-semibold text-text">
              Historia de Cauce
            </h2>
            <p className="text-base text-text-secondary">
              Cauce nace de la consolidación de experiencias en grandes
              consultoras y empresas de innovación y desarrollo
              tecnológico — traduciendo capacidades técnicas en valor de
              negocio, en organizaciones con los recursos para implementar
              lo que fuera necesario.
            </p>
            <p className="text-base text-text-secondary">
              Desde ese lugar, algo se fue haciendo cada vez más evidente:
              mientras las grandes empresas accedían a herramientas,
              metodologías y talento especializado, las pequeñas quedaban
              fuera de esa conversación. No por falta de necesidad — sino
              porque nadie les hablaba en su idioma ni construía soluciones
              a su escala.
            </p>
            <p className="text-base text-text-secondary">
              Cauce existe para acortar esa brecha. Para poner a disposición
              de pequeñas empresas y emprendedores las capacidades
              tecnológicas que antes eran solo para las grandes — y
              ayudarlos a sobrevivir la era digital, adaptarse a tiempos que
              no dejan de cambiar y mantenerse vigentes. Y crecer, si ese es
              su propósito.
            </p>
            <p className="text-base text-text-secondary">
              Porque las micro y pequeñas empresas sostienen la economía.
              Y merecen las mismas herramientas.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
        <ScrollReveal className="flex max-w-2xl flex-col gap-4">
          <h2 className="font-heading text-h2 md:text-h2-lg font-semibold text-text">
            Cómo trabajamos
          </h2>
          <p className="text-base text-text-secondary">
            Trabajamos como te gustaría que trabajara alguien de confianza:
            escuchando primero. Antes de proponerte nada, queremos entender
            cómo funciona tu negocio, qué te quita el sueño y hasta dónde
            quieres llegar. La tecnología viene después, y solo la que te
            sirve de verdad.
          </p>
          <p className="text-base text-text-secondary">
            No vendemos tecnología por vender tecnología. Si tu caso se
            resuelve con algo simple, te lo decimos y lo hacemos simple — no
            te vamos a empujar a un sistema caro y complicado para que la
            cuenta salga más alta. Preferimos que te quede algo que puedas
            usar y entender, a algo impresionante que no vas a tocar.
          </p>
          <p className="text-base text-text-secondary">
            Y cuidamos lo que entregamos. Revisamos nuestro propio trabajo
            con método y herramientas antes de darlo por terminado, porque lo
            que sale con nuestro nombre tiene que funcionar de verdad, no
            solo verse bien en una demo. Ese rigor no está para
            impresionarte: está para que te quedes tranquilo.
          </p>
        </ScrollReveal>
      </section>

      <FormulaTrabajo />

      <section className="bg-bg-alt">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
          <ScrollReveal className="flex max-w-2xl flex-col items-start gap-6">
            <h2 className="font-heading text-h2 md:text-h2-lg font-semibold text-text">
              ¿Conversamos?
            </h2>
            <p className="text-base text-text-secondary">
              La primera conversación no cuesta nada y no compromete a nada.
              Cuéntanos qué traes en mente y te damos una mirada honesta —
              aunque la respuesta sea «esto todavía no lo necesitas».
            </p>
            <Button
              asChild
              size="lg"
              className="font-semibold hover:bg-primary-hover"
            >
              <Link href="/contacto">Hablemos de tu negocio</Link>
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
