import { empresa } from "../plan/es.ts"
import type { ContenidoQuiz } from "./types.ts"

export const oferta: ContenidoQuiz["oferta"] = {
  eyebrow: "// diagnóstico → plan de IA",
  titulo: "Por dónde empezar con IA en tu empresa",
  acento: "Por dónde empezar",
  bajada: "Responde unas preguntas y mira tu resultado en unos minutos. Después, si quieres, armamos el plan de tu empresa.",
  llevas: "Qué trae el plan",
  items: [
    "Tres oportunidades de IA para tu empresa. La primera sale del trabajo que más tiempo les lleva.",
    "Los primeros 90 días de esa primera oportunidad, mes a mes.",
    "Qué puedes hacer esta semana con tu equipo, sin contratar a nadie.",
  ],
  regalo: "Es gratis y es tuyo, trabajes con INNOV.AS o no.",
}

export const recorrido: ContenidoQuiz["recorrido"] = {
  volver: "Volver",
  seguir: "Seguir",
  verResultado: "Ver mi resultado",
  avance: (n, total) => `Pregunta ${n} de ${total}`,
}

/** Los ids son los de lib/quiz.ts. Las cuatro dimensiones usan las respuestas del plan, para que digan lo mismo. */
export const preguntas: ContenidoQuiz["preguntas"] = {
  rubro: {
    titulo: "¿A qué se dedica tu empresa?",
    acento: "tu empresa",
    ayuda: "Elige lo que hace tu empresa, no lo que hacen tus clientes.",
    opciones: {
      "servicios-profesionales": "Servicios profesionales",
      salud: "Salud",
      "industria-manufacturera": "Industria manufacturera",
      "distribucion-mayorista": "Distribución mayorista",
      "retail-alimenticio": "Retail alimenticio",
      seguros: "Seguros",
      "agroindustria-granos": "Agroindustria y granos",
      "credito-fintech": "Crédito y fintech",
      logistica: "Logística y transporte",
      construccion: "Construcción",
      otro: "Otra",
    },
    otra: {
      etiqueta: "¿Cuál es tu industria?",
      ayuda: "Con pocas palabras alcanza. Por ejemplo: hotelería.",
      error: "Escribe tu industria en 2 a 80 caracteres, sin links, @ ni los signos < y >.",
    },
  },
  tamano: {
    titulo: "¿Cuántas personas trabajan ahí?",
    acento: "Cuántas personas",
    opciones: { hasta_50: "Hasta 50", "50_a_200": "50 a 200", "200_a_500": "200 a 500", mas_de_500: "Más de 500" },
  },
  rol: {
    titulo: "¿Cuál es tu rol?",
    acento: "tu rol",
    opciones: {
      dueno_ceo: "Dueño o CEO",
      gerencia_general: "Gerencia general",
      direccion_area: "Dirección o gerencia de un área",
      otro: "Otro",
    },
  },
  uso_ia: {
    titulo: "¿Cómo usa IA hoy tu equipo?",
    acento: "hoy",
    opciones: empresa.dimensiones.uso_ia.respuestas,
  },
  criterio: {
    titulo: "Cuando aparece un caso difícil, ¿cómo se resuelve?",
    acento: "un caso difícil",
    opciones: empresa.dimensiones.criterio.respuestas,
  },
  datos: {
    titulo: "¿Dónde está la información con la que deciden?",
    acento: "la información",
    opciones: empresa.dimensiones.datos.respuestas,
  },
  reglas: {
    titulo: "¿Qué reglas tienen para usar IA con información de la empresa?",
    acento: "Qué reglas",
    opciones: empresa.dimensiones.reglas.respuestas,
  },
  tarea: { titulo: "¿Qué trabajo les lleva más tiempo?", acento: "más tiempo" },
  frecuencia: {
    titulo: "¿Cada cuánto lo hacen?",
    acento: "Cada cuánto",
    opciones: {
      diaria: "Todos los días",
      semanal: "Todas las semanas",
      mensual: "Todos los meses",
      cuando_aparece: "Cuando aparece un caso",
    },
  },
  freno: {
    titulo: "¿Qué los frenó hasta ahora?",
    acento: "hasta ahora",
    opciones: {
      por_donde_empezar: "No saber por dónde empezar",
      seguridad: "La seguridad de los datos",
      tiempo: "La falta de tiempo",
      costo: "El costo",
      ya_probamos: "Probamos y no funcionó",
      dudas_equipo: "El equipo tiene dudas",
    },
  },
  plazo: {
    titulo: "¿Cuándo te gustaría ver algo funcionando?",
    acento: "funcionando",
    opciones: {
      "3_meses": "En los próximos 3 meses",
      "3_a_6_meses": "En 3 a 6 meses",
      este_ano: "Este año",
      explorando: "Estoy explorando",
    },
  },
  decide: {
    titulo: "¿Quién decide avanzar con un proyecto así?",
    acento: "Quién decide",
    opciones: {
      yo: "Yo",
      yo_con_socios: "Yo, con mis socios o la dirección",
      directorio: "El directorio",
      otra_persona: "Otra persona",
    },
  },
  nota: {
    titulo: "Opcional: ¿qué decisión de todos los días te gustaría dejar de resolver tú?",
    acento: "dejar de resolver tú",
    ayuda: "Hasta 500 caracteres. No incluyas datos personales.",
    ayudaSalud: "No incluyas datos de pacientes.",
  },
}

/** El nivel y las dimensiones salen de content/plan. */
export const resultado: ContenidoQuiz["resultado"] = {
  eyebrow: "// tus respuestas → tu resultado",
  segun: "Así está tu empresa hoy, según lo que respondiste.",
  respuestas: "Lo que respondiste",
  industria: "Tu industria",
  sinFicha: "Otras empresas",
}

export const contacto: ContenidoQuiz["contacto"] = {
  titulo: "Deja tus datos para recibir el plan completo, a medida de tu empresa",
  acento: "el plan completo",
  bajada:
    "Trae tus tres oportunidades, los primeros 90 días de la primera y qué puedes hacer esta semana. Te mandamos un mail con un link: cuando lo abres, armamos el plan.",
  regalo: "Es gratis y es tuyo, trabajes con INNOV.AS o no.",
  campos: {
    nombre: "Nombre",
    email: "Email de la empresa",
    emailAyuda: "Tiene que ser de tu empresa, del mismo dominio que la web. Los emails personales, como Gmail, no sirven.",
    empresa: "Empresa",
    web: "Web de la empresa",
    webEjemplo: "tuempresa.com",
    webAyuda: "Vamos a recorrer tu sitio para entender mejor tu empresa y que el plan salga aún más a medida.",
    enviar: "Quiero mi plan",
    enviando: "Enviando...",
  },
  privacidad: {
    texto: "Usamos tus datos y tus respuestas para armar el plan y para contactarte con fines comerciales. Más detalle en la",
    link: "política de privacidad",
    href: "/privacidad",
  },
}

export const errores: ContenidoQuiz["errores"] = {
  nombreRequerido: "Ingresa tu nombre.",
  nombreLargo: "El nombre es demasiado largo.",
  nombreSinLinks: "El nombre no puede llevar links, @ ni los signos < y >.",
  emailInvalido: "Ingresa un email válido.",
  emailUnico: "Ingresa una sola dirección de email.",
  emailLargo: "El email es demasiado largo.",
  emailGratuito:
    "Necesitamos el email de tu empresa, del mismo dominio que la web. Los emails personales no sirven para el plan.",
  emailOtroDominio: "Necesitamos el email de tu empresa, del mismo dominio que la web que cargaste.",
  empresaRequerida: "Ingresa tu empresa.",
  empresaLarga: "El nombre de la empresa es demasiado largo.",
  empresaSinLinks: "El nombre de la empresa no puede llevar links, @ ni los signos < y >.",
  webRequerida: "Ingresa la web de tu empresa.",
  webHttp: "La web tiene que empezar con http:// o https://.",
  webInvalida: "Revisa la dirección de la web.",
  webLarga: "La dirección de la web es demasiado larga.",
  notaLarga: "El texto es demasiado largo: puede tener hasta 500 caracteres.",
  revisar: "Revisa tus datos y tus respuestas, y prueba de nuevo.",
  generico: "No pudimos enviar tu pedido del plan. Prueba de nuevo en unos minutos o escríbenos a hola@innov.as.",
}

export const exito = (email: string) => `Te mandamos un mail a ${email}. Abre el link y armamos tu plan.`

export const sinJs: ContenidoQuiz["sinJs"] = {
  texto: "El diagnóstico necesita JavaScript, que está desactivado en tu navegador.",
  link: "Escríbenos y lo vemos contigo",
  href: "/contacto",
}

/** Copiadas de las fichas aprobadas en el brain. "generico" es la de toda industria que todavía no tiene una propia. */
export const fichas: ContenidoQuiz["fichas"] = {
  "servicios-profesionales": {
    linea:
      "En estudios, consultoras y agencias, la IA ya se usa para buscar, resumir y redactar. Lo que suele faltar es que trabaje con el criterio de los socios.",
    oportunidades: [
      {
        id: "armar-entregables",
        tarea: "Armar informes y documentos para clientes",
        resumen:
          "Cada documento arranca de un borrador armado con los trabajos anteriores del equipo, y el profesional dedica su tiempo a revisar y decidir.",
      },
      {
        id: "responder-clientes",
        tarea: "Responder consultas y pedidos de clientes",
        resumen:
          "Cada pedido tiene un responsable y un estado, y la respuesta llega con un borrador listo para revisar.",
      },
      {
        id: "resolver-dudas",
        tarea: "Resolver las dudas del equipo sobre cómo encarar un caso",
        resumen:
          "El equipo resuelve las dudas de siempre con el criterio de los socios, y ellos se concentran en los casos que de verdad los necesitan.",
      },
      {
        id: "buscar-antecedentes",
        tarea: "Buscar antecedentes de un cliente",
        resumen:
          "Cualquiera del equipo se pone al día con un cliente en una sola consulta, aunque quien lo atendía esté de vacaciones o ya no trabaje ahí.",
      },
      {
        id: "armar-propuestas",
        tarea: "Armar propuestas y presupuestos",
        resumen:
          "La propuesta sale antes, con el alcance claro y con lo que aprendieron en trabajos parecidos.",
      },
      {
        id: "ver-rentabilidad",
        tarea: "Seguir las horas y la rentabilidad de cada cliente",
        resumen:
          "Ves cómo viene cada cliente mientras el trabajo está en marcha, a tiempo para hablar del alcance o reordenar al equipo.",
      },
    ],
  },
  salud: {
    linea:
      "En salud, la IA ya se usa para ayudar a los médicos y para tareas administrativas. Lo que suele faltar es que todas las sedes y todas las áreas trabajen con el mismo criterio.",
    oportunidades: [
      {
        id: "gestionar-turnos",
        tarea: "Dar y reprogramar turnos",
        resumen:
          "Los pedidos simples se resuelven con reglas claras, y quien atiende tiene más tiempo para las personas que necesitan ayuda.",
      },
      {
        id: "responder-pacientes",
        tarea: "Responder consultas de pacientes y afiliados",
        resumen:
          "Una persona recibe la misma respuesta en cualquier sede y por cualquier canal, y el equipo deja de buscarla cada vez.",
      },
      {
        id: "revisar-autorizaciones",
        tarea: "Preparar y revisar pedidos de autorización",
        resumen:
          "Cada pedido llega completo a quien decide, con la norma que corresponde al lado.",
      },
      {
        id: "controlar-facturacion",
        tarea: "Controlar prestaciones antes de facturar",
        resumen:
          "Los errores se corrigen antes de presentar la factura, y el equipo dedica su tiempo a los casos con diferencias.",
      },
      {
        id: "consultar-convenios",
        tarea: "Consultar convenios, normas y procedimientos",
        resumen:
          "Todo el equipo consulta la misma versión, y quien entra nuevo encuentra cómo se trabaja desde el primer día.",
      },
      {
        id: "seguir-indicadores",
        tarea: "Seguir los indicadores de cada sede",
        resumen:
          "La dirección ve lo que cambió en cada sede con tiempo para actuar, y cada decisión queda con un responsable.",
      },
    ],
  },
  "industria-manufacturera": {
    linea:
      "En la industria, la IA suele entrar por ventas y administración. Lo que suele faltar es que trabaje con el criterio técnico de quienes conocen el producto y la planta.",
    oportunidades: [
      {
        id: "cotizar-a-medida",
        tarea: "Cotizar pedidos a medida",
        resumen:
          "Cada cotización parte de los trabajos parecidos que ya hiciste, y quien cotiza dedica su tiempo a lo que el pedido tiene de nuevo.",
      },
      {
        id: "consultar-criterio-tecnico",
        tarea: "Definir qué producto va para cada uso",
        resumen:
          "Ventas y planta resuelven las consultas de siempre con el criterio de tus técnicos, y ellos dedican su tiempo a los casos nuevos.",
      },
      {
        id: "responder-homologaciones",
        tarea: "Responder cuestionarios de homologación de clientes",
        resumen:
          "Cada cuestionario empieza casi completo, con respuestas vigentes, y calidad revisa solo lo que cambió.",
      },
      {
        id: "preparar-auditorias",
        tarea: "Preparar auditorías y certificaciones",
        resumen:
          "Los registros se controlan durante el año, y la auditoría encuentra al equipo con la carpeta armada.",
      },
      {
        id: "investigar-reclamos",
        tarea: "Reconstruir un lote ante un reclamo",
        resumen:
          "Calidad recibe la historia del lote ya reunida y se concentra en encontrar la causa y responderle al cliente.",
      },
      {
        id: "controlar-pedidos",
        tarea: "Controlar y seguir los pedidos",
        resumen:
          "Las diferencias se aclaran antes de fabricar, y ventas sabe cómo viene cada pedido sin llamar a planta.",
      },
    ],
  },
  seguros: {
    linea:
      "En seguros, la IA suele entrar por la atención al cliente. Donde más pesa el criterio, en siniestros y suscripción, todavía depende de unas pocas personas con años de oficio.",
    oportunidades: [
      {
        id: "preparar-siniestros",
        tarea: "Preparar el legajo de cada siniestro",
        resumen:
          "El analista abre un siniestro con el legajo completo y dedica su tiempo a resolverlo.",
      },
      {
        id: "aplicar-criterio-siniestros",
        tarea: "Aplicar el criterio de siniestros en cada caso",
        resumen:
          "Todo el equipo analiza con el criterio de tus mejores liquidadores, y ellos se dedican a los casos difíciles.",
      },
      {
        id: "cotizar-riesgos-especiales",
        tarea: "Cotizar riesgos fuera de tarifa",
        resumen:
          "El suscriptor recibe el riesgo analizado y la propuesta armada, y dedica su tiempo a decidir.",
      },
      {
        id: "atender-productores",
        tarea: "Responder consultas de productores y asegurados",
        resumen:
          "Cada consulta tiene una respuesta preparada con el estado real, y el productor puede atender mejor a su cliente.",
      },
      {
        id: "seguir-renovaciones",
        tarea: "Seguir renovaciones y pagos pendientes",
        resumen:
          "Cada vencimiento aparece con tiempo para actuar, y el productor llega a su cliente con una propuesta.",
      },
      {
        id: "comparar-coberturas",
        tarea: "Comparar coberturas entre compañías",
        resumen:
          "El productor recibe la comparación armada y usa su tiempo para asesorar al cliente.",
      },
    ],
  },
  "credito-fintech": {
    linea:
      "En crédito, los modelos ya ayudan a puntuar a un cliente. Lo que suele quedar sin escribir es el criterio para los casos dudosos, para cobrar y para acordar un plan de pago.",
    oportunidades: [
      {
        id: "preparar-solicitudes",
        tarea: "Preparar cada solicitud de crédito",
        resumen:
          "El analista abre una solicitud completa y ordenada, y dedica su tiempo a evaluarla.",
      },
      {
        id: "aplicar-criterio-credito",
        tarea: "Aplicar el criterio de crédito en los casos dudosos",
        resumen:
          "Todo el equipo analiza con el criterio de tus mejores analistas, y ellos se dedican a los casos difíciles.",
      },
      {
        id: "priorizar-cobranzas",
        tarea: "Decidir a quién contactar primero en la cobranza",
        resumen:
          "Cada gestor empieza el día con los casos que conviene atender y con la historia de cada cliente.",
      },
      {
        id: "proponer-planes-pago",
        tarea: "Armar propuestas de planes de pago",
        resumen:
          "El cliente recibe una propuesta que sigue tus reglas, y el gestor negocia con las opciones a la vista.",
      },
      {
        id: "atender-clientes-credito",
        tarea: "Responder consultas y reclamos de clientes",
        resumen:
          "Cada cliente recibe una respuesta clara, con los datos de su crédito y las condiciones vigentes.",
      },
      {
        id: "preparar-informe-cartera",
        tarea: "Preparar el informe de cartera",
        resumen:
          "El comité recibe la cartera explicada y usa la reunión para decidir.",
      },
    ],
  },
  logistica: {
    linea:
      "En logística, los sistemas ya muestran dónde está cada carga. Lo que suele quedar sin escribir es el criterio para cotizar, para resolver un imprevisto y para saber qué avisarle a cada cliente.",
    oportunidades: [
      {
        id: "cotizar-fletes",
        tarea: "Preparar cotizaciones de fletes y servicios",
        resumen:
          "El cliente recibe una cotización completa mientras todavía está decidiendo, y el equipo comercial cuida el margen.",
      },
      {
        id: "controlar-documentos-carga",
        tarea: "Controlar los documentos de cada carga",
        resumen:
          "Las diferencias aparecen antes de que la carga salga, cuando todavía son fáciles de corregir.",
      },
      {
        id: "informar-envios",
        tarea: "Informar a los clientes cómo viene su envío",
        resumen:
          "El cliente se entera de una demora por ti, con una nueva fecha y a tiempo para reorganizarse.",
      },
      {
        id: "resolver-imprevistos",
        tarea: "Resolver imprevistos con el criterio del equipo",
        resumen:
          "Quien está de turno resuelve con la experiencia de todo el equipo a la vista.",
      },
      {
        id: "armar-reclamos-carga",
        tarea: "Armar los reclamos por faltantes y daños",
        resumen:
          "Cada reclamo sale con sus pruebas y dentro del plazo, y el equipo sabe en qué estado está.",
      },
      {
        id: "revisar-rentabilidad",
        tarea: "Revisar qué viajes y clientes dejan ganancia",
        resumen:
          "La dirección ve qué rutas y clientes conviene cuidar, y cuáles piden otra conversación sobre el precio.",
      },
    ],
  },
  construccion: {
    linea:
      "En una constructora, los planos y el presupuesto dicen qué hay que hacer. Lo que suele quedar sin escribir es el criterio para cotizar una obra, elegir un proveedor y resolver lo que el plano no previó.",
    oportunidades: [
      {
        id: "armar-presupuestos-obra",
        tarea: "Armar presupuestos y ofertas de obra",
        resumen:
          "Cada oferta parte de lo que costaron tus obras anteriores, y quien presupuesta dedica su tiempo al precio y a los riesgos.",
      },
      {
        id: "comparar-cotizaciones-obra",
        tarea: "Comparar cotizaciones de proveedores y subcontratistas",
        resumen:
          "Compras ve qué incluye cada oferta y qué falta, y elige con todo a la vista.",
      },
      {
        id: "preparar-certificados-obra",
        tarea: "Preparar certificados de obra y adicionales",
        resumen:
          "Cada certificado se presenta con su respaldo, y los adicionales quedan a la vista para conversarlos.",
      },
      {
        id: "informar-avance-obra",
        tarea: "Informar el avance de cada obra",
        resumen:
          "Clientes, socios y gerencia reciben el estado de la obra sin perseguir a quien la conduce.",
      },
      {
        id: "resolver-dudas-obra",
        tarea: "Resolver dudas de obra con la experiencia del equipo",
        resumen:
          "Cada obra aprovecha lo que ya se aprendió en las anteriores, y las consultas llegan mejor preparadas a quien decide.",
      },
      {
        id: "seguir-costos-obra",
        tarea: "Seguir los costos de cada obra",
        resumen:
          "Los desvíos se ven con la obra en marcha, cuando todavía hay decisiones para tomar.",
      },
    ],
  },
  "distribucion-mayorista": {
    linea:
      "En una distribuidora, el sistema registra pedidos, stock y cuentas corrientes. Lo que suele quedar sin escribir es el criterio para saber a qué cliente llamar, a quién darle crédito y cómo armar el reparto.",
    oportunidades: [
      {
        id: "cargar-pedidos-clientes",
        tarea: "Cargar los pedidos que llegan por mensaje o teléfono",
        resumen:
          "El cliente pide como siempre, y tu equipo revisa un pedido ya armado en lugar de escribirlo de nuevo.",
      },
      {
        id: "seguir-compras-clientes",
        tarea: "Detectar los clientes que dejan de comprar",
        resumen:
          "Cada vendedor sabe a quién visitar primero, con el motivo a la vista y a tiempo para hacer algo.",
      },
      {
        id: "informar-ventas-marcas",
        tarea: "Preparar los informes de ventas para las marcas",
        resumen:
          "Cada marca recibe sus números a tiempo, y tu equipo llega a la negociación sabiendo qué mostrar.",
      },
      {
        id: "armar-repartos",
        tarea: "Armar los repartos de cada día",
        resumen:
          "El reparto sale con las mismas reglas aunque falte quien siempre lo armó.",
      },
      {
        id: "priorizar-cobranzas",
        tarea: "Ordenar la cobranza de las cuentas corrientes",
        resumen:
          "Cobranzas sabe a quién llamar hoy y cómo hablarle, y ventas conoce la situación antes de tomar otro pedido.",
      },
      {
        id: "revisar-stock-parado",
        tarea: "Detectar los productos que dejan de moverse",
        resumen:
          "El producto lento se ve a tiempo para moverlo, devolverlo o dejar de comprarlo.",
      },
    ],
  },
  "agroindustria-granos": {
    linea:
      "En una empresa de granos, el sistema registra camiones, kilos y liquidaciones. Lo que suele quedar sin escribir es el criterio para decidir qué comprar, qué lote va a cada destino y qué diferencia se acepta.",
    oportunidades: [
      {
        id: "proponer-compra-grano",
        tarea: "Preparar la propuesta de compra de grano",
        resumen:
          "Quien compra decide con la posición, la calidad y los compromisos a la vista, y su criterio queda escrito para el resto.",
      },
      {
        id: "conciliar-camiones",
        tarea: "Conciliar los documentos de cada camión",
        resumen:
          "Las diferencias aparecen el mismo día, con el detalle a mano para hablarlas con el productor.",
      },
      {
        id: "preparar-informe-mesa",
        tarea: "Armar el informe diario de la mesa comercial",
        resumen:
          "La mañana empieza leyendo el informe, y quien lo armaba dedica ese rato a pensar.",
      },
      {
        id: "cargar-pedidos-credito",
        tarea: "Cargar pedidos y revisar el crédito de cada cliente",
        resumen:
          "El pedido entra una sola vez, y quien autoriza recibe solo los casos que necesitan una decisión.",
      },
      {
        id: "unificar-calidad-lotes",
        tarea: "Reunir la calidad de cada lote en un solo lugar",
        resumen:
          "Calidad responde un reclamo con la historia del lote a la vista, y las plantas hablan el mismo idioma.",
      },
      {
        id: "conciliar-cobranzas-exterior",
        tarea: "Conciliar las cobranzas de exportación",
        resumen:
          "Tesorería sabe qué se cobró y qué falta, sin perseguir el dato entre el mail y el papel.",
      },
    ],
  },
  generico: {
    linea:
      "En muchas empresas ya hay personas que usan IA por su cuenta. Lo que suele faltar es que todas trabajen con el mismo criterio, el de la empresa.",
    oportunidades: [
      {
        id: "responder-consultas",
        tarea: "Responder consultas de clientes",
        resumen:
          "Cada consulta tiene un responsable y una respuesta preparada, y el equipo atiende más con las personas que ya tiene.",
      },
      {
        id: "armar-propuestas",
        tarea: "Armar propuestas y presupuestos",
        resumen:
          "Cada presupuesto sale con las reglas de la empresa aplicadas, y quien vende dedica su tiempo al cliente.",
      },
      {
        id: "preparar-informes",
        tarea: "Preparar informes y documentos",
        resumen:
          "Cada informe arranca de un borrador con los datos reunidos, y quien lo firma se concentra en las conclusiones.",
      },
      {
        id: "controlar-documentos",
        tarea: "Controlar facturas, pedidos y documentos",
        resumen:
          "Las diferencias aparecen antes de pagar, cobrar o despachar, y las personas revisan solo los casos con dudas.",
      },
      {
        id: "resolver-dudas",
        tarea: "Resolver dudas internas del equipo",
        resumen:
          "Cualquiera encuentra cómo se hace algo sin interrumpir a nadie, y quienes más saben recuperan tiempo.",
      },
      {
        id: "seguir-numeros",
        tarea: "Seguir los números del negocio",
        resumen:
          "Ves lo importante con tiempo para decidir, y en la reunión se habla de qué hacer.",
      },
    ],
  },
}
