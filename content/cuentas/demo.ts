import type { PresentacionCuenta } from "./types"

/**
 * Cuenta de ejemplo: una distribuidora ficticia. Sirve para probar el motor y como plantilla para una cuenta nueva.
 * Todo lo que hay acá es inventado, también la tabla de lo repetitivo y las skills de la consola.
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
    bajada: "Central IA toma el trabajo que se repite, con el criterio de cada área, y deja al equipo en lo que pide una decisión. Con permisos y con una persona que aprueba.",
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
      { valor: 292, texto: "horas por mes que vuelven al equipo" },
    ],
    items: [
      { titulo: "La empresa de un vistazo", texto: "Los números de cada área, listos cuando se necesitan." },
      { titulo: "Clientes que ya están en casa", texto: "Quien compra una línea es el primer candidato para la siguiente." },
      { titulo: "Horas que vuelven al equipo", texto: "El trabajo que se repite se hace solo, y la empresa crece sin sumar gente al mismo ritmo." },
      { titulo: "Decisiones a tiempo", texto: "Se decide con lo que pasó ayer." },
    ],
    fuente: "Cifras de la empresa de ejemplo.",
  },

  repetitivo: {
    eyebrow: "Lo repetitivo, medido",
    titulo: "Lo que se repite,\n*medido en horas.*",
    bajada: "El criterio de cada área se escribe una vez, y el trabajo que se repite se hace solo, con una persona que aprueba lo que sale.",
    rotulo: "Ejemplo ilustrativo · datos inventados",
    columnas: ["Tarea", "Por mes", "Horas por mes", "La toma"],
    tipos: { regla: "Una regla", skill: "Una skill", persona: "Una persona" },
    filas: [
      { tarea: "Carga de pedidos", volumen: "900 por mes", horas: "150 horas", tipo: "skill" },
      { tarea: "Recordatorios de cobranza", volumen: "300 por mes", horas: "50 horas", tipo: "skill" },
      { tarea: "Descuentos dentro de la política", volumen: "250 por mes", horas: "40 horas", tipo: "regla" },
      { tarea: "Informe mensual por área", volumen: "4 por mes", horas: "32 horas", tipo: "skill" },
      { tarea: "Avisos de venta cruzada", volumen: "40 por mes", horas: "20 horas", tipo: "skill" },
      { tarea: "Planes de pago fuera de la política", volumen: "15 por mes", horas: "25 horas", tipo: "persona" },
    ],
    total: "292 horas por mes que el equipo deja de hacer a mano.",
  },

  consola: {
    eyebrow: "Skills en marcha",
    titulo: "El trabajo que se repite,\n*lo hace una skill.*",
    rotulo: "Ejemplo ilustrativo · datos inventados",
    nota: "Lo que sale hacia un cliente lo aprueba una persona. Y si alguien necesita algo puntual, le pregunta a Central IA desde la plataforma o desde su asistente.",
    rotulos: { enMarcha: "En marcha", listo: "Listo para revisar", antes: "Antes", ahora: "Ahora" },
    skills: [
      {
        pestana: "Pedidos",
        nombre: "Carga de pedidos",
        disparador: "Cuando entra un pedido por mail",
        pasos: [
          "Leyó el pedido de Cliente Alfa",
          "Reconoció productos y cantidades",
          "Verificó el stock en el depósito",
          "Aplicó la lista de precios y el descuento acordado",
        ],
        resultado: [
          { texto: "El pedido está listo para cargar:" },
          { filas: [["Productos", "14 líneas · todas con stock"], ["Descuento", "8% · dentro de la política"], ["Entrega", "Jueves · zona norte"]] },
          { acciones: { si: "Cargar en el sistema", no: "Después", hecho: "Pedido cargado. Quedó registrado quién lo confirmó y cuándo.", descartado: "Sin cambios. El pedido espera tu revisión." } },
          { fuente: "Fuente: mail del cliente, stock del depósito y lista de precios vigente" },
        ],
        antes: "10 minutos por pedido",
        ahora: "1 minuto de revisión",
      },
      {
        pestana: "Cobranzas",
        nombre: "Recordatorios de cobranza",
        disparador: "Corre los lunes a las 8:00",
        pasos: [
          "Leyó las facturas que vencen en 30 días",
          "Las ordenó por fecha de vencimiento",
          "Aplicó el criterio por tipo de cliente",
          "Armó un recordatorio para cada cliente",
        ],
        resultado: [
          { texto: "Vencen 12 facturas. Cada cliente tiene su recordatorio en borrador:" },
          { filas: [["Esta semana", "3 facturas"], ["En 15 días", "4 facturas"], ["En 30 días", "5 facturas"]] },
          { acciones: { si: "Revisar borradores", no: "Después", hecho: "Borradores abiertos para revisar. Todavía no se envió nada.", descartado: "Quedan para después." } },
          { fuente: "Fuente: sistema de facturación" },
        ],
        antes: "12 horas por semana",
        ahora: "20 minutos de revisión",
      },
      {
        pestana: "Venta cruzada",
        nombre: "Avisos de venta cruzada",
        disparador: "Corre el primer día hábil de cada mes",
        pasos: [
          "Cruzó la facturación de los últimos 6 meses",
          "Buscó los clientes que compran una sola línea",
          "Los comparó con el perfil de los que compran dos",
          "Asignó cada cliente a su vendedor",
        ],
        resultado: [
          { texto: "3 clientes compran una sola línea y tienen el perfil de los que compran dos:" },
          { filas: [["Cliente Alfa", "Ferretería · 12 sucursales"], ["Cliente Beta", "Mayorista · zona norte"], ["Cliente Gamma", "Cadena regional"]] },
          { acciones: { si: "Avisar a los vendedores", no: "Ahora no", hecho: "Aviso enviado a cada vendedor. Quedó registrado quién lo confirmó y cuándo.", descartado: "Sin cambios. No se envió nada." } },
          { fuente: "Fuente: CRM y facturación" },
        ],
        antes: "20 horas por mes",
        ahora: "10 minutos de revisión",
      },
      {
        pestana: "Informe mensual",
        nombre: "Informe mensual por área",
        disparador: "Al cierre de cada mes",
        pasos: [
          "Tomó el cierre de ventas, cobranzas y entregas",
          "Comparó cada área con su objetivo",
          "Marcó los desvíos y los clientes que más crecieron",
          "Armó un informe por área",
        ],
        resultado: [
          { texto: "La empresa está muy cerca del objetivo del mes. Operaciones es el área que más lejos quedó." },
          { barras: [{ etiqueta: "Comercial", valor: 104, lobulo: 0 }, { etiqueta: "Operaciones", valor: 92, lobulo: 1 }, { etiqueta: "Finanzas", valor: 101, lobulo: 2 }] },
          { archivo: "Informe mensual · 4 áreas" },
          { acciones: { si: "Repartir a los gerentes", no: "Después", hecho: "Informes en la carpeta de cada gerente.", descartado: "Quedan para después." } },
          { fuente: "Avance sobre el objetivo del mes · Fuente: CRM, facturación y tablero de la empresa" },
        ],
        antes: "4 días de trabajo por cierre",
        ahora: "30 minutos de revisión",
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
      { rotulo: "Ola 0", titulo: "El cerebro arranca", texto: "El brain con sus permisos y sus responsables, y un primer circuito funcionando.", resultado: "el primer circuito funcionando solo, medido contra la línea de base." },
      { rotulo: "Ola 1", titulo: "Empieza a proponer", texto: "Skills para lo repetitivo: pedidos, informes, avisos y borradores que una persona confirma.", resultado: "4 circuitos funcionando solos y 292 horas por mes liberadas." },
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
      { titulo: "Cada resultado, con su fuente", texto: "Central IA muestra de dónde salió cada número. Si le falta el dato, lo dice." },
      { titulo: "Todo queda registrado", texto: "Qué corrió cada skill, con qué datos y quién lo aprobó, en un registro inalterable." },
      { titulo: "Las credenciales, aparte", texto: "Las claves de cada sistema quedan fuera del alcance del modelo." },
      { titulo: "Todo es de la empresa", texto: "El conocimiento y los datos quedan a nombre de la empresa." },
    ],
  },

  cierre: {
    frase: "Hay equipo. Ahora también hay *cerebro.*",
    cta: { texto: "Coordinar una conversación", href: "/contacto" },
  },
}
