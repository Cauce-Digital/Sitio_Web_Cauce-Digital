"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { servicios } from "@/lib/servicios";

const navItems = [
  { label: "Servicios", href: "/servicios" },
  { label: "Portafolio", href: "/portafolio" },
  { label: "Nosotros", href: "/nosotros" },
];

const navLinkClassName =
  "text-sm font-body font-semibold text-text hover:text-primary rounded-md outline-none focus-visible:ring-2 focus-visible:ring-primary-light focus-visible:ring-offset-2";

// size="lg" en components/ui/button.tsx ya cumple el spec del Brief #4
// (alto 44px, radio 8px); aquí solo se ajustan peso de fuente y hover de marca.
//
// "Diagnóstico gratuito" es largo: bajo 400 px el botón puede encogerse y
// partir el texto en dos líneas (shrink + whitespace-normal), con menos
// padding y letra. Desde 400 px vuelve a una sola línea.
const ctaClassName =
  "shrink whitespace-normal px-3 text-center text-[13px] leading-tight font-semibold hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-primary-light min-[400px]:shrink-0 min-[400px]:whitespace-nowrap min-[400px]:px-5 min-[400px]:text-sm";

// Umbral (px) bajo el cual el header nunca se oculta — evita que desaparezca
// con el primer roce de scroll dentro del hero.
const UMBRAL_SCROLL_OCULTAR = 80;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [oculto, setOculto] = useState(false);
  const ultimoScrollY = useRef(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [serviciosExpanded, setServiciosExpanded] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") setDropdownOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    function manejarScroll() {
      const scrollActual = window.scrollY;

      if (scrollActual < UMBRAL_SCROLL_OCULTAR) {
        setOculto(false);
      } else if (scrollActual > ultimoScrollY.current) {
        setOculto(true);
      } else if (scrollActual < ultimoScrollY.current) {
        setOculto(false);
      }

      ultimoScrollY.current = scrollActual;
    }

    window.addEventListener("scroll", manejarScroll, { passive: true });
    return () => window.removeEventListener("scroll", manejarScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-border bg-background transition-transform duration-300",
        oculto && "-translate-y-full"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <Link
          href="/"
          className="shrink-0 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-primary-light focus-visible:ring-offset-2"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/images/CauceDigital-Transparente.png"
            alt="Cauce Digital"
            width={91}
            height={40}
            priority
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => {
            if (item.href !== "/servicios") {
              return (
                <Link key={item.href} href={item.href} className={navLinkClassName}>
                  {item.label}
                </Link>
              );
            }

            return (
              <div key="/servicios" className="relative" ref={dropdownRef}>
                <button
                  className={cn(navLinkClassName, "flex items-center gap-1")}
                  aria-expanded={dropdownOpen}
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                  onClick={() => router.push("/servicios")}
                >
                  Servicios
                  <ChevronDown className={cn("size-4 transition-transform duration-200", dropdownOpen && "rotate-180")} />
                </button>

                {dropdownOpen && (
                  <div
                    role="menu"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                    className="absolute left-0 top-full z-50 w-52 rounded-xl border border-border bg-background py-2 shadow-lg"
                  >
                    <div className="absolute -top-2 left-0 right-0 h-2" />
                    {servicios.map((servicio) => (
                      <Link
                        key={servicio.slug}
                        href={`/servicios/${servicio.slug}`}
                        role="menuitem"
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2 text-sm text-text-secondary hover:bg-bg-alt hover:text-primary outline-none focus-visible:bg-bg-alt focus-visible:text-primary"
                      >
                        {servicio.nombre}
                      </Link>
                    ))}
                    <div className="my-1 border-t border-border" />
                    <Link
                      href="/servicios"
                      role="menuitem"
                      onClick={() => setDropdownOpen(false)}
                      className="block px-4 py-2 text-sm font-semibold text-primary hover:bg-bg-alt outline-none focus-visible:bg-bg-alt"
                    >
                      Ver todos los servicios
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="lg" className={ctaClassName}>
            <Link href="/contacto">Diagnóstico gratuito</Link>
          </Button>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setMenuOpen((open) => !open)}
            className="flex size-11 shrink-0 items-center justify-center rounded-md text-text outline-none focus-visible:ring-2 focus-visible:ring-primary-light focus-visible:ring-offset-2 md:hidden"
          >
            {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-1 border-t border-border bg-background px-4 py-4 md:hidden">
          {navItems.map((item) => {
            if (item.href !== "/servicios") {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(navLinkClassName, "px-2 py-3")}
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <div key="/servicios" className="flex flex-col">
                <button
                  aria-expanded={serviciosExpanded}
                  onClick={() => setServiciosExpanded((v) => !v)}
                  className={cn(navLinkClassName, "flex items-center justify-between px-2 py-3")}
                >
                  Servicios
                  <ChevronDown className={cn("size-4 transition-transform duration-200", serviciosExpanded && "rotate-180")} />
                </button>
                {serviciosExpanded && (
                  <div className="flex flex-col gap-1 pl-4">
                    {servicios.map((servicio) => (
                      <Link
                        key={servicio.slug}
                        href={`/servicios/${servicio.slug}`}
                        onClick={() => { setMenuOpen(false); setServiciosExpanded(false); }}
                        className={cn(navLinkClassName, "px-2 py-2 font-normal text-text-secondary")}
                      >
                        {servicio.nombre}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      )}
    </header>
  );
}
