import type { Pilar } from "@/lib/types";

// Copy completo de R4 (landings /servicios/[slug]). Orden de exhibición fijo:
// coincide con /servicios y con ResumenServicios.tsx de la Home — no reordenar.
export const pilares: Pilar[] = [
  {
    nombre: "Diagnóstico Digital",
    slug: "diagnostico-digital",
    imagen: "/images/cauce_servicios_01.jpg",
    promesa:
      "Antes de invertir un peso en tecnología, ten claro qué te conviene digitalizar, en qué orden y por qué.",
    aQuienLeSirve:
      "Si no sabes por dónde partir a digitalizarte, o te sientes perdido en el proceso.",
    queResuelve:
      'La mayoría de las PYMEs siente que "debería digitalizarse", pero no sabe por dónde partir: compra una herramienta que después no usa, o sigue postergando por miedo a equivocarse. El problema no es falta de ganas, es falta de un mapa.\n\nEl Diagnóstico Digital te da ese mapa. Miramos juntos cómo funciona hoy tu negocio —cómo vendes, qué haces a mano, dónde se te va el tiempo, qué riesgos corres si sigues igual— y salimos con un plan de acción claro: qué conviene digitalizar primero, con qué herramientas y qué esperar de cada paso. Sin tecnicismos y sin venderte nada que no necesites.\n\nEs, además, la forma más simple y económica de empezar a trabajar con nosotros: ideal si tu empresa es pequeña, si el mundo digital te genera dudas o si te sientes perdido en el proceso. No necesitas tenerlo todo claro para dar el primer paso; justamente para eso está este servicio.',
    formulaTrabajo: [
      {
        titulo: "Escuchar y entender",
        texto:
          "Nos tomamos el tiempo de conocer tu negocio de verdad: cómo vendes hoy, qué procesos haces a mano, qué te quita tiempo y cuál es tu nivel de comodidad con la tecnología. Escuchar bien es la mitad del trabajo.",
      },
      {
        titulo: "Reflexionar y detectar oportunidades",
        texto:
          "Con eso claro, identificamos dónde están las mejoras que más te sirven y qué riesgos corres si sigues igual — siempre a la medida de tu realidad, no de un manual.",
      },
      {
        titulo: "Recomendar un camino",
        texto:
          "Preparamos un plan de acción priorizado con las herramientas que mejor calzan contigo, muchas veces gratuitas o de bajo costo para partir. Nada sobredimensionado: si tu caso se resuelve simple, te lo decimos simple.",
      },
    ],
    // Sin caso propio aún — no inventar. La landing omite el bloque de
    // prueba/confianza por completo cuando este campo no está definido.
    seoTitulo: "Diagnóstico Digital para PYMEs: por dónde partir | Cauce Digital",
    seoDescripcion:
      "Te ayudamos a saber qué digitalizar primero y por qué, con un plan de acción a la medida de tu presupuesto y sin tecnicismos. Primera conversación sin costo. Cauce Digital, Valdivia.",
  },
  {
    nombre: "Presencia Digital",
    slug: "presencia-digital",
    imagen: "/images/cauce_servicios_02.jpg",
    promesa:
      "Un sitio web o canal de venta que te encuentra tu cliente, se ve profesional y queda 100% a tu nombre desde el primer día.",
    aQuienLeSirve:
      "Si tu negocio \"existe\" solo en redes prestadas o tu sitio actual no es realmente tuyo.",
    queResuelve:
      'Muchas PYMEs "existen" solo en redes sociales prestadas: si mañana cambia el algoritmo o te cierran la cuenta, desapareces. O tienen un sitio viejo que nadie mantiene y que en realidad controla la agencia que lo hizo.\n\nPresencia Digital resuelve eso: te damos un espacio propio en internet —tu sitio, tu dominio, tu catálogo— construido para que un cliente que te busca te encuentre y te contacte o te compre sin fricción. Y lo entregamos a nombre de tu empresa, no del nuestro. Nunca quedas amarrado a nadie para hacer un cambio.',
    formulaTrabajo: [
      {
        titulo: "Levantamiento del negocio",
        texto:
          "Entendemos a quién le vendes y qué tiene que lograr el sitio: ¿mostrar catálogo?, ¿recibir cotizaciones?, ¿captar contactos? Revisamos qué ya tienes (dominio, redes, fotos, textos).",
      },
      {
        titulo: "Alcance por escrito",
        texto:
          "Antes de programar una sola línea, acordamos qué páginas y qué funciones incluye, qué NO incluye, plazo y precio. Sin sorpresas después.",
      },
      {
        titulo: "Estructura y recorrido",
        texto:
          "Definimos cómo navega el visitante desde que llega hasta que te contacta o compra, y montamos la base de datos donde vivirá tu información (productos, cotizaciones, mensajes).",
      },
      {
        titulo: "Todo se crea a tu nombre",
        texto:
          "Desde el día uno registramos las cuentas (dominio, hosting, base de datos) como propiedad de tu empresa. Lo que construimos vive en tu terreno, no en el nuestro.",
      },
      {
        titulo: "Construcción con avances que revisas",
        texto:
          "Desarrollamos por partes y te mostramos el sitio funcionando en una dirección de prueba. Nada se da por terminado sin tu visto bueno.",
      },
      {
        titulo: "Pruebas y control de calidad",
        texto:
          "Antes de publicar probamos el sitio de punta a punta (que el formulario llegue, que el correo salga, que se vea bien en el celular) y hacemos una revisión interna, con nuestras propias prácticas de control de calidad, para confirmar que todo quede bien configurado y sin puertas abiertas por descuido.",
      },
      {
        titulo: "Publicación y entrega de llaves",
        texto:
          "Conectamos tu dominio, verificamos el candado de seguridad (SSL) y te entregamos todos los accesos. El sitio queda bajo tu control.",
      },
      {
        titulo: "Acompañamiento inicial",
        texto:
          "Un período acordado post-lanzamiento para ajustar cualquier detalle con calma.",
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
      "Que las tareas repetitivas de tu negocio pasen a hacerse solas, para que tu tiempo vuelva a lo importante.",
    aQuienLeSirve: "Si hay tareas repetitivas que hoy haces a mano y te quitan tiempo.",
    queResuelve:
      'Hay trabajo que hoy haces a pura mano y memoria: avisar por WhatsApp uno por uno, copiar datos de un lado a otro, revisar planillas para no olvidar un pedido, responder siempre lo mismo. Funciona… hasta que crece el volumen, se te pasa algo o la persona que "sabía cómo era" no está.\n\nGestión Digital ordena y automatiza ese trabajo operativo. Tomamos el proceso que hoy te quita tiempo y lo dejamos funcionando con menos esfuerzo: avisos automáticos, tareas que se disparan solas cuando corresponde, información que deja de vivir en la cabeza de alguien y pasa a estar ordenada. La idea no es llenarte de tecnología, es que el negocio funcione con menos fricción.',
    formulaTrabajo: [
      {
        titulo: "Entender cómo trabajas hoy",
        texto:
          "Antes de automatizar nada, miramos el proceso real paso a paso: quién hace qué, en qué orden, dónde se traba y qué te ha costado eso (tiempo, errores, cosas que se caen). No se puede mejorar lo que no se entiende bien.",
      },
      {
        titulo: "Acotar un objetivo claro",
        texto:
          "Elegimos un área concreta y definimos qué se va a automatizar y qué no —cuántos avisos, con qué frecuencia, para qué necesidad real del negocio—. Acotar bien es lo que evita que el proyecto se infle sin control.",
      },
      {
        titulo: "Ordenar la información base",
        texto:
          "Definimos qué datos son clave, cómo se relacionan y dónde van a vivir, para que lo que construyamos se pare sobre terreno firme y no sobre una planilla desordenada.",
      },
      {
        titulo: "Construir y conectar las herramientas",
        texto:
          'Levantamos la pieza que hace el trabajo y conectamos los servicios para que "cuando pasa X, ocurre Y" sin que nadie tenga que acordarse: por ejemplo, un aviso automático por correo o WhatsApp cada vez que entra un pedido o una cotización.',
      },
      {
        titulo: "Elegir herramientas a tu medida",
        texto:
          "Preferimos apoyarnos en herramientas que tú también puedas usar y mantener (como Airtable o ClickUp) antes que en sistemas caros y complejos que no necesitas. Si tu caso se resuelve simple, se resuelve simple.",
      },
      {
        titulo: "Probar que dispara cuando debe",
        texto:
          "Antes de dejar algo andando, lo revisamos y probamos internamente para confirmar que se activa en el momento correcto —y solo en ese—. Una automatización mal hecha molesta más que ayuda; por eso este control de calidad interno no se salta.",
      },
      {
        titulo: "Entrega con capacitación",
        texto:
          'No te dejamos con algo que "anda solo" pero que no sabes mirar: incluye una reunión para verlo funcionando, un manual de uso paso a paso y acompañamiento de seguimiento para los primeros días.',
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
      "Ordena la información de tu negocio para que tomar decisiones deje de ser adivinar y pase a ser mirar.",
    aQuienLeSirve: "Si tu información del negocio está dispersa y decidir se siente como adivinar.",
    queResuelve:
      "En muchos negocios la información importante está regada: un poco en WhatsApp, otro poco en cuadernos, en la memoria del dueño, en planillas que solo una persona entiende. Con los datos así, decidir es adivinar — y cuando quieres revisar cómo va algo, no hay dónde mirar.\n\nDecisiones Digitales ordena esa información dispersa y la deja en un lugar consultable y tuyo. Capturamos bien el dato desde su origen, lo estructuramos para que tenga sentido y lo dejamos de forma que puedas mirarlo y entender qué está pasando en tu negocio. A veces lo más valioso aparece ahí: métricas que no sabías que podías medir, con datos que ya tenías sin usar.",
    formulaTrabajo: [
      {
        titulo: "Partir de la decisión, no del dato",
        texto:
          "Primero entendemos qué necesitas saber o decidir y qué esperas lograr con eso. Recién ahí definimos qué dato hace falta capturar — no al revés. Ojalá con una forma de medir si mejoró.",
      },
      {
        titulo: "Descubrir lo que el dato ya te dice",
        texto:
          "Muchas veces, con la información que ya generas, se pueden mirar cosas nuevas: relaciones y patrones que no habías considerado. Parte del trabajo es mostrarte ese valor escondido.",
      },
      {
        titulo: "Ordenar la información base",
        texto:
          "Definimos cuáles son los datos clave, cómo se relacionan y cómo se capturan, y los dejamos normalizados —limpios y consistentes— para que lo que veas después sea confiable y no un enredo.",
      },
      {
        titulo: "Dejarlo donde puedas mirarlo tú",
        texto:
          "Preferimos herramientas que tú mismo puedas consultar y mantener (como Airtable, Notion o ClickUp) antes que sistemas caros y complejos. No te vendemos un tablero sofisticado que no vas a usar: buscamos que la información te sirva de verdad, a tu escala.",
      },
      {
        titulo: "Revisión de calidad del dato",
        texto:
          "Antes de darlo por bueno, revisamos internamente que la información entre completa, sin duplicados y bien ordenada. Una decisión vale lo que vale el dato que la sostiene.",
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
