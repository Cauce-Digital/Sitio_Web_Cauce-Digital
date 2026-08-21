import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Contacto — Cauce Digital",
  description:
    "Cuéntanos qué te gustaría mejorar en tu negocio. Conversamos sin costo y sin compromiso.",
};

type Props = {
  searchParams: Promise<{ origen?: string }>;
};

export default async function ContactoPage({ searchParams }: Props) {
  const { origen } = await searchParams;

  return (
    <section className="mx-auto max-w-2xl px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
      <ScrollReveal className="flex flex-col gap-6">
        <div>
          <h1 className="font-heading text-h1 md:text-h1-lg font-semibold text-text">
            Conversemos
          </h1>
          <p className="mt-4 text-base text-text-secondary md:text-lg">
            No necesitas tenerlo todo claro para escribirnos. Cuéntanos qué te
            preocupa o qué te gustaría mejorar en tu negocio.
          </p>
        </div>
        <ContactForm origen={origen ?? "general"} />
      </ScrollReveal>
    </section>
  );
}
