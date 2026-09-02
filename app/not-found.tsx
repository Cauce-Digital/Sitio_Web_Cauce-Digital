import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center gap-6 px-4 py-section-sm text-center md:px-6 md:py-section-md">
      <span className="font-heading text-h1-lg font-semibold text-primary">404</span>
      <div className="flex flex-col gap-2">
        <h1 className="font-heading text-h1 md:text-h1-lg font-semibold text-text">
          Esta página no existe
        </h1>
        <p className="text-base text-text-secondary md:text-lg">
          Es posible que el enlace haya cambiado o que la página haya sido
          eliminada.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Button asChild size="lg" className="font-semibold hover:bg-primary-hover">
          <Link href="/">Inicio</Link>
        </Button>
        <Link
          href="/servicios"
          className="text-sm font-semibold text-primary outline-none hover:text-primary-hover focus-visible:ring-2 focus-visible:ring-primary-light rounded-md"
        >
          Servicios
        </Link>
        <Link
          href="/contacto"
          className="text-sm font-semibold text-primary outline-none hover:text-primary-hover focus-visible:ring-2 focus-visible:ring-primary-light rounded-md"
        >
          Contacto
        </Link>
      </div>
    </section>
  );
}
