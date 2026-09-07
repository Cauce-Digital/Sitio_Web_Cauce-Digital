import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ContactForm } from "@/components/forms/ContactForm";

export function ContactoCierre() {
  return (
    <section className="bg-bg-alt">
      <div className="mx-auto max-w-6xl px-4 py-section-sm md:px-6 md:py-8 lg:py-10">
        <div className="grid gap-10 md:grid-cols-2 md:items-start">
          <ScrollReveal className="flex flex-col items-start gap-4">
            <h2 className="font-heading text-h2 md:text-h2-lg font-semibold text-text">
              Demos el primer paso
            </h2>
            <p className="text-base text-text-secondary">
              No necesitas tenerlo todo claro para escribirnos. Cuéntanos qué te
              preocupa o qué te gustaría mejorar en tu negocio, y conversamos —
              sin costo y sin compromiso.
            </p>
            <div className="w-full">
              <ContactForm origen="general" />
            </div>
          </ScrollReveal>

          <div className="relative hidden aspect-[2/3] w-full max-h-[520px] self-center overflow-hidden rounded-xl md:block">
            <Image
              src="/images/cauce_img_form.jpg"
              alt=""
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
