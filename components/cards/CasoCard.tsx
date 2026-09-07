import Image from "next/image";
import Link from "next/link";
import type { Caso } from "@/lib/types";

export function CasoCard({ caso }: { caso: Caso }) {
  return (
    <Link
      href={`/portafolio/${caso.slug}`}
      className="group block w-full rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-primary-light focus-visible:ring-offset-2"
    >
      <div className="caso-card-wrapper rounded-xl">
        <div className="relative z-[1] flex h-full min-h-[16rem] w-full flex-col overflow-hidden rounded-xl bg-primary">
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <Image src={caso.imagenPortada} alt={caso.titulo} fill className="object-cover" />
          </div>
          <div className="flex flex-1 flex-col gap-2 p-6">
            <span className="text-xs font-semibold uppercase tracking-wide text-white/70">
              {caso.cliente}
            </span>
            <h3 className="font-heading text-h3 font-semibold text-white">{caso.titulo}</h3>
            <p className="text-sm text-white/80">{caso.resumen}</p>
            <span className="mt-2 text-sm font-semibold text-white">Ver caso →</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
