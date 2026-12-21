import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { DesafiosComunes } from "@/components/sections/DesafiosComunes";
import { Afluentes } from "@/components/sections/Afluentes";
import { BloqueFormalizacion } from "@/components/sections/BloqueFormalizacion";
import { FormulaTrabajo } from "@/components/sections/FormulaTrabajo";
import { CasosDestacados } from "@/components/sections/CasosDestacados";
import { RecursosDisposicion } from "@/components/sections/RecursosDisposicion";
import { ResumenNosotros } from "@/components/sections/ResumenNosotros";
import { ContactoCierre } from "@/components/sections/ContactoCierre";

export const metadata: Metadata = {
  title: "Cauce Digital | Digitalización para negocios turísticos",
  description:
    "Sitios web, anuncios, gestión y formalización para guías, operadores, transporte y restoranes de Chile. Agenda tu diagnóstico gratuito.",
};

export default function Home() {
  return (
    <>
      <Hero />
      <DesafiosComunes />
      <Afluentes />
      <BloqueFormalizacion />
      <FormulaTrabajo />
      <CasosDestacados />
      <RecursosDisposicion />
      <ResumenNosotros />
      <ContactoCierre />
    </>
  );
}
