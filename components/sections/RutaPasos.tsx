import { Flag } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import type { FormulaTrabajoItem } from "@/lib/types";

// "Ruta" visual de pasos: una línea punteada conecta los pasos numerados y
// termina en una meta (bandera decorativa, sin texto). Vertical en móvil,
// horizontal desde md. Solo Tailwind y los tokens de marca, sin dependencias.
//
// Geometría: los marcadores miden 40px (size-10), así que su centro está a
// 20px del borde. La línea (2px) se ubica a 19px para quedar centrada en ellos:
// en móvil baja desde el primer marcador hasta la meta; en md va de izquierda
// a derecha, del primer marcador a la meta.
export function RutaPasos({ pasos }: { pasos: FormulaTrabajoItem[] }) {
  return (
    <ScrollReveal>
      <ol className="relative flex flex-col gap-10 md:flex-row md:gap-8">
        {/* Línea de la ruta — decorativa */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[19px] top-5 bottom-5 border-l-2 border-dashed border-secondary md:inset-x-5 md:top-[19px] md:bottom-auto md:border-l-0 md:border-t-2"
        />

        {pasos.map((paso, index) => (
          <li
            key={paso.titulo}
            className="relative flex gap-5 md:flex-1 md:flex-col md:gap-4"
          >
            <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full bg-primary font-heading text-lg font-semibold text-primary-foreground">
              {index + 1}
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="font-heading text-h3 font-semibold text-text">
                {paso.titulo}
              </h3>
              <p className="text-sm text-text-secondary">{paso.texto}</p>
            </div>
          </li>
        ))}

        {/* Meta — decorativa, sin texto */}
        <li aria-hidden="true" className="relative flex md:shrink-0">
          <span className="relative z-10 flex size-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
            <Flag className="size-5" aria-hidden="true" />
          </span>
        </li>
      </ol>
    </ScrollReveal>
  );
}
