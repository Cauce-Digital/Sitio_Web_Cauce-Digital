import { Hero } from "@/components/sections/Hero";
import { DesafiosComunes } from "@/components/sections/DesafiosComunes";
import { ResumenServicios } from "@/components/sections/ResumenServicios";
import { FormulaTrabajo } from "@/components/sections/FormulaTrabajo";
import { CasosDestacados } from "@/components/sections/CasosDestacados";
import { RecursosDisposicion } from "@/components/sections/RecursosDisposicion";
import { ResumenNosotros } from "@/components/sections/ResumenNosotros";
import { ContactoCierre } from "@/components/sections/ContactoCierre";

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
