"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import type { Caso } from "@/lib/types";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function CasoCard({ caso }: { caso: Caso }) {
  const router = useRouter();

  return (
    <div
      role="link"
      tabIndex={0}
      onClick={() => router.push(`/portafolio/${caso.slug}`)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          router.push(`/portafolio/${caso.slug}`);
        }
      }}
      className="group block w-full cursor-pointer rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-primary-light focus-visible:ring-offset-2"
    >
      <div className="caso-card-wrapper rounded-xl">
        <div className="relative z-[1] flex h-full min-h-[16rem] w-full flex-col overflow-hidden rounded-xl bg-primary">
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <Image src={caso.imagenPortada} alt={caso.titulo} fill className="object-cover" />
          </div>
          {caso.urlSitio && (
            <div className="flex justify-center pt-4">
              <MagneticButton className="inline-block" strength={0.4} maxDistance={60}>
                <a
                  href={caso.urlSitio}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white/90 hover:text-white"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                  </svg>
                  {caso.urlSitio.replace(/^https?:\/\/(www\.)?/, "")}
                </a>
              </MagneticButton>
            </div>
          )}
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
    </div>
  );
}
