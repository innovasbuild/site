import type { PresentacionCuenta } from "./types"

/**
 * Cuenta de ejemplo: una distribuidora ficticia. Sirve para probar el motor y como plantilla para una cuenta nueva.
 * Todo lo que hay acá es inventado.
 */
export const demo: PresentacionCuenta = {
  slug: "demo",
  idioma: "es",
  meta: {
    titulo: "Central IA · Presentación de ejemplo",
    descripcion: "Cómo se ve Central IA en una empresa: un solo cerebro para todas sus áreas.",
  },
  sistema: "Central IA",
  cuenta: "Distribuidora de ejemplo",

  portada: {
    eyebrow: "Central IA · Ejemplo",
    titulo: "Un solo cerebro\npara toda la empresa.",
    bajada: "Central IA reúne lo que cada área sabe y lo convierte en respuestas, con permisos y con una persona que decide.",
    pista: "Baja para ver cómo",
  },

  hoy: {
    titulo: "Hoy el conocimiento existe.\nY está repartido.",
    giro: "Y si todo estuviera *conectado*?",
    dolores: [
      "Los números de la empresa se piden por mail y llegan días después.",
      "Cada vendedor tiene su propia planilla de clientes.",
      "Lo que sabe el equipo de logística vive en la cabeza de dos personas.",
      "Cada uno usa su cuenta personal de IA, con datos de la empresa.",
      "El informe del mes llega cuando el mes ya pasó.",
    ],
  },

  idea: {
    eyebrow: "La idea",
    titulo: "Central IA en el centro.\nCada área alrededor.",
    bajada: "Cada equipo sigue con sus sistemas. Central IA lee lo que ya existe, lo ordena y lo une.",
    rotuloLobulo: "Área",
    lobulos: [
      {
        nombre: "Comercial",
        color: "#5CC4B0",
        texto: "La cartera completa en un lugar, con el próximo paso de cada cliente.",
        nodos: ["Ventas", "Postventa", "Cotizaciones", "CRM"],
      },
      {
        nombre: "Operaciones",
        color: "#D4F36B",
        texto: "Pedidos, stock y entregas a la vista de quien los necesita.",
        nodos: ["Depósito", "Logística", "Compras"],
      },
      {
        nombre: "Finanzas",
        color: "#F2A65A",
        texto: "Cobranzas y márgenes al día, con la fuente de cada número.",
        nodos: ["Cobranzas", "Tesorería", "Facturación"],
      },
      {
        nombre: "Personas",
        color: "#8FB8FF",
        texto: "Lo que sabe cada equipo queda escrito y sirve para el que llega.",
        nodos: ["Ingresos", "Capacitación", "Políticas"],
      },
    ],
    cierreTitulo: "Cuatro áreas.\n*Un solo cerebro.*",
    cierreBajada: "Lo que aprende un área empieza a servirles a las demás.",
  },

  beneficios: {
    eyebrow: "Lo que gana la empresa",
    titulo: "Una empresa que se ve *entera.*",
    cifras: [
      { valor: 4, texto: "áreas en un mismo cerebro" },
      { valor: 13, texto: "equipos conectados" },
      { valor: 1, texto: "lugar para preguntar" },
    ],
    items: [
      { titulo: "La empresa de un vistazo", texto: "Los números de cada área, listos cuando se necesitan." },
      { titulo: "Clientes que ya están en casa", texto: "Quien compra una línea es el primer candidato para la siguiente." },
      { titulo: "Horas que vuelven al equipo", texto: "Menos tiempo juntando datos y más tiempo usándolos." },
      { titulo: "Decisiones a tiempo", texto: "Se decide con lo que pasó ayer." },
    ],
    fuente: "Cifras de la empresa de ejemplo.",
  },

  consola: {
    eyebrow: "Central IA en acción",
    titulo: "Preguntar es\nasí de simple.",
    rotulo: "Ejemplo ilustrativo · datos inventados",
    nota: "Prueba los cuatro ejemplos. Cuando hay algo para enviar, lo confirma una persona.",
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
        pestana: "Venta cruzada",
        pregunta: "Qué clientes compran solo una línea de productos?",
        respuesta: [
          { texto: "Encontré 3 clientes que compran una sola línea y tienen el perfil de los que compran dos:" },
          { filas: [["Cliente Alfa", "Ferretería · 12 sucursales"], ["Cliente Beta", "Mayorista · zona norte"], ["Cliente Gamma", "Cadena regional"]] },
          { texto: "Le aviso al vendedor de cada cuenta?" },
          { acciones: { si: "Sí, avisar", no: "Ahora no", hecho: "Aviso enviado. Quedó registrado quién lo confirmó y cuándo.", descartado: "Sin cambios. No se envió nada." } },
          { fuente: "Fuente: CRM y facturación" },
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
        pestana: "Informe mensual",
        pregunta: "Arma el informe mensual de Comercial.",
        respuesta: [
          { texto: "Listo. Lo armé con los datos del último cierre: ventas, avance sobre el objetivo y los clientes que más crecieron." },
          { archivo: "Informe mensual · Comercial" },
          { fuente: "Fuente: CRM y tablero de la empresa" },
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
      { titulo: "Qué ofrecerle a cada cliente", hoy: "Qué cliente puede necesitar otra línea lo detecta quien conoce los dos negocios.", con: "Las señales quedan acordadas y Central IA le avisa al vendedor que corresponde, con el contexto del cliente." },
      { titulo: "Un cliente que cambia de manos", hoy: "Cuando alguien se va, lo que sabía de cada cliente se reconstruye preguntando.", con: "Cada cliente tiene su historial de decisiones y acuerdos, y quien lo toma sigue desde donde quedó." },
    ],
  },

  etapas: {
    eyebrow: "Etapas",
    titulo: "Cada etapa termina\ncon algo concreto.",
    rotuloResultado: "Resultado:",
    fases: [
      { rotulo: "Radar", titulo: "Primero, el mapa", texto: "Se releva qué usa cada área, dónde está su conocimiento y por dónde conviene empezar.", resultado: "el plan a dos años y la primera ola definida." },
      { rotulo: "Ola 0", titulo: "El cerebro arranca", texto: "El brain con sus permisos y sus responsables, y un primer circuito funcionando.", resultado: "las primeras áreas respondiendo en Central IA." },
      { rotulo: "Ola 1", titulo: "Empieza a proponer", texto: "Agentes para lo repetitivo: informes, alertas y borradores que una persona confirma.", resultado: "menos carga manual, medida contra la línea de base." },
      { rotulo: "Ola 2", titulo: "Toda la empresa", texto: "Se suman las áreas que faltan y las herramientas de cada una, con los mismos permisos.", resultado: "la empresa entera en un mismo cerebro." },
    ],
    nota: "Ilustrativo. El orden de las áreas se define en el Radar.",
  },

  control: {
    eyebrow: "Control",
    titulo: "Central IA propone.\n*Las personas deciden.*",
    items: [
      { titulo: "Una persona confirma", texto: "Central IA prepara y sugiere. Enviar un aviso o cambiar un dato lo aprueba una persona." },
      { titulo: "Cada uno ve lo suyo", texto: "Permisos por área y por función, iguales en la plataforma y en el asistente de cada uno." },
      { titulo: "Cada respuesta, con su fuente", texto: "Central IA muestra de dónde salió cada número. Si le falta el dato, lo dice." },
      { titulo: "Todo queda registrado", texto: "Quién preguntó, qué vio y qué se confirmó, en un registro inalterable." },
      { titulo: "Las credenciales, aparte", texto: "Las claves de cada sistema quedan fuera del alcance del modelo." },
      { titulo: "Todo es de la empresa", texto: "El conocimiento y los datos quedan a nombre de la empresa." },
    ],
  },

  cierre: {
    frase: "Hay equipo. Ahora también hay *cerebro.*",
    cta: { texto: "Coordinar una conversación", href: "/contacto" },
  },
}
