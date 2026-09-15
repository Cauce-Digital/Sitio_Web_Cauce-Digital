"use client";

import { MagneticButton } from "@/components/ui/MagneticButton";

export function SitioWebButton({ url }: { url: string }) {
  const label = url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

  return (
    <div className="mt-6 flex justify-center">
      <MagneticButton strength={0.5} maxDistance={80}>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-colors duration-150 hover:bg-primary-hover"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4">
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </svg>
          {label}
        </a>
      </MagneticButton>
    </div>
  );
}
