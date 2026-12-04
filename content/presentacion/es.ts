import type { PresentacionCuenta } from "../cuentas/types"

/**
 * /central-ia/presentacion. La presentación de Central IA que se deja en el seguimiento del outreach ("te dejo esto
 * que armamos"). Cuenta la historia del cerebro con el mismo motor que las presentaciones por cuenta, para cualquier
 * empresa: el contenido sale del deck "INNOV.AS · Central IA · Resumen". Cierra ofreciendo una conversación, para
 * la que se arma una presentación adaptada a la empresa. No se indexa.
 * Los datos de la consola son inventados y van rotulados como ejemplo.
 */
export const historia: PresentacionCuenta = {
  slug: "presentacion",
  idioma: "es",
  meta: {
    titulo: "Central IA · Presentación",
    descripcion: "La IA ya entró a la empresa. Central IA es donde se gobierna: un solo cerebro para todas sus áreas.",
  },
  sistema: "Central IA",
  cuenta: "INNOV.AS",

  portada: {
    eyebrow: "INNOV.AS · Central IA",
    titulo: "La IA ya entró\na la empresa.\n*Falta ordenarla.*",
    bajada: "Central IA reúne el conocimiento, los agentes y las herramientas de la empresa bajo un mismo modelo de permisos, y un equipo la implementa ola por ola.",
    pista: "Baja para ver cómo",
  },

  hoy: {
    titulo: "La IA ya acelera a cada persona.\nLa empresa, todavía no.",
    giro: "Y si la empresa aprendiera *como una sola*?",
    dolores: [
      "Lo que aprende cada persona con su IA queda en su cuenta y se va con ella.",
      "Cada uno le enseña a su IA lo que cree: un procedimiento o una lista de precios conviven en varias versiones.",
      "Datos de clientes, precios y remuneraciones pasan por cuentas personales, fuera de los permisos de la empresa.",
      "El método de trabajo vive en mails, planillas y en la cabeza de pocas personas.",
      "Cada conversación con un asistente arranca de cero.",
    ],
  },

  idea: {
    eyebrow: "La idea",
    titulo: "La empresa en el centro.\nCada área alrededor.",
    bajada: "Cada área sigue con sus sistemas. Central IA trabaja sobre ellos y sobre lo que sabe su gente, con un brain, agentes y herramientas bajo los mismos permisos.",
    rotuloLobulo: "Área",
    lobulos: [
      {
        nombre: "Comercial",
        color: "#5CC4B0",
        texto: "La cartera completa en un lugar, con el criterio comercial escrito y el próximo paso de cada cliente.",
        nodos: [
          { nombre: "Clientes", fase: 1 },
          { nombre: "CRM", fase: 1 },
          { nombre: "Cotizaciones", fase: 2 },
          { nombre: "Postventa", fase: 2 },
        ],
      },
      {
        nombre: "Operaciones",
        color: "#D4F36B",
        texto: "Pedidos, stock y proveedores a la vista de quien los necesita, con la forma de decidir de cada equipo.",
        nodos: [
          { nombre: "Compras", fase: 2 },
          { nombre: "Proveedores", fase: 2 },
          { nombre: "Logística", fase: 3 },
          { nombre: "Calidad", fase: 3 },
        ],
      },
      {
        nombre: "Finanzas",
        color: "#F2A65A",
        texto: "Cobranzas y márgenes al día, con la fuente de cada número.",
        nodos: [
          { nombre: "Cobranzas", fase: 2 },
          { nombre: "Facturación", fase: 3 },
          { nombre: "Tesorería", fase: 3 },
        ],
      },
      {
        nombre: "Personas",
        color: "#8FB8FF",
        texto: "Lo que sabe cada equipo queda escrito y le sirve al que llega.",
        nodos: [
          { nombre: "Políticas", fase: 1 },
          { nombre: "Inducción", fase: 1 },
          { nombre: "Capacitación", fase: 3 },
        ],
      },
    ],
    cierreTitulo: "Cuatro áreas.\n*Un solo cerebro.*",
    cierreBajada: "Lo que aprende un área empieza a servirles a las demás.",
  },

  comoFunciona: {
    eyebrow: "Tres piezas, un lugar",
    titulo: "Brain, agentes y herramientas,\n*con los mismos permisos.*",
    pasos: [
      { rotulo: "Herramientas", titulo: "Lo que ya existe", texto: "El sistema de gestión, el CRM, el correo y las planillas, conectados con el mismo nivel de permisos. Todo sigue en su lugar." },
      { rotulo: "Brain", titulo: "La memoria de la empresa", texto: "Productos, clientes, procedimientos, criterios y decisiones. Cada área decide quién le enseña y qué queda escrito." },
      { rotulo: "Central IA", titulo: "El cerebro", texto: "Responde con todas las fuentes a la vez, muestra de dónde sale cada dato y prepara el trabajo para que una persona lo apruebe.", central: true },
      { rotulo: "Agentes", titulo: "El trabajo repetitivo", texto: "Trabajadores de IA preparados con cada área: consultas, presupuestos, documentos, informes. Cada agente ve, como máximo, lo que ve la persona que lo usa." },
    ],
    nota: "Dos puertas: desde la plataforma, o desde el Claude, ChatGPT, Gemini o Copilot que cada persona ya usa, con los mismos permisos. Se parte de las licencias que la empresa ya paga.",
  },

  beneficios: {
    eyebrow: "Lo que proponemos",
    titulo: "De personas aceleradas\na una empresa *que aprende.*",
    items: [
      { titulo: "Un brain que crece por sus responsables", texto: "Cada área decide quién le enseña y qué queda escrito. Hay una sola versión de cada criterio." },
      { titulo: "Agentes según roles", texto: "Cada persona usa los agentes que le corresponden, con los datos que puede ver." },
      { titulo: "Cada uno con su herramienta", texto: "Cada persona sigue trabajando desde su asistente de siempre, ahora conectado a la empresa." },
      { titulo: "Lo aprendido se queda", texto: "Si una persona deja la empresa, su acceso se corta y lo que cargó queda en el brain." },
    ],
  },

  consola: {
    eyebrow: "Central IA en acción",
    titulo: "Preguntar es\nasí de simple.",
    rotulo: "Ejemplo ilustrativo · datos inventados",
    nota: "Prueba los cuatro ejemplos. Lo que sale hacia un cliente lo confirma una persona.",
    demos: [
      {
        pestana: "Números del mes",
        pregunta: "Cómo viene la empresa este mes?",
        respuesta: [
          { texto: "La empresa está muy cerca del objetivo del mes. Comercial y Finanzas están arriba; Operaciones es el área que más lejos quedó." },
          { barras: [{ etiqueta: "Comercial", valor: 104, lobulo: 0 }, { etiqueta: "Operaciones", valor: 92, lobulo: 1 }, { etiqueta: "Finanzas", valor: 101, lobulo: 2 }] },
          { fuente: "Avance sobre el objetivo del mes · Fuente: tablero de la empresa, cierre de ayer" },
        ],
      },
      {
        pestana: "Un criterio",
        pregunta: "Un cliente pide 15% de descuento por volumen. Se lo damos?",
        respuesta: [
          { texto: "Según la política comercial vigente, para su categoría corresponde hasta 10% sin aprobación. El 15% necesita el OK de la gerencia comercial." },
          { filas: [["Política", "Hasta 10% por volumen, clientes categoría A"], ["Antecedentes", "2 pedidos similares aprobados al 12% este año"], ["Margen con 15%", "Por debajo del mínimo de la línea"]] },
          { texto: "Te preparo la consulta para la gerencia, con los antecedentes?" },
          { acciones: { si: "Preparar la consulta", no: "Ahora no", hecho: "Consulta lista para la gerencia comercial, con los antecedentes.", descartado: "Sin cambios." } },
          { fuente: "Fuente: política comercial aprobada, historial del cliente y lista de precios" },
        ],
      },
      {
        pestana: "Cobranzas",
        pregunta: "Qué facturas vencen en los próximos 30 días?",
        respuesta: [
          { texto: "Vencen 12 facturas. Ya preparé el borrador del recordatorio para cada cliente." },
          { filas: [["Esta semana", "3 facturas"], ["En 15 días", "4 facturas"], ["En 30 días", "5 facturas"]] },
          { texto: "Los borradores esperan la revisión de una persona." },
          { acciones: { si: "Revisar borradores", no: "Después", hecho: "Borradores abiertos para revisar. Todavía no se envió nada.", descartado: "Quedan para después." } },
          { fuente: "Fuente: sistema de facturación" },
        ],
      },
      {
        pestana: "Para la dirección",
        pregunta: "Arma el resumen de la semana para la dirección.",
        respuesta: [
          { texto: "Listo. Ventas, cobranzas, los tres clientes que más crecieron y los dos temas que necesitan una decisión." },
          { archivo: "Resumen semanal · Dirección" },
          { fuente: "Fuente: CRM, facturación y minutas de la semana" },
        ],
      },
    ],
  },

  procesos: {
    eyebrow: "Decisiones",
    titulo: "Lo que hoy sabe una persona,\nlo sabe *toda la empresa.*",
    bajada: "Muchas decisiones de todos los días se toman con el criterio de quien tiene más experiencia. Central IA lo escucha, la dirección lo aprueba y queda escrito como el método de la empresa. Lo que entra en la regla se resuelve solo. Lo que queda afuera le llega a quien decide, con los antecedentes.",
    rotuloHoy: "Hoy",
    rotuloCon: "Con Central IA",
    items: [
      { titulo: "Hasta dónde se baja un precio", hoy: "Lo sabe el gerente comercial y se le consulta caso por caso.", con: "La política de descuentos queda escrita. Lo que entra en ella se aprueba solo, y el resto le llega a quien decide con los casos anteriores." },
      { titulo: "Qué hacer con un cliente que no paga", hoy: "Cuándo insistir, cuándo dar más plazo y cuándo cortar el crédito lo decide quien conoce a cada cliente.", con: "El criterio por tipo de cliente queda acordado. Central IA prepara el recordatorio o el plan de pago que corresponde." },
      { titulo: "A qué proveedor se le compra", hoy: "Lo decide quien conoce los precios, los plazos y los problemas de cada uno.", con: "Los criterios de compra quedan escritos. Central IA compara las ofertas con ellos y propone, con el porqué." },
      { titulo: "Un cliente que cambia de manos", hoy: "Cuando alguien se va, lo que sabía de cada cliente se reconstruye preguntando.", con: "Cada cliente tiene su historial de decisiones y acuerdos, y quien lo toma sigue desde donde quedó." },
    ],
  },

  etapas: {
    eyebrow: "Cómo trabajamos",
    titulo: "Cada etapa termina\ncon algo concreto.",
    rotuloResultado: "Resultado:",
    fases: [
      { rotulo: "Diagnóstico", titulo: "Primero, el mapa", texto: "Relevamos con la empresa su método de trabajo: qué usa cada área, dónde está su conocimiento y por dónde conviene empezar.", resultado: "el plan a 24 meses, ordenado en olas." },
      { rotulo: "Ola de inicio", titulo: "El brain de la empresa", texto: "Instalamos Central IA y armamos el brain con sus permisos y sus responsables, con un primer circuito en marcha.", resultado: "las primeras áreas respondiendo en Central IA en pocas semanas." },
      { rotulo: "Olas de 3 meses", titulo: "Un proceso por ola", texto: "Cada ola toma un proceso concreto del negocio, con agentes para lo repetitivo, y lo deja funcionando con su métrica.", resultado: "menos carga manual, medida contra la línea de base." },
      { rotulo: "Toda la empresa", titulo: "El cerebro completo", texto: "Se suman las áreas que faltan y sus herramientas, con los mismos permisos. Al cierre de cada ola se decide seguir, cambiar el foco o parar.", resultado: "la empresa entera en un mismo cerebro." },
    ],
    nota: "Un equipo senior con 25 años transformando más de 150 organizaciones en 14 países, de la primera conversación a la operación diaria.",
  },

  control: {
    eyebrow: "Gobierno en el producto",
    titulo: "Central IA propone.\n*Las personas deciden.*",
    items: [
      { titulo: "Una persona confirma", texto: "Lo que le llega a alguien de afuera, como un cliente, lo aprueba una persona. Siempre." },
      { titulo: "Cada uno ve lo suyo", texto: "Permisos por carpeta, por persona y por rol, iguales en la plataforma, en el asistente y en el chat con un agente." },
      { titulo: "Cada acción, con su nivel", texto: "Leer corre solo. Escribir en un sistema de la empresa sigue la política que elige la empresa, y por defecto pide aprobación." },
      { titulo: "Cada respuesta, con su fuente", texto: "Central IA muestra de dónde salió cada número. Si le falta el dato, lo dice." },
      { titulo: "Todo queda registrado", texto: "Quién preguntó, qué vio y qué se confirmó, con su costo, en un registro inalterable." },
      { titulo: "Las credenciales, aparte", texto: "Las claves de cada sistema quedan fuera del alcance del modelo." },
    ],
  },

  cierre: {
    frase: "Cada empresa tiene su forma de trabajar.\nSu cerebro también es *único.*",
    bajada: "Coordinemos una conversación. Para la reunión armamos una presentación como esta, adaptada a tu empresa: sus áreas, sus sistemas y por dónde conviene empezar.",
    cta: { texto: "Coordinar una conversación", href: "/contacto" },
  },
}
