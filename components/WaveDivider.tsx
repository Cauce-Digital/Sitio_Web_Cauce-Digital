import { cn } from "@/lib/utils";

// Motivo de onda "cauce" — divisor de sección placeholder (Brief #4 §12).
// Se dibuja una vez por sección, sin animación en loop y sin repetirse
// como fondo de texto: pierde su valor de firma si se abusa de él.
export function WaveDivider({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 80"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn("h-12 w-full text-secondary", className)}
    >
      <path
        d="M0 40C240 80 480 0 720 20C960 40 1200 80 1440 40V80H0V40Z"
        fill="currentColor"
      />
    </svg>
  );
}
