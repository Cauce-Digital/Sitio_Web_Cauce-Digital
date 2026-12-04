import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Servicio } from "@/lib/types";

export function ServicioCard({ servicio }: { servicio: Servicio }) {
  const Icono = servicio.icono;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
      <div className="relative h-44 w-full">
        <Image
          src={servicio.imagen}
          alt={servicio.nombre}
          fill
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-primary">
            <Icono className="size-5" aria-hidden="true" />
          </span>
          <h3 className="font-heading text-h3 font-semibold text-primary">{servicio.nombre}</h3>
        </div>
        <p className="text-sm text-text-secondary">{servicio.promesa}</p>
        <p className="text-sm text-text-secondary">{servicio.aQuienLeSirve}</p>
        <Link
          href={`/servicios/${servicio.slug}`}
          className="mt-auto inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-primary outline-none hover:text-primary-hover focus-visible:ring-2 focus-visible:ring-primary-light"
        >
          Ver {servicio.nombre}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
