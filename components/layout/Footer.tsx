import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { servicios } from "@/lib/servicios";
import { HookSidebar } from "@/components/ui/HookSidebar";

const quickLinks = [
  { label: "Servicios", href: "/servicios" },
  { label: "Portafolio", href: "/portafolio" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Contacto", href: "/contacto" },
];

const socialLinks = [
  {
    label: "Instagram",
    href: siteConfig.redes.instagram,
    icon: (
      <path d="M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.256 1.216.598 1.772 1.153a4.908 4.908 0 0 1 1.153 1.772c.247.637.415 1.363.465 2.428.05 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 0 1-1.153 1.772 4.915 4.915 0 0 1-1.772 1.153c-.637.247-1.363.415-2.428.465-1.066.05-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 0 1-1.772-1.153 4.904 4.904 0 0 1-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.065.217-1.79.465-2.428a4.88 4.88 0 0 1 1.153-1.772A4.897 4.897 0 0 1 5.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.01 9.283 2 12 2Zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.25a3.25 3.25 0 1 1 0-6.5 3.25 3.25 0 0 1 0 6.5ZM17.25 5.75a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5Z" />
    ),
  },
  {
    label: "LinkedIn",
    href: siteConfig.redes.linkedin,
    icon: (
      <path d="M6.94 5a1.94 1.94 0 1 1-3.88 0 1.94 1.94 0 0 1 3.88 0ZM3.5 8.5h3.4V21H3.5V8.5Zm6.2 0h3.26v1.71h.05c.45-.86 1.56-1.77 3.22-1.77 3.44 0 4.07 2.27 4.07 5.22V21h-3.4v-6.06c0-1.44-.03-3.3-2.01-3.3-2.02 0-2.33 1.58-2.33 3.2V21H9.7V8.5Z" />
    ),
  },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-alt">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <Link
              href="/"
              className="font-heading text-lg font-semibold text-primary outline-none focus-visible:ring-2 focus-visible:ring-primary-light focus-visible:ring-offset-2"
            >
              Cauce Digital
            </Link>
            <p className="mt-4 text-sm text-text-secondary">
              {siteConfig.descripcion}
            </p>
            <p className="mt-2 text-sm text-text-secondary">
              Valdivia, Región de Los Ríos, Chile.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-h3 font-semibold text-text">Enlaces rápidos</h3>
            <ul className="mt-4 flex flex-col gap-2">
              {quickLinks.flatMap((link) => {
                const enlace = (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-secondary hover:text-primary outline-none focus-visible:ring-2 focus-visible:ring-primary-light focus-visible:ring-offset-2 rounded-md"
                    >
                      {link.label}
                    </Link>
                  </li>
                );

                if (link.href !== "/servicios") {
                  return [enlace];
                }

                return [
                  enlace,
                  <li key="servicios-hook" className="pl-1">
                    <HookSidebar
                      label="Servicios"
                      items={servicios.map((servicio) => ({
                        label: servicio.nombre,
                        href: `/servicios/${servicio.slug}`,
                      }))}
                      color="var(--color-primary)"
                      dashed={true}
                      className="mt-1"
                    />
                  </li>,
                ];
              })}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-h3 font-semibold text-text">Contacto</h3>
            <ul className="mt-4 flex flex-col gap-2">
              <li>
                <a
                  href={`mailto:${siteConfig.correo}`}
                  className="text-sm text-text-secondary hover:text-primary outline-none focus-visible:ring-2 focus-visible:ring-primary-light focus-visible:ring-offset-2 rounded-md"
                >
                  {siteConfig.correo}
                </a>
              </li>
            </ul>

            {socialLinks.some((social) => social.href) && (
              <div className="mt-4 flex gap-3">
                {socialLinks
                  .filter((social) => social.href)
                  .map((social) => (
                    <a
                      key={social.label}
                      href={social.href as string}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="flex size-9 items-center justify-center rounded-full text-text-secondary hover:text-primary outline-none focus-visible:ring-2 focus-visible:ring-primary-light focus-visible:ring-offset-2"
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor" className="size-5">
                        {social.icon}
                      </svg>
                    </a>
                  ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-text-secondary">
            © {new Date().getFullYear()} {siteConfig.nombre}. Todos los derechos
            reservados.
          </p>
          <Link
            href="/privacidad"
            className="text-xs text-text-secondary hover:text-primary outline-none focus-visible:ring-2 focus-visible:ring-primary-light focus-visible:ring-offset-2 rounded-md"
          >
            Política de Privacidad
          </Link>
        </div>
      </div>
    </footer>
  );
}
