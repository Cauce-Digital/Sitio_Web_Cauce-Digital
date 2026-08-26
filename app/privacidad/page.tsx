import type { Metadata } from "next";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Política de Privacidad · Cauce Digital",
  description:
    "Cómo Cauce Digital trata los datos que ingresas en el formulario de contacto.",
};

const FECHA_ACTUALIZACION = "26 de agosto de 2026";

export default function PrivacidadPage() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-section-sm md:px-6 md:py-section-md lg:py-section-lg">
      <ScrollReveal className="flex flex-col gap-8">
        <div>
          <h1 className="font-heading text-h1 md:text-h1-lg font-semibold text-text">
            Política de Privacidad
          </h1>
          <p className="mt-4 text-sm text-text-secondary">
            Última actualización: {FECHA_ACTUALIZACION}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="font-heading text-h2 md:text-h2-lg font-semibold text-text">
            ¿Qué datos pedimos?
          </h2>
          <p className="text-base text-text-secondary">
            Solo cuando decides escribirnos a través del formulario de
            contacto, te pedimos tu nombre completo, teléfono, correo
            electrónico, el nombre de tu empresa o negocio, y una descripción
            de tu consulta.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="font-heading text-h2 md:text-h2-lg font-semibold text-text">
            ¿Para qué los usamos?
          </h2>
          <p className="text-base text-text-secondary">
            Exclusivamente para responder tu consulta y contactarte. No
            usamos tus datos para publicidad ni los compartimos con terceros
            fuera de ese propósito.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="font-heading text-h2 md:text-h2-lg font-semibold text-text">
            ¿Dónde se almacenan?
          </h2>
          <p className="text-base text-text-secondary">
            Tus datos no se almacenan en una base de datos propia de este
            sitio. Se envían a Cauce Digital por correo (mediante Resend, un
            servicio de correo transaccional) y se registran en Airtable
            (una plataforma de gestión comercial de terceros, con servidores
            en EE.UU.), para uso exclusivo de Cauce Digital. El sitio no
            retiene tus datos una vez completado ese ciclo.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="font-heading text-h2 md:text-h2-lg font-semibold text-text">
            ¿Con quién se comparten?
          </h2>
          <p className="text-base text-text-secondary">
            Con nadie fuera de Cauce Digital. No vendemos ni cedemos tus
            datos, y no los usamos para fines distintos a responder tu
            consulta.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="font-heading text-h2 md:text-h2-lg font-semibold text-text">
            Servicios de terceros
          </h2>
          <p className="text-base text-text-secondary">
            Este sitio utiliza Turnstile de Cloudflare como servicio de
            verificación de seguridad invisible. Cloudflare procesa
            información técnica de tu dispositivo y navegador para
            determinar si eres un visitante humano. Este proceso ocurre sin
            interacción visible de tu parte. Para más información, consulta
            el{" "}
            <a
              href="https://www.cloudflare.com/cloudflare-customer-dpa-addendum/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-text"
            >
              Turnstile Privacy Addendum
            </a>{" "}
            de Cloudflare.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="font-heading text-h2 md:text-h2-lg font-semibold text-text">
            Tus derechos
          </h2>
          <p className="text-base text-text-secondary">
            Puedes solicitar acceso, rectificación o eliminación de tus datos
            escribiendo a{" "}
            <a
              href={`mailto:${siteConfig.correo}`}
              className="underline hover:text-text"
            >
              {siteConfig.correo}
            </a>
            . Te responderemos en un plazo razonable.
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}
