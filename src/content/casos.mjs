/* ============================================================
   Contenido de Casos (Plan Maestro §2.6). 3 casos reales ANÓNIMOS.
   ES: copy aprobado. EN: el deck solo trae el TEMPLATE de casos (no los
   cuerpos), así que los textos *En son traducción fiel → validar con el
   cliente. La estructura del deck (labels, filtros, CTA) sí es tal cual.
   ============================================================ */

export const casosMeta = {
  title: "Casos de logística China–México | Sama Forwarding",
  description: "Conoce los casos publicados de manufactura, autopartes y retail: decisiones de coordinación logística en el corredor China–Manzanillo–Bajío.",
  hero: {
    label: "Evidencia operativa",
    h1: "Casos de coordinación logística China–México",
    parrafo: "No describimos cómo trabajamos. Mostramos qué pasa cuando lo hacemos. Casos reales de empresas industriales del Bajío que convirtieron su logística de importación en una estructura estable y anticipada.",
  },
  filtroH2: "Encuentra el caso que se parece a tu operación.",
  filtroCategorias: ["Todos", "Manufactura", "Autopartes", "Retail / Comercializadora"],
  cierre: {
    label: "Siguiente paso",
    titulo: "¿Tu planta importa desde China vía Manzanillo?",
    texto: "Trabajamos con empresas industriales del Bajío que necesitan que su logística de importación deje de ser una sorpresa mensual y se convierta en una estructura. Si importas volumen constante y buscas estabilidad operativa, podemos analizar tu flujo actual sin costo y sin compromiso.",
  },
};

export const casosMetaEn = {
  title: "China–Mexico Logistics Case Studies | Sama Forwarding",
  description: "Explore manufacturing, auto parts and retail case studies on shipment visibility and logistics coordination along the China–Manzanillo–Bajío corridor.",
  hero: {
    label: "Operational evidence",
    h1: "China–Mexico import logistics case studies",
    parrafo: "We don't describe how we work. We show what happens when we do. Real cases of Bajío industrial companies that turned their import logistics into a stable, predictable structure.",
  },
  filtroH2: "Find the case that resembles your operation.",
  filtroCategorias: ["All", "Manufacturing", "Auto Parts", "Retail / Trading"],
  cierre: {
    label: "Next step",
    titulo: "Does your plant import from China via Manzanillo?",
    texto: "We work with Bajío industrial companies that need their import logistics to stop being a monthly surprise and become a structure. If you import constant volume and are looking for operational stability, we can analyze your current flow at no cost and no obligation.",
  },
};

export const casos = [
  {
    slug: "manufactura-control-importaciones",
    seo: {
      es: { title: "Caso de manufactura: importaciones China | Sama Forwarding", desc: "Conoce un caso de coordinación de importaciones para manufactura del Bajío: seguimiento desde China, comunicación de hitos y recepción en planta." },
      en: { title: "Manufacturing Import Logistics Case Study | Sama", desc: "Explore a Bajío manufacturing case involving imports from China: shipment tracking, milestone communication and coordination of plant deliveries." },
    },
    industria: "Manufactura Industrial",
    industriaEn: "Industrial Manufacturing",
    categoria: "Manufactura",
    categoriaEn: "Manufacturing",
    titulo: "Mayor control sobre importaciones recurrentes desde China",
    tituloEn: "Greater control over recurring imports from China",
    card: {
      contexto: "Empresa manufacturera del Bajío con importaciones recurrentes desde China vía Manzanillo requería mayor visibilidad para coordinar abastecimiento y transporte.",
      resultado: "Mayor capacidad de anticipación y coordinación logística.",
    },
    cardEn: {
      contexto: "A Bajío manufacturing company with recurring imports from China via Manzanillo needed more visibility to coordinate supply and transport.",
      resultado: "Greater anticipation and logistics coordination.",
    },
    contexto: "Empresa manufacturera del Bajío que produce componentes industriales. Importa regularmente desde distintos proveedores en China por vía marítima a Manzanillo y traslado a planta.",
    contextoEn: "A Bajío manufacturing company that produces industrial components. It imports regularly from various suppliers in China by sea to Manzanillo and then transfers to its plant.",
    desafio: "Incertidumbre sobre el estado real de los embarques. La información llegaba de múltiples fuentes y no permitía anticipar cuándo la mercancía estaría disponible para el traslado terrestre, presionando la planeación interna.",
    desafioEn: "Uncertainty about the real status of shipments. Information arrived from multiple sources and didn't allow anticipating when the goods would be available for ground transport, pressuring internal planning.",
    solucion: "Sama coordinó el flujo completo China–Manzanillo–Bajío: seguimiento desde origen, monitoreo en tránsito, coordinación previa al arribo y comunicación continua de los hitos.",
    solucionEn: "Sama coordinated the full China–Manzanillo–Bajío flow: tracking from origin, in-transit monitoring, pre-arrival coordination, and continuous communication of milestones.",
    resultado: "Mayor visibilidad del avance de los embarques y mejor coordinación entre áreas. Mayor capacidad de anticipación para planear logística, abastecimiento y recepción.",
    resultadoEn: "Greater visibility of shipment progress and better coordination across areas. Greater ability to anticipate and plan logistics, supply, and receiving.",
    testimonio: {
      cita: "Lo que más valoramos fue contar con información más clara durante todo el proceso. Eso nos permitió planear con mayor anticipación y reducir la incertidumbre operativa.",
      autor: "Gerencia de Logística, Empresa Manufacturera del Bajío",
      citaEn: "What we valued most was having clearer information throughout the entire process. That allowed us to plan further ahead and reduce operational uncertainty.",
      autorEn: "Logistics Management, Bajío Manufacturing Company",
    },
  },
  {
    slug: "autopartes-coordinacion-logistica",
    seo: {
      es: { title: "Caso de autopartes: coordinación logística | Sama Forwarding", desc: "Conoce un caso de coordinación de importaciones de autopartes desde China para apoyar la disponibilidad de materiales y la planeación de producción." },
      en: { title: "Auto Parts Logistics Case Study | Sama Forwarding", desc: "Explore an auto parts import coordination case focused on material availability, shipment visibility and production planning in the Bajío." },
    },
    industria: "Autopartes",
    industriaEn: "Auto Parts",
    categoria: "Autopartes",
    categoriaEn: "Auto Parts",
    titulo: "Mejor coordinación logística para abastecimiento de producción",
    tituloEn: "Better logistics coordination for production supply",
    card: {
      contexto: "Fabricante de autopartes del Bajío con importaciones recurrentes desde Asia requería mayor visibilidad sobre la disponibilidad de materiales.",
      resultado: "Mayor previsibilidad en la operación logística.",
    },
    cardEn: {
      contexto: "A Bajío auto parts manufacturer with recurring imports from Asia needed more visibility into material availability.",
      resultado: "Greater predictability in the logistics operation.",
    },
    contexto: "Empresa proveedora del sector automotriz del Bajío. Importa componentes desde China para alimentar procesos productivos.",
    contextoEn: "A supplier to the Bajío automotive sector. It imports components from China to feed its production processes.",
    desafio: "La coordinación entre logística, almacén y producción dependía de información actualizada sobre el avance de los embarques. La incertidumbre dificultaba anticipar el abastecimiento.",
    desafioEn: "Coordination between logistics, warehouse, and production depended on up-to-date information about shipment progress. Uncertainty made it hard to anticipate supply.",
    solucion: "Sama implementó coordinación integral del corredor con seguimiento operativo continuo y comunicación de los eventos relevantes de cada embarque.",
    solucionEn: "Sama implemented end-to-end corridor coordination with continuous operational tracking and communication of each shipment's relevant events.",
    resultado: "Mayor claridad sobre el estado de las importaciones y mejor coordinación entre áreas. Decisiones con más información y menos seguimiento reactivo.",
    resultadoEn: "Greater clarity on the status of imports and better coordination across areas. Decisions with more information and less reactive follow-up.",
    testimonio: {
      cita: "Tener mayor visibilidad de cada embarque facilitó la coordinación interna y mejoró nuestra capacidad de planeación.",
      autor: "Responsable de Logística, Industria de Autopartes",
      citaEn: "Having greater visibility of each shipment made internal coordination easier and improved our planning capacity.",
      autorEn: "Logistics Lead, Auto Parts Industry",
    },
  },
  {
    slug: "retail-temporadas-alta-demanda",
    seo: {
      es: { title: "Caso de retail: importaciones desde China | Sama Forwarding", desc: "Conoce un caso de seguimiento de embarques para una comercializadora: visibilidad del flujo logístico y coordinación de recepción e inventario." },
      en: { title: "Retail Import Logistics Case Study | Sama Forwarding", desc: "Explore a retail import case focused on shipment visibility, goods receiving and inventory coordination for high-demand seasons." },
    },
    industria: "Retail / Comercializadora",
    industriaEn: "Retail / Trading",
    categoria: "Retail / Comercializadora",
    categoriaEn: "Retail / Trading",
    titulo: "Importaciones más organizadas para temporadas de alta demanda",
    tituloEn: "More organized imports for high-demand seasons",
    card: {
      contexto: "Empresa comercializadora que importa productos desde China buscaba mejorar la coordinación y seguimiento de sus embarques.",
      resultado: "Mayor orden y previsibilidad durante el proceso logístico.",
    },
    cardEn: {
      contexto: "A trading company that imports products from China wanted to improve the coordination and tracking of its shipments.",
      resultado: "Greater order and predictability throughout the logistics process.",
    },
    contexto: "Comercializadora mexicana dedicada a la importación de mercancías desde China para distribución nacional. La disponibilidad oportuna del inventario era clave para la planeación.",
    contextoEn: "A Mexican trading company dedicated to importing goods from China for national distribution. Timely inventory availability was key to planning.",
    desafio: "Necesitaba información más clara sobre el avance de sus embarques. La falta de visibilidad dificultaba la coordinación entre compras, logística y almacén.",
    desafioEn: "It needed clearer information about the progress of its shipments. The lack of visibility made coordination between purchasing, logistics, and warehouse difficult.",
    solucion: "Sama coordinó la operación de origen a destino final, con seguimiento continuo y comunicación estructurada de los hitos.",
    solucionEn: "Sama coordinated the operation from origin to final destination, with continuous tracking and structured communication of milestones.",
    resultado: "Mejor visibilidad del flujo logístico y mayor capacidad para coordinar recepción de mercancías y planeación de inventarios.",
    resultadoEn: "Better visibility of the logistics flow and greater ability to coordinate goods receiving and inventory planning.",
    testimonio: {
      cita: "La comunicación durante la operación nos permitió tener mayor claridad sobre nuestros embarques y planear mejor nuestras actividades.",
      autor: "Área de Compras, Empresa Comercializadora",
      citaEn: "Communication during the operation gave us greater clarity about our shipments and let us plan our activities better.",
      autorEn: "Purchasing Department, Trading Company",
    },
  },
];

// Bloques del cuerpo en orden (página de caso individual). label bilingüe.
export const casoBloques = [
  { key: "contexto", label: "Contexto de la empresa", labelEn: "Company context" },
  { key: "desafio", label: "El desafío", labelEn: "The challenge" },
  { key: "solucion", label: "Cómo se construyó la operación", labelEn: "How the operation was built" },
  { key: "resultado", label: "El resultado", labelEn: "The result" },
];
