import type { PresentacionCuenta } from "../cuentas/types"

/**
 * /central-ia/presentacion. La presentación de Central IA que se deja en el seguimiento del outreach. Desde
 * diciembre 2026 cuenta el posicionamiento del criterio (como la home): los criterios con los que decide la gente,
 * escritos con quien decide y puestos a trabajar en agentes. Usa el mismo motor que las presentaciones por cuenta, para cualquier
 * empresa: el contenido sale del deck "INNOV.AS · Central IA · Resumen". Cierra ofreciendo una conversación, para
 * la que se arma una presentación adaptada a la empresa. No se indexa.
 * Los datos de la consola de skills y de la tabla de lo repetitivo son inventados y van rotulados como ejemplo.
 */
export const historia: PresentacionCuenta = {
  slug: "presentacion",
  idioma: "es",
  meta: {
    titulo: "Central IA · Presentación",
    descripcion: "Central IA pone a trabajar el criterio de tu empresa: los criterios con los que decide tu gente, conectados con sus sistemas y aplicados por agentes.",
  },
  sistema: "Central IA",
  cuenta: "INNOV.AS",

  portada: {
    eyebrow: "INNOV.AS · Central IA",
    titulo: "La IA que trabaja\ncon el criterio\n*de tu empresa.*",
    bajada: "Ordenamos con tu gente los criterios con los que decide, los conectamos con los sistemas que ya usan y los ponemos a trabajar en agentes. Los agentes dejan el trabajo listo y una persona lo aprueba.",
    pista: "Baja para ver cómo",
  },

  hoy: {
    titulo: "La IA ya acelera a cada persona.\n*Cada una, por su lado.*",
    giro: "Y si toda la empresa decidiera *con el mismo criterio*?",
    dolores: [
      "Uno le pregunta a su ChatGPT, otro a su Claude, y cada uno sale con una respuesta distinta.",
      "El criterio para cotizar, cobrar o elegir un proveedor vive en la cabeza de dos o tres personas.",
      "Cuando una de esas personas se va, su criterio se va con ella.",
      "Datos de clientes, precios y remuneraciones pasan por cuentas personales, fuera de los permisos de la empresa.",
      "Cada conversación con un asistente arranca de cero, sin los criterios de la empresa.",
    ],
  },

  idea: {
    eyebrow: "La idea",
    titulo: "Los criterios de la empresa en el centro.\nCada área alrededor.",
    bajada: "Cada área sigue con sus sistemas. Central IA trabaja sobre ellos con los criterios que escribe su gente, y los agentes los aplican con los mismos permisos.",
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
        texto: "Los criterios de cada equipo quedan escritos y le sirven al que llega.",
        nodos: [
          { nombre: "Políticas", fase: 1 },
          { nombre: "Inducción", fase: 1 },
          { nombre: "Capacitación", fase: 3 },
        ],
      },
    ],
    cierreTitulo: "Cuatro áreas.\n*Un mismo criterio.*",
    cierreBajada: "Cada área escribe sus criterios, y quedan a mano de toda la empresa.",
  },

  comoFunciona: {
    eyebrow: "Tres piezas, un lugar",
    titulo: "Criterios, agentes y sistemas,\n*con los mismos permisos.*",
    pasos: [
      { rotulo: "Herramientas", titulo: "Lo que ya existe", texto: "El sistema de gestión, el CRM, el correo y las planillas, conectados con el mismo nivel de permisos. Todo sigue en su lugar." },
      { rotulo: "Brain", titulo: "Los criterios de la empresa", texto: "Cómo se cotiza, cómo se cobra, a quién se le compra, y las decisiones ya tomadas. Cada área decide quién los escribe y quién los aprueba." },
      { rotulo: "Central IA", titulo: "La plataforma", texto: "Corre los agentes con los criterios y todas las fuentes a la vez, muestra de dónde sale cada dato y deja el trabajo listo para que una persona lo apruebe.", central: true },
      { rotulo: "Agentes", titulo: "El trabajo que se repite", texto: "Armados con cada área: consultas, presupuestos, documentos, informes. Arrancan solos, aplican los criterios de la empresa y dejan el resultado para aprobar. Cada agente ve, como máximo, lo que ve la persona que lo aprueba." },
    ],
    nota: "Dos puertas: desde la plataforma, o desde el Claude, ChatGPT, Gemini o Copilot que cada persona ya usa, con los mismos permisos. Se parte de las licencias que la empresa ya paga.",
  },

  repetitivo: {
    eyebrow: "Lo repetitivo, medido",
    titulo: "Cada semana, el mismo trabajo.\n*Medido en horas.*",
    bajada: "Cada área tiene tareas que se repiten todas las semanas. Cuando el criterio queda escrito, ese trabajo lo hace un agente y una persona lo revisa.",
    rotulo: "Ejemplo ilustrativo · datos inventados",
    columnas: ["Tarea", "Por mes", "Horas por mes", "La toma"],
    tipos: { regla: "Una regla", skill: "Un agente", persona: "Una persona" },
    filas: [
      { tarea: "Carga de facturas de proveedores", volumen: "600 por mes", horas: "50 horas", tipo: "skill" },
      { tarea: "Recordatorios de cobranza", volumen: "300 por mes", horas: "40 horas", tipo: "skill" },
      { tarea: "Pedidos de descuento", volumen: "120 por mes", horas: "30 horas", tipo: "skill" },
      { tarea: "Reporte semanal para la dirección", volumen: "4 por mes", horas: "24 horas", tipo: "skill" },
      { tarea: "Alta de clientes nuevos en el sistema", volumen: "80 por mes", horas: "16 horas", tipo: "regla" },
      { tarea: "Excepciones con clientes clave", volumen: "20 por mes", horas: "30 horas", tipo: "persona" },
    ],
    total: "160 horas por mes que el equipo deja de hacer a mano.",
  },

  beneficios: {
    eyebrow: "Lo que proponemos",
    titulo: "Del criterio de pocos\nal de *toda la empresa.*",
    items: [
      { titulo: "Una sola versión de cada criterio", texto: "Cada área decide quién escribe sus criterios y quién los aprueba. Todos trabajan con la misma versión." },
      { titulo: "Agentes según roles", texto: "Cada persona aprueba lo que preparan los agentes de su área, con los datos que puede ver." },
      { titulo: "Más capacidad, sin sumar gente", texto: "El trabajo que se repite corre solo y el equipo recupera horas para lo que pide criterio. La operación crece sin sumar gente al mismo ritmo." },
      { titulo: "El criterio se queda", texto: "Si una persona deja la empresa, su acceso se corta y sus criterios quedan escritos en el brain." },
    ],
  },

  consola: {
    eyebrow: "Agentes en marcha",
    titulo: "El trabajo que se repite,\n*lo hace un agente.*",
    rotulo: "Ejemplo ilustrativo · datos inventados",
    nota: "Lo que sale hacia afuera lo aprueba una persona. Y si alguien necesita algo puntual, le pregunta a Central IA desde la plataforma o desde su asistente.",
    rotulos: { enMarcha: "En marcha", listo: "Listo para revisar", antes: "Antes", ahora: "Ahora" },
    skills: [
      {
        pestana: "Cobranzas",
        nombre: "Recordatorios de cobranza",
        disparador: "Corre los lunes a las 7:00",
        pasos: [
          "Leyó las facturas que vencen en los próximos 30 días",
          "Cruzó el historial de pago de cada cliente",
          "Aplicó el criterio de cobranza por tipo de cliente",
          "Redactó un recordatorio para cada cliente",
        ],
        resultado: [
          { texto: "Vencen 12 facturas. Cada cliente tiene su recordatorio, con el tono que marca su historial." },
          { filas: [["Esta semana", "3 facturas"], ["En 15 días", "4 facturas"], ["En 30 días", "5 facturas"]] },
          { acciones: { si: "Revisar borradores", no: "Después", hecho: "Borradores abiertos para revisar. Todavía no se envió nada.", descartado: "Quedan para después." } },
          { fuente: "Fuente: sistema de facturación y criterio de cobranza aprobado" },
        ],
        antes: "10 horas por semana",
        ahora: "30 minutos de revisión",
      },
      {
        pestana: "Descuentos",
        nombre: "Pedidos de descuento",
        disparador: "Cuando entra un pedido con descuento",
        pasos: [
          "Leyó el pedido: 15% por volumen, cliente categoría A",
          "Buscó la política comercial vigente",
          "Revisó los antecedentes del cliente",
          "Calculó el margen con el descuento pedido",
        ],
        resultado: [
          { texto: "El 15% queda fuera de la política: hasta 10% se aprueba solo. La consulta para la gerencia comercial está lista, con los antecedentes." },
          { filas: [["Política", "Hasta 10% por volumen, clientes categoría A"], ["Antecedentes", "2 pedidos similares aprobados al 12% este año"], ["Margen con 15%", "Por debajo del mínimo de la línea"]] },
          { acciones: { si: "Enviar a la gerencia", no: "Ahora no", hecho: "Consulta enviada a la gerencia comercial, con los antecedentes. Al cliente todavía no se le respondió.", descartado: "Sin cambios." } },
          { fuente: "Fuente: política comercial aprobada, historial del cliente y lista de precios" },
        ],
        antes: "15 minutos por pedido",
        ahora: "1 minuto de revisión",
      },
      {
        pestana: "Proveedores",
        nombre: "Carga de facturas de proveedores",
        disparador: "Cuando llega una factura al correo de compras",
        pasos: [
          "Leyó la factura adjunta",
          "La cruzó con la orden de compra y el remito",
          "Encontró una diferencia de precio en un ítem",
          "Preparó la carga en el sistema de gestión",
        ],
        resultado: [
          { texto: "La factura coincide con la orden de compra, salvo un ítem cobrado 4% por encima del precio acordado." },
          { filas: [["Orden de compra", "OC 2.418, coincide"], ["Remito", "Recibido completo"], ["Diferencia", "1 ítem, 4% sobre lo acordado"]] },
          { acciones: { si: "Cargar y avisar a compras", no: "Dejar en espera", hecho: "Factura cargada en el sistema. La diferencia quedó marcada para compras.", descartado: "Queda en espera, sin cargar." } },
          { fuente: "Fuente: correo de compras, órdenes de compra y sistema de gestión" },
        ],
        antes: "5 minutos por factura",
        ahora: "30 segundos de revisión",
      },
      {
        pestana: "Para la dirección",
        nombre: "Reporte semanal para la dirección",
        disparador: "Corre los viernes a las 18:00",
        pasos: [
          "Leyó ventas, cobranzas y avance de cada área",
          "Comparó la semana contra el objetivo del mes",
          "Marcó los temas que necesitan una decisión",
          "Armó el reporte",
        ],
        resultado: [
          { texto: "La empresa está muy cerca del objetivo del mes. Comercial y Finanzas están arriba; Operaciones es el área que más lejos quedó. Hay dos temas que necesitan una decisión." },
          { barras: [{ etiqueta: "Comercial", valor: 104, lobulo: 0 }, { etiqueta: "Operaciones", valor: 92, lobulo: 1 }, { etiqueta: "Finanzas", valor: 101, lobulo: 2 }] },
          { archivo: "Reporte semanal · Dirección" },
          { acciones: { si: "Enviar a la dirección", no: "Revisar antes", hecho: "Reporte enviado a la dirección.", descartado: "Queda abierto para revisar." } },
          { fuente: "Avance sobre el objetivo del mes · Fuente: CRM, facturación y tablero de la empresa" },
        ],
        antes: "6 horas por semana",
        ahora: "20 minutos de revisión",
      },
    ],
  },

  procesos: {
    eyebrow: "Criterios",
    titulo: "El criterio de una persona,\nel de *toda la empresa.*",
    bajada: "Muchas decisiones de todos los días se toman con el criterio de quien tiene más experiencia. Lo escribimos con quien lo aplica, la dirección lo aprueba y queda como criterio de la empresa. Lo que entra en la regla se resuelve solo. Lo que queda afuera le llega a quien decide, con los antecedentes.",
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
      { rotulo: "Diagnóstico", titulo: "Primero, el mapa", texto: "Relevamos cómo decide la empresa: qué criterios usa cada área, dónde están sus datos y por dónde conviene empezar.", resultado: "el plan a 24 meses, ordenado en olas." },
      { rotulo: "Ola de inicio", titulo: "Los primeros criterios", texto: "Instalamos Central IA y armamos el brain con los primeros criterios, sus permisos y sus responsables, con un primer circuito en marcha.", resultado: "las primeras áreas trabajando en Central IA y un primer circuito funcionando solo en pocas semanas." },
      { rotulo: "Olas de 3 meses", titulo: "Un proceso por ola", texto: "Cada ola toma un proceso concreto del negocio, con agentes para lo repetitivo, y lo deja funcionando con su métrica.", resultado: "circuitos funcionando solos y horas liberadas, medidas contra la línea de base. En el ejemplo, 4 agentes y 144 horas por mes." },
      { rotulo: "Toda la empresa", titulo: "Toda la empresa", texto: "Se suman las áreas que faltan y sus sistemas, con los mismos permisos. En una empresa mediana se suma toda la empresa; en una grande, por etapas o por departamentos. Al cierre de cada ola se decide seguir, cambiar el foco o parar.", resultado: "toda la empresa decidiendo con los mismos criterios." },
    ],
    nota: "Un equipo senior con 25 años transformando más de 150 organizaciones en 14 países, de la primera conversación a la operación diaria.",
  },

  control: {
    eyebrow: "Gobierno en el producto",
    titulo: "Central IA propone.\n*Las personas deciden.*",
    items: [
      { titulo: "Una persona confirma", texto: "Lo que le llega a alguien de afuera, como un cliente, lo aprueba una persona. Siempre." },
      { titulo: "Cada uno ve lo suyo", texto: "Permisos por carpeta, por persona y por rol, iguales en la plataforma, en el asistente y en cada agente." },
      { titulo: "Cada acción, con su nivel", texto: "Leer corre solo. Escribir en un sistema de la empresa sigue la política que elige la empresa, y por defecto pide aprobación." },
      { titulo: "Cada resultado, con su fuente", texto: "Central IA muestra de dónde salió cada número. Si le falta el dato, lo dice." },
      { titulo: "Todo queda registrado", texto: "Qué hizo cada agente, con qué datos, quién lo aprobó y cuánto costó, en un registro inalterable." },
      { titulo: "Las credenciales, aparte", texto: "Las claves de cada sistema quedan fuera del alcance del modelo." },
    ],
  },

  cierre: {
    frase: "Cada empresa decide a su manera.\nSu IA tendría que *decidir igual.*",
    bajada: "Coordinemos una conversación. Para la reunión armamos una presentación como esta, adaptada a tu empresa: sus áreas, sus sistemas y por dónde conviene empezar.",
    cta: { texto: "Coordinar una conversación", href: "/contacto" },
  },
}
