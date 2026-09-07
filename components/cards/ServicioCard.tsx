import Image from "next/image";
import Link from "next/link";
import type { Pilar } from "@/lib/types";

export function ServicioCard({ pilar }: { pilar: Pilar }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
      <div className="relative h-44 w-full">
        <Image
          src={pilar.imagen}
          alt={pilar.nombre}
          fill
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="font-heading text-h3 font-semibold text-primary">{pilar.nombre}</h3>
        <p className="text-sm text-text-secondary">{pilar.promesa}</p>
        <p className="text-sm text-text-secondary">{pilar.aQuienLeSirve}</p>
        <Link
          href={`/servicios/${pilar.slug}`}
          className="mt-auto text-sm font-semibold text-primary outline-none hover:text-primary-hover focus-visible:ring-2 focus-visible:ring-primary-light rounded-md"
        >
          Ver {pilar.nombre} →
        </Link>
      </div>
    </div>
  );
}
