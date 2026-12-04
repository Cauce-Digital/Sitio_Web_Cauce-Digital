import { FileCheck, Globe, Megaphone, Workflow } from "lucide-react";
import type { Servicio, SlugServicio } from "@/lib/types";

// Los 4 servicios del sitio, en orden de exhibición fijo (orden de demanda):
// coincide con /servicios, ResumenServicios (Home), el dropdown del Header y
// el Footer. No reordenar.
//
// Copy definitivo de R8c. Los 3 pasos de `formulaTrabajo` son el mismo
// recorrido para todos los servicios: Diagnóstico gratuito → Implementación →
// Resultados.
//
// Sin `pruebaConfianza` a propósito: ningún servicio tiene hoy un caso propio
// que lo respalde, y la landing omite ese bloque cuando el campo no existe.
export const servicios: Servicio[] = [
  {
    nombre: "Presencia Digital",
    slug: "presencia-digital",
    imagen: "/images/cauce_servicios_02.jpg",
    icono: Globe,
    promesa:
      "Tu vitrina para que clientes de Chile y el mundo conozcan tus servicios",
    aQuienLeSirve:
      "Para guías, operadores, transportistas y restoranes que hoy dependen del boca a boca o de una red social.",
    queResuelve:
      "El viajero decide antes de llegar: busca, compara y elige desde el celular, muchas veces desde otra ciudad o país. Si tu negocio no aparece, o aparece sin información clara, esa reserva se la lleva otro. Un sitio propio te pone en esa búsqueda, muestra tu experiencia con tus propias palabras y abre un canal directo con tus clientes, sin intermediarios.",
    alcanceHoy: [
      {
        titulo: "Un sitio web a la medida de tu negocio",
        texto: "Pensado primero para el celular.",
      },
      {
        titulo: "SEO local",
        texto:
          "Para que te encuentren quienes buscan lo que ofreces en tu zona.",
      },
      {
        titulo: "Contacto directo",
        texto:
          "WhatsApp y formulario, para que el cliente te escriba sin vueltas.",
      },
      {
        titulo: "Nosotros lo administramos",
        texto:
          "El sitio y el dominio son tuyos, y te los traspasamos cuando lo necesites.",
      },
    ],
    formulaTrabajo: [
      {
        titulo: "Diagnóstico gratuito",
        texto:
          "Conocemos tu negocio y a tus clientes, y definimos qué debe mostrar tu sitio.",
      },
      {
        titulo: "Implementación",
        texto:
          "Construimos el sitio, lo optimizamos para tu zona y lo publicamos.",
      },
      {
        titulo: "Resultados",
        texto:
          "Revisamos juntos cómo te están encontrando y ajustamos lo necesario.",
      },
    ],
    seoTitulo: "Presencia Digital para negocios turísticos | Cauce Digital",
    seoDescripcion:
      "Sitios web con SEO local para guías, operadores y negocios turísticos de Chile. Que los viajeros te encuentren antes de llegar.",
  },
  {
    nombre: "Marketing Digital",
    slug: "marketing-digital",
    imagen: "/images/cauce_servicios_01.jpg",
    icono: Megaphone,
    promesa: "Anuncia tus servicios y llega a quienes los están buscando",
    aQuienLeSirve:
      "Para quienes ya tienen dónde mostrarse y quieren que más viajeros los encuentren antes de llegar.",
    queResuelve:
      "Tener un sitio no basta si nadie llega a verlo. En temporada, el viajero busca \"qué hacer en Valdivia\" o \"tour en kayak cerca de mí\" y elige entre los primeros resultados. Un anuncio bien hecho te pone ahí, frente a quien ya está buscando lo que ofreces, y no frente a cualquiera.",
    alcanceHoy: [
      {
        titulo: "Campañas en Google Ads",
        texto: "Junto a nuestro socio especialista en marketing de Google.",
      },
      {
        titulo: "Anuncios en Meta",
        texto: "Instagram y Facebook, según el caso.",
      },
      {
        titulo: "Una página de destino clara",
        texto: "Tu sitio o la sección que mejor convierte.",
      },
      {
        titulo: "Presupuesto a tu medida",
        texto:
          "Definimos juntos cuánto invertir y lo revisamos según los resultados.",
      },
    ],
    formulaTrabajo: [
      {
        titulo: "Diagnóstico gratuito",
        texto:
          "Vemos qué vendes, a quién y en qué temporada, y si conviene anunciar ahora.",
      },
      {
        titulo: "Implementación",
        texto:
          "Armamos la campaña, la publicamos y la cuidamos mientras corre.",
      },
      {
        titulo: "Resultados",
        texto:
          "Revisamos juntos qué consultas llegaron y ajustamos dónde se invierte.",
      },
    ],
    seoTitulo: "Marketing Digital para negocios turísticos | Cauce Digital",
    seoDescripcion:
      "Anuncios en Google y redes para guías, operadores y negocios turísticos. Llega a los viajeros que ya están buscando lo que ofreces.",
  },
  {
    nombre: "Operación Digital",
    slug: "operacion-digital",
    imagen: "/images/cauce_servicios_03.jpg",
    icono: Workflow,
    promesa:
      "Facilita tu operación y lleva el control sin perder tiempo ni información",
    aQuienLeSirve:
      "Para quienes ya tienen clientes y sienten que la operación diaria se les está desordenando.",
    queResuelve:
      "Reservas por WhatsApp, pagos anotados en un cuaderno, datos de clientes repartidos en tres planillas, y el equipo y los proveedores coordinados a puro mensaje. Mientras el negocio es chico funciona, pero en temporada alta algo se pierde: una reserva duplicada, un guía que no supo del cambio de horario, un proveedor sin confirmar, un mes que no sabes si fue bueno. Ordenamos esa información en un solo lugar, para que dediques tu tiempo a atender a tus clientes y no a buscar datos.",
    alcanceHoy: [
      {
        titulo: "Una base de datos centralizada",
        texto:
          "Clientes, reservas y proveedores en herramientas como Airtable, pensadas para tu forma de trabajar.",
      },
      {
        titulo: "CRM",
        texto:
          "Para hacer seguimiento a consultas y clientes, sin que ninguno se te pierda.",
      },
      {
        titulo: "Coordinación con tu equipo",
        texto:
          "Quién hace qué, cuándo y con qué información, a la vista de todos.",
      },
      {
        titulo: "Gestión de proveedores",
        texto: "Contactos, confirmaciones y pagos en orden.",
      },
      {
        titulo: "Procesos más simples",
        texto: "Automatizaciones para las tareas repetitivas.",
      },
      {
        titulo: "Indicadores claros",
        texto: "Para saber cómo va tu temporada sin calcularlo a mano.",
      },
    ],
    formulaTrabajo: [
      {
        titulo: "Diagnóstico gratuito",
        texto:
          "Revisamos cómo operas hoy con tu equipo y tus proveedores, qué herramientas usas y dónde se pierde tiempo o información.",
      },
      {
        titulo: "Implementación",
        texto:
          "Configuramos las herramientas, traspasamos tus datos y te acompañamos mientras las incorporas.",
      },
      {
        titulo: "Resultados",
        texto:
          "Revisamos juntos cómo funciona el día a día y ajustamos lo necesario.",
      },
    ],
    seoTitulo: "Operación Digital para negocios turísticos | Cauce Digital",
    seoDescripcion:
      "Ordena reservas, clientes y procesos de tu negocio turístico con herramientas de gestión simples. Menos tiempo perdido, más control.",
  },
  {
    nombre: "Formalización Turística",
    slug: "formalizacion-turistica",
    imagen: "/images/cauce_servicios_04.jpg",
    icono: FileCheck,
    promesa:
      "Te apoyamos para formalizar tu negocio y te conectamos con quienes ya recorrieron ese camino",
    aQuienLeSirve:
      "Para quienes ya trabajan en turismo y quieren dar el paso de formalizarse, o quieren saber qué implica.",
    queResuelve:
      "Muchos negocios turísticos nacen de a poco: una salida con amigos que se vuelve tour, una cabaña que se empieza a arrendar. Llega un momento en que formalizarse abre puertas, como trabajar con agencias, postular a fondos o dar más confianza a tus clientes. Pero el camino no siempre es claro: qué registros aplican a tu servicio, qué fichas hay que completar y por dónde empezar. Te acompañamos en ese proceso, a tu ritmo y sin juicios.",
    alcanceHoy: [
      {
        titulo: "Orientación sobre el proceso",
        texto:
          "Qué requisitos aplican a tu tipo de servicio y en qué orden abordarlos.",
      },
      {
        titulo: "Apoyo con las fichas y registros",
        texto: "Los que pide la regulación turística.",
      },
      {
        titulo: "Acompañamiento general",
        texto: "Para que sepas en qué etapa estás y qué viene después.",
      },
      {
        titulo: "Contacto con nuestra red",
        texto:
          "Actores del turismo local que ya pasaron por este proceso.",
      },
    ],
    formulaTrabajo: [
      {
        titulo: "Diagnóstico gratuito",
        texto:
          "Conocemos tu servicio, en qué etapa estás y qué te pide la regulación.",
      },
      {
        titulo: "Implementación",
        texto:
          "Te acompañamos con los requisitos y las fichas, paso a paso.",
      },
      {
        titulo: "Resultados",
        texto:
          "Revisamos juntos qué se completó y qué sigue, y te conectamos con la red.",
      },
    ],
    seoTitulo: "Formalización Turística en Chile | Cauce Digital",
    seoDescripcion:
      "Te orientamos para formalizar tu negocio turístico: requisitos, fichas y registros, y te conectamos con quienes ya recorrieron ese camino.",
  },
];

// Slugs válidos de servicio, en el mismo orden de exhibición. Los usa la
// validación del frontmatter de los casos (lib/content.ts).
export const SLUGS_SERVICIOS: SlugServicio[] = servicios.map(
  (servicio) => servicio.slug
);

// Opción extra del formulario de contacto: no es un servicio, no tiene
// landing ni ícono.
export const OPCION_EVALUACION = {
  slug: "evaluacion",
  etiqueta: "Evaluación — aún no sé qué necesito",
} as const;
