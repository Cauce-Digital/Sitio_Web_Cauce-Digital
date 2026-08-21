import Image from "next/image";
import Link from "next/link";
import type { Caso } from "@/lib/types";

export function CasoCard({ caso }: { caso: Caso }) {
  return (
    <Link
      href={`/portafolio/${caso.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10 outline-none transition-colors hover:ring-primary-light focus-visible:ring-2 focus-visible:ring-primary-light"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <Image src={caso.imagenPortada} alt={caso.titulo} fill className="object-cover" />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-6">
        <span className="text-xs font-semibold uppercase tracking-wide text-secondary-text">
          {caso.cliente}
        </span>
        <h3 className="font-body text-h3 font-semibold text-text group-hover:text-primary">
          {caso.titulo}
        </h3>
        <p className="text-sm text-text-secondary">{caso.resumen}</p>
        <span className="mt-2 text-sm font-semibold text-primary">Ver caso →</span>
      </div>
    </Link>
  );
}
