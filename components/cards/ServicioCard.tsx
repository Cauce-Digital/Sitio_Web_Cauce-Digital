import Link from "next/link";
import type { Pilar } from "@/lib/types";

export function ServicioCard({ pilar }: { pilar: Pilar }) {
  return (
    <div className="flex h-full flex-col gap-3 rounded-xl bg-card p-6 ring-1 ring-foreground/10">
      <h3 className="font-body text-h3 font-semibold text-primary">{pilar.nombre}</h3>
      <p className="text-sm text-text-secondary">{pilar.promesa}</p>
      <p className="text-sm text-text-secondary">{pilar.aQuienLeSirve}</p>
      <Link
        href={`/servicios/${pilar.slug}`}
        className="mt-auto text-sm font-semibold text-primary outline-none hover:text-primary-hover focus-visible:ring-2 focus-visible:ring-primary-light rounded-md"
      >
        Ver {pilar.nombre} →
      </Link>
    </div>
  );
}
