import Link from "next/link";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function ContactoCierre() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
      <ScrollReveal className="flex max-w-2xl flex-col items-start gap-6">
        <h2 className="font-heading text-2xl font-semibold text-text md:text-3xl">
          Demos el primer paso
        </h2>
        <p className="text-base text-text-secondary">
          No necesitas tenerlo todo claro para escribirnos. Cuéntanos qué te
          preocupa o qué te gustaría mejorar en tu negocio, y conversamos —
          sin costo y sin compromiso.
        </p>
        <Button asChild size="lg" className="h-11 rounded-[8px] px-5 text-sm font-semibold hover:bg-primary-hover">
          <Link href="/contacto">Conversemos, sin compromiso</Link>
        </Button>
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
    </section>
  );
}
