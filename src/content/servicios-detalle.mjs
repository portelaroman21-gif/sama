// ============================================================
// Páginas de servicio U04 (flete marítimo) y U05 (transporte terrestre).
// Copy: "Paquete de implementación SEO/AEO/GEO · Semana 1 (16/11/2026)",
// agencia Comunícalo. Title, meta y H1: pestañas Metadatos / EN Metadatos.
// Bloques: { h2, p: [..], ol: [..], ul: [..], table: { head, rows }, note }
// En los textos, [[clave|texto]] es un enlace interno (clave de `rutas`).
// ============================================================

export const servicioFlete = {
  key: "servFlete",
  bg: "/assets/img/hero-servicios.jpg",
  es: {
    title: "Flete marítimo China–México | Sama Forwarding",
    description: "Coordina tu flete marítimo de China a Manzanillo con seguimiento operativo. Revisemos origen, carga y destino para definir el alcance de tu embarque.",
    label: "Servicios",
    crumb: "Flete marítimo China–México",
    h1: "Flete marítimo de China a México vía Manzanillo",
    intro: "Coordinamos el flete marítimo de China a México, en FCL o LCL, hasta el puerto de Manzanillo. Te apoyamos con la reserva, la documentación del embarque y el aviso de cada hito. Antes de planear la operación, revisamos tu carga, tus fechas y lo que necesitas en la entrega.",
    blocks: [
      { h2: "Opciones FCL y LCL", p: ["Con FCL contratas un contenedor completo para tu carga, de 20 o 40 pies según el volumen. Con LCL tu carga comparte contenedor con la de otros importadores y se consolida antes del embarque. No hay un umbral único para elegir: depende del volumen, el peso, el manejo, la frecuencia y la fecha en que necesitas la mercancía en planta. Revisamos ambas opciones con tus datos antes de cotizar."] },
      { h2: "Puertos de origen en China", p: ["Coordinamos salidas desde Shanghai, Ningbo, Shenzhen, Qingdao, Xiamen y Hong Kong hacia Manzanillo. En ruta directa, el tránsito marítimo es de aproximadamente 21 días; el tiempo real depende del puerto de origen, la naviera y el tipo de servicio."] },
      {
        h2: "Hitos del embarque",
        ol: [
          "Confirmación con el proveedor de la fecha de mercancía lista.",
          "Reserva con la naviera y cierre de documentación.",
          "Zarpe confirmado.",
          "Tránsito con seguimiento y aviso de cualquier cambio de itinerario.",
          "Arribo a Manzanillo con la documentación preparada para el despacho.",
          "Conexión con el transporte terrestre hacia tu planta o almacén.",
        ],
        p: ["Cada hito se comunica como confirmado, estimado o pendiente, para que tu equipo sepa con qué información está planeando."],
      },
      {
        h2: "Qué necesitamos para cotizar",
        ul: [
          "Ciudad o puerto del proveedor en China.",
          "Tipo de mercancía y fracción arancelaria, si ya la tienes.",
          "Volumen, peso y número de bultos.",
          "Fecha de mercancía lista y fecha requerida en destino.",
          "Incoterm acordado con el proveedor.",
          "Destino final en el Bajío.",
        ],
      },
      { h2: "Incoterms: FOB o EXW", p: ["El Incoterm define en qué punto la responsabilidad pasa del proveedor a tu empresa. Con FOB, el proveedor entrega la mercancía a bordo en el puerto de China y gestiona la exportación; desde ahí, el flete y el riesgo son tuyos. Con EXW, el proveedor solo pone la mercancía a disposición en su planta: la recolección, la exportación y el traslado al puerto corren por tu cuenta. Confirma el Incoterm en tu contrato: define qué coordinamos en origen."] },
      { h2: "Conexión con el transporte a tu planta", p: ["El flete marítimo termina en Manzanillo, pero tu operación no. Coordinamos el traslado terrestre hacia el Bajío como parte del mismo corredor. Conoce el [[corredor|corredor China–Manzanillo–Bajío]] y el servicio de [[servTerrestre|transporte terrestre]]."] },
    ],
    cta: { titulo: "¿Tienes un embarque desde China en puerta?", texto: "Comparte el origen, el volumen y la fecha requerida, y revisamos tu operación.", btn: "Solicita tu diagnóstico logístico gratuito" },
    serviceType: "Flete marítimo China–México (FCL y LCL)",
  },
  en: {
    title: "China to Mexico Ocean Freight | Sama Forwarding",
    description: "Coordinate FCL and LCL ocean freight from China to Manzanillo with shipment tracking and operational support. Discuss your cargo and delivery needs.",
    label: "Services",
    crumb: "China–Mexico Ocean Freight",
    h1: "Ocean freight from China to Mexico via Manzanillo",
    intro: "Coordinate FCL and LCL ocean freight from China to Manzanillo with support for booking, shipment documentation and milestone updates. We review your cargo, schedule and delivery requirements to plan the operation.",
    blocks: [
      { h2: "FCL and LCL options", p: ["With FCL, you book a full 20- or 40-foot container for your cargo, depending on volume. With LCL, your cargo shares a container with other importers' shipments and is consolidated before departure. There is no single threshold for choosing: it depends on volume, weight, handling, frequency and the date you need the goods at your plant. We review both options with your data before quoting."] },
      { h2: "Origin ports in China", p: ["We coordinate departures from Shanghai, Ningbo, Shenzhen, Qingdao, Xiamen and Hong Kong to Manzanillo. On a direct route, ocean transit takes approximately 21 days; actual timing depends on the origin port, shipping line and service."] },
      {
        h2: "Shipment milestones",
        ol: [
          "Cargo-ready date confirmed with your supplier.",
          "Booking with the shipping line and documentation cut-off.",
          "Confirmed departure.",
          "Transit tracking, with notice of any schedule change.",
          "Arrival in Manzanillo with documentation ready for clearance.",
          "Handover to inland transport to your plant or warehouse.",
        ],
        p: ["Each milestone is reported as confirmed, estimated or pending, so your team knows what information it is planning with."],
      },
      {
        h2: "What we need to quote",
        ul: [
          "Supplier's city or port in China.",
          "Type of goods and tariff classification, if available.",
          "Volume, weight and number of packages.",
          "Cargo-ready date and required delivery date.",
          "Incoterm agreed with your supplier.",
          "Final destination in the Bajío.",
        ],
      },
      { h2: "Incoterms: FOB or EXW", p: ["The Incoterm sets where responsibility passes from your supplier to your company. Under FOB, the supplier delivers the goods on board at the Chinese port and handles export clearance; from there, freight and risk are yours. Under EXW, the supplier only makes the goods available at its premises: pickup, export clearance and transport to the port are on your side. Confirm the Incoterm in your contract: it defines what we coordinate at origin."] },
      { h2: "Planning inland delivery", p: ["Ocean freight ends in Manzanillo, but your operation does not. We coordinate the inland leg to the Bajío as part of the same corridor. Explore the [[corredor|China–Manzanillo–Bajío corridor]] and our [[servTerrestre|inland transport service]]."] },
    ],
    cta: { titulo: "Have a shipment coming from China?", texto: "Share the origin, volume and required date, and we will review your operation.", btn: "Request your free logistics assessment" },
    serviceType: "China to Mexico ocean freight (FCL and LCL)",
  },
};

export const servicioTerrestre = {
  key: "servTerrestre",
  bg: "/assets/img/hero-corredor.jpg",
  es: {
    title: "Transporte Manzanillo–Bajío | Sama Forwarding",
    description: "Conecta la llegada de tu carga a Manzanillo con la entrega en el Bajío. Revisemos destino, coordinación y requisitos de tu operación terrestre.",
    label: "Servicios",
    crumb: "Transporte Manzanillo–Bajío",
    h1: "Transporte de carga de Manzanillo al Bajío",
    intro: "Conectamos la llegada de tu carga a Manzanillo con la entrega en tu planta o almacén del Bajío. Como parte de tu importación, coordinamos el transporte terrestre, las citas de recepción y la evidencia de entrega.",
    blocks: [
      {
        h2: "Destinos en el Bajío",
        table: {
          head: ["Estado", "Destinos de referencia"],
          rows: [
            ["Jalisco", "Guadalajara y Zapopan"],
            ["Guanajuato", "León, Silao, Irapuato y Celaya"],
            ["Querétaro", "Querétaro y su zona industrial"],
            ["Aguascalientes", "Aguascalientes"],
            ["San Luis Potosí", "San Luis Potosí"],
            ["Michoacán", "Según la operación"],
          ],
        },
        p: ["Si tu destino no aparece, compártelo en el diagnóstico y revisamos la ruta."],
      },
      { h2: "Coordinación después de la liberación", p: ["El transporte se prepara antes del arribo del buque. Cuando el contenedor queda liberado en Manzanillo, coordinamos el retiro con unidades dedicadas a la operación de Sama Forwarding, sin pasar la etapa a un transportista desconectado del resto del embarque. Si cambia la fecha de liberación, ajustamos el retiro y la cita de entrega contigo."] },
      {
        h2: "Requisitos de recepción en planta",
        p: ["Para programar la entrega confirmamos con tu equipo:"],
        ul: [
          "Horarios y requisitos de acceso a la planta o almacén.",
          "Cita de descarga y responsable de recibir.",
          "Personal, equipo y espacio disponibles para descargar.",
          "Si la recepción puede hacerse en varias entregas.",
        ],
      },
      { h2: "Trazabilidad y evidencia de entrega", p: ["Desde la salida del puerto hasta tu planta sabes en qué etapa está la carga. La operación cierra con la entrega documentada y la documentación completa, no al salir de Manzanillo."] },
    ],
    related: [["corredor", "Corredor China–Manzanillo–Bajío"], ["servFlete", "Flete marítimo China–México"]],
    relatedLabel: "Relacionado",
    cta: { titulo: "¿Necesitas llevar tu carga de Manzanillo a tu planta?", texto: "Comparte el destino, el tipo de contenedor y tu ventana de recepción.", btn: "Solicita tu diagnóstico logístico gratuito" },
    serviceType: "Transporte terrestre de contenedores Manzanillo–Bajío",
  },
  en: {
    title: "Manzanillo to Bajío Freight Transport | Sama Forwarding",
    description: "Connect your cargo arrival in Manzanillo with delivery to your plant or warehouse in the Bajío. Plan inland transport with Sama Forwarding.",
    label: "Services",
    crumb: "Manzanillo–Bajío Inland Transport",
    h1: "Inland freight transport from Manzanillo to the Bajío",
    intro: "Connect cargo arrival in Manzanillo with delivery to your plant or warehouse in the Bajío. We coordinate the inland leg, receiving requirements and delivery documentation as part of your import operation.",
    blocks: [
      {
        h2: "Delivery destinations",
        table: {
          head: ["State", "Reference destinations"],
          rows: [
            ["Jalisco", "Guadalajara and Zapopan"],
            ["Guanajuato", "León, Silao, Irapuato and Celaya"],
            ["Querétaro", "Querétaro and its industrial area"],
            ["Aguascalientes", "Aguascalientes"],
            ["San Luis Potosí", "San Luis Potosí"],
            ["Michoacán", "Depending on the operation"],
          ],
        },
        p: ["If your destination is not listed, include it in your assessment request and we will review the route."],
      },
      { h2: "Coordination after release", p: ["Inland transport is prepared before the vessel arrives. Once the container is released in Manzanillo, we coordinate pickup with units dedicated to Sama Forwarding's operation, instead of handing this leg to a carrier disconnected from the rest of the shipment. If the release date changes, we adjust pickup and the delivery appointment with you."] },
      {
        h2: "Receiving requirements",
        p: ["To schedule delivery, we confirm with your team:"],
        ul: [
          "Plant or warehouse hours and access requirements.",
          "Unloading appointment and the person receiving the cargo.",
          "Staff, equipment and space available for unloading.",
          "Whether the cargo can be received in several deliveries.",
        ],
      },
      { h2: "Tracking and proof of delivery", p: ["From port departure to your plant, you know which stage your cargo is in. The operation closes with documented delivery and complete paperwork, not when the cargo leaves Manzanillo."] },
    ],
    related: [["corredor", "China–Manzanillo–Bajío corridor"], ["servFlete", "China–Mexico ocean freight"]],
    relatedLabel: "Related",
    cta: { titulo: "Need to move your cargo from Manzanillo to your plant?", texto: "Share the destination, container type and receiving window.", btn: "Request your free logistics assessment" },
    serviceType: "Inland container transport Manzanillo–Bajío",
  },
};
