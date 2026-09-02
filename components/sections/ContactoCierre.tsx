import Image from "next/image";
import { siteConfig } from "@/lib/config";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ContactForm } from "@/components/forms/ContactForm";

export function ContactoCierre() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
      <div className="grid gap-10 md:grid-cols-2 md:items-stretch">
        <ScrollReveal className="flex flex-col items-start gap-6">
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
          <p className="text-sm text-text-secondary">
            ¿Prefieres algo más directo?{" "}
            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary outline-none hover:text-primary-hover focus-visible:ring-2 focus-visible:ring-primary-light rounded-md"
            >
              Escríbenos por WhatsApp.
            </a>
          </p>
        </ScrollReveal>

        <div className="relative hidden min-h-[28rem] overflow-hidden rounded-xl md:block">
          <Image
            src="/images/cauce_img_form.jpg"
            alt=""
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
