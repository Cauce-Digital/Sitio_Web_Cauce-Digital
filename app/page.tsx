import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { DesafiosComunes } from "@/components/sections/DesafiosComunes";
import { ResumenServicios } from "@/components/sections/ResumenServicios";
import { FormulaTrabajo } from "@/components/sections/FormulaTrabajo";
import { CasosDestacados } from "@/components/sections/CasosDestacados";
import { RecursosDisposicion } from "@/components/sections/RecursosDisposicion";
import { ResumenNosotros } from "@/components/sections/ResumenNosotros";
import { ContactoCierre } from "@/components/sections/ContactoCierre";

export const metadata: Metadata = {
  title: "Cauce Digital — Digitalización para PYMEs en Los Ríos",
  description:
    "Ayudamos a PYMEs a digitalizarse sin jerga y sin miedo. Diagnóstico, presencia, gestión y decisiones digitales desde Valdivia.",
};

export default function Home() {
  return (
    <>
      <Hero />
      <DesafiosComunes />
      <ResumenServicios />
      <FormulaTrabajo />
      <CasosDestacados />
      <RecursosDisposicion />
      <ResumenNosotros />
      <ContactoCierre />
    </>
  );
}
