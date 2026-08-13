"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "Servicios", href: "/servicios" },
  { label: "Portafolio", href: "/portafolio" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Blog", href: "/blog" },
];

const navLinkClassName =
  "text-sm font-body font-semibold text-text hover:text-primary rounded-md outline-none focus-visible:ring-2 focus-visible:ring-primary-light focus-visible:ring-offset-2";

// Overrides puntuales sobre buttonVariants para cumplir el spec exacto del
// Brief #4 (alto 44px, radio 8px, hover Azul 900) sin tocar components/ui/button.tsx.
const ctaClassName =
  "h-11 rounded-[8px] px-5 font-body text-sm font-semibold hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-primary-light";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <Link
          href="/"
          className="font-heading text-xl font-semibold text-primary outline-none focus-visible:ring-2 focus-visible:ring-primary-light focus-visible:ring-offset-2"
          onClick={() => setMenuOpen(false)}
        >
          Cauce Digital
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className={navLinkClassName}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild className={ctaClassName}>
            <Link href="/contacto">Conversemos</Link>
          </Button>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setMenuOpen((open) => !open)}
            className="flex size-11 items-center justify-center rounded-md text-text outline-none focus-visible:ring-2 focus-visible:ring-primary-light focus-visible:ring-offset-2 md:hidden"
          >
            {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-1 border-t border-border bg-background px-4 py-4 md:hidden">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className={cn(navLinkClassName, "px-2 py-3")}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
