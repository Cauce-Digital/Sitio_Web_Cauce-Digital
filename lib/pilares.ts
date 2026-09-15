import type { Pilar } from "@/lib/types";

// Copy completo de R4 (landings /servicios/[slug]). Orden de exhibición fijo:
// coincide con /servicios y con ResumenServicios.tsx de la Home — no reordenar.
export const pilares: Pilar[] = [
  {
    nombre: "Consultoría Digital",
    slug: "consultoria-digital",
    imagen: "/images/cauce_servicios_01.jpg",
    promesa:
      "Antes de invertir un peso en tecnología, ten claro qué te conviene digitalizar, en qué orden y por qué — con un diagnóstico exhaustivo y un plan de acción documentado.",
    aQuienLeSirve:
      "Si quieres entender a fondo tu situación digital actual antes de tomar decisiones o invertir en herramientas.",
    queResuelve:
      "La mayoría de las PYMEs siente que 'debería digitalizarse', pero no sabe por dónde partir: compra una herramienta que después no usa, o sigue postergando por miedo a equivocarse. El problema no es falta de ganas, es falta de un mapa.\n\nLa Consultoría Digital te da ese mapa. Revisamos en profundidad cómo funciona tu negocio hoy: los procesos que sigues, las herramientas que usas, los flujos de trabajo y dónde están las oportunidades reales de mejora. Todo eso se sintetiza en un informe con hallazgos, herramientas recomendadas y un plan de acción priorizado.\n\nEl resultado es tuyo: puedes implementarlo con nosotros, con otro proveedor o por tu cuenta. No te vendemos la solución — te damos la claridad para decidir bien.",
    formulaTrabajo: [
      {
        titulo: "Levantamiento del negocio",
        texto:
          "Nos tomamos el tiempo de conocer tu operación de verdad: cómo vendes, qué procesos haces a mano, qué herramientas usas, cómo fluye la información y dónde se traba el trabajo.",
      },
      {
        titulo: "Análisis y detección de oportunidades",
        texto:
          "Identificamos brechas, ineficiencias y oportunidades concretas de mejora — siempre a la medida de tu realidad, no de un manual genérico.",
      },
      {
        titulo: "Informe y plan de acción",
        texto:
          "Entregamos un documento con los hallazgos, las herramientas recomendadas y un plan priorizado. Claro, accionable y tuyo — lo implementas como mejor te convenga.",
      },
    ],
    // Sin caso propio aún — no inventar. La landing omite el bloque de
    // prueba/confianza por completo cuando este campo no está definido.
    seoTitulo: "Consultoría Digital para PYMEs: diagnóstico y plan de acción | Cauce Digital",
    seoDescripcion:
      "Revisamos tu operación, detectamos oportunidades y te entregamos un plan de acción documentado. Sin compromiso de compra. Cauce Digital, Valdivia.",
  },
  {
    nombre: "Presencia Digital",
    slug: "presencia-digital",
    imagen: "/images/cauce_servicios_02.jpg",
    promesa:
      "Tu espacio propio en internet: un sitio o canal de venta donde tus clientes te encuentran, confían en ti y te contactan o compran sin fricción.",
    aQuienLeSirve:
      "Si tu negocio existe solo en redes prestadas o necesitas un canal digital propio que te represente y trabaje por ti.",
    queResuelve:
      "Muchas PYMEs 'existen' solo en redes sociales prestadas: si cambia el algoritmo o cierran la cuenta, desaparecen. O tienen un sitio viejo que nadie mantiene y que en realidad controla quien lo hizo.\n\nPresencia Digital resuelve eso: un espacio propio en internet — tu sitio, tu dominio, tu catálogo — donde un cliente que te busca te encuentra, conoce tus servicios, confía en lo que ofreces y puede contactarte o comprarte sin fricción. Cauce administra la arquitectura por ti y puede traspasártela cuando quieras. Todo es de tu empresa desde el primer día.",
    formulaTrabajo: [
      {
        titulo: "Levantamiento",
        texto:
          "Entendemos a quién le vendes y qué tiene que lograr el sitio. Revisamos lo que ya tienes.",
      },
      {
        titulo: "Alcance acordado",
        texto:
          "Definimos por escrito qué incluye, qué no incluye, plazo y precio. Sin sorpresas.",
      },
      {
        titulo: "Construcción con avances",
        texto:
          "Desarrollamos por partes y te mostramos el sitio funcionando antes de darlo por terminado.",
      },
      {
        titulo: "Control de calidad",
        texto:
          "Probamos de punta a punta antes de publicar: formularios, correos, versión móvil y seguridad.",
      },
      {
        titulo: "Publicación y entrega",
        texto:
          "Conectamos tu dominio y te entregamos todos los accesos. El sitio queda bajo tu control — nosotros lo administramos por ti y te lo traspasamos cuando quieras.",
      },
    ],
    // Proxy del caso IHM hasta contar con testimonio autorizado — reemplazar
    // por nombre del cliente + cita cuando esté disponible. Sin métricas inventadas.
    pruebaConfianza:
      "Nuestro primer proyecto de este tipo fue un catálogo con cotizador online para una empresa real, entregado en producción y traspasado a nombre del cliente, con su propio dominio e infraestructura.",
    seoTitulo: "Desarrollo de sitios web y tiendas online para PYMEs | Cauce Digital",
    seoDescripcion:
      "Creamos tu sitio web o canal de venta profesional y te lo entregamos a nombre de tu empresa, sin quedar amarrado a nadie. Cauce Digital, Valdivia.",
  },
  {
    nombre: "Gestión Digital",
    slug: "gestion-digital",
    imagen: "/images/cauce_servicios_03.jpg",
    promesa:
      "Incorpora herramientas de gestión, ordena tus procesos y captura los datos de tu negocio — para que operar sea más fácil y decidir más claro.",
    aQuienLeSirve: "Si hay tareas que hoy haces a pura mano y memoria, o si tu información vive regada y es difícil de consultar.",
    queResuelve:
      "Hay trabajo que hoy funciona a pura memoria y esfuerzo manual: avisar por WhatsApp uno por uno, copiar datos de un lado a otro, revisar planillas para no olvidar un pedido. Funciona… hasta que crece el volumen o la persona que 'sabía cómo era' no está.\n\nGestión Digital incorpora las herramientas y los procesos que tu negocio necesita para operar con menos fricción: un CRM para llevar tus clientes, una base de datos ordenada con Airtable u otra plataforma, automatizaciones que reemplazan el aviso manual, KPIs que te muestran cómo vas. La idea no es llenarte de tecnología — es que el negocio funcione mejor con lo que ya tienes y con lo que tenga sentido agregar.",
    formulaTrabajo: [
      {
        titulo: "Entender cómo trabajas hoy",
        texto:
          "Miramos el proceso real paso a paso: quién hace qué, dónde se traba y qué te ha costado eso.",
      },
      {
        titulo: "Definir el objetivo",
        texto:
          "Elegimos un área concreta y acordamos qué se mejora y qué no — para que el proyecto no se infle sin control.",
      },
      {
        titulo: "Ordenar la información base",
        texto:
          "Definimos qué datos son clave, cómo se relacionan y dónde van a vivir.",
      },
      {
        titulo: "Construir e integrar",
        texto:
          "Levantamos las herramientas y las conectamos para que el trabajo fluya sin que nadie tenga que acordarse de hacerlo.",
      },
      {
        titulo: "Entrega con capacitación",
        texto:
          "No dejamos nada que 'ande solo' pero no sepas usar: reunión de entrega, manual y acompañamiento inicial incluidos.",
      },
    ],
    // Caso IHM (faceta de notificaciones) — no presentar como "app de gestión
    // completa". Reemplazar por nombre + testimonio cuando esté autorizado.
    pruebaConfianza:
      "Implementamos notificaciones automáticas por correo y WhatsApp en la plataforma de un cliente, que avisan tanto a quien cotiza como al dueño del negocio cada vez que entra una solicitud — reemplazando el aviso manual uno por uno.",
    seoTitulo: "Automatización de procesos y apps de gestión para PYMEs | Cauce Digital",
    seoDescripcion:
      "Automatizamos el trabajo repetitivo de tu negocio —avisos, tareas y procesos— con herramientas a tu medida y capacitación incluida. Cauce Digital, Valdivia.",
  },
  {
    nombre: "Decisiones Digitales",
    slug: "decisiones-digitales",
    imagen: "/images/cauce_servicios_04.jpg",
    promesa:
      "Transforma la información dispersa de tu negocio en algo consultable, claro y útil para decidir.",
    aQuienLeSirve: "Si ya tienes una base de datos o infraestructura de datos y quieres visualizar lo que está pasando en tu negocio.",
    queResuelve:
      "En muchos negocios la información importante está regada: un poco en WhatsApp, otro poco en planillas, en la memoria del dueño. Con los datos así, decidir es adivinar.\n\nDecisiones Digitales es para quienes ya tienen una infraestructura de datos — o están construyéndola con Gestión Digital — y quieren dar el siguiente paso: visualizar lo que está pasando, detectar patrones y tomar decisiones con respaldo real. Dashboards y reportes a tu medida, con herramientas que tú mismo puedes consultar y mantener.",
    formulaTrabajo: [
      {
        titulo: "Partir de la decisión",
        texto:
          "Primero entendemos qué necesitas saber. Recién ahí definimos qué dato hace falta y cómo capturarlo.",
      },
      {
        titulo: "Ordenar la información base",
        texto:
          "Limpiamos y normalizamos los datos para que lo que veas después sea confiable.",
      },
      {
        titulo: "Construir el dashboard",
        texto:
          "Montamos una vista clara de lo que importa — sin sofisticación innecesaria, con herramientas que puedas usar tú.",
      },
      {
        titulo: "Revisión de calidad",
        texto:
          "Verificamos que la información entre completa y sin duplicados. Una decisión vale lo que vale el dato que la sostiene.",
      },
    ],
    // Caso IHM (faceta de datos) — los portales en Notion/Airtable de otros
    // proyectos no se presentan como casos comerciales PYME. Reemplazar cuando
    // haya un caso "decisiones con datos" autorizado.
    pruebaConfianza:
      "Estructuramos una base de datos ordenada y normalizada para la plataforma de un cliente (clientes, cotizaciones y productos, con su panel de administración).",
    seoTitulo: "Ordena los datos de tu negocio para decidir mejor | Cauce Digital",
    seoDescripcion:
      "Capturamos y ordenamos la información de tu PYME en un lugar consultable y tuyo, para que decidir deje de ser adivinar. Herramientas a tu medida. Cauce Digital, Valdivia.",
  },
];
