import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { siteConfig } from "@/lib/config";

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
              gustaría resolver en tu negocio y empezamos con un diagnóstico
              gratuito, sin compromiso.
            </p>
            <div className="w-full">
              <ContactForm origen="general" />
            </div>
            <p className="text-sm text-text-secondary">
              ¿Prefieres algo más directo?{" "}
              <a
                href={`https://wa.me/${siteConfig.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary underline underline-offset-4 outline-none hover:text-primary-hover focus-visible:ring-2 focus-visible:ring-primary-light rounded-md"
              >
                Escríbenos por WhatsApp
              </a>
              .
            </p>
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
