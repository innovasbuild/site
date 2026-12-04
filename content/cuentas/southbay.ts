import type { PresentacionCuenta } from "./types"

/**
 * Southbay · Nike Argentina y Uruguay. En voseo: va para Marcos Ramallo, People & Culture Director (desde 2023-08).
 * Enfoque: un cerebro para toda la empresa, con People & Culture como puerta de entrada (Ola 0).
 * Fuentes (consultadas el 2026-12-04):
 * - southbay.com.ar: distribuidor oficial de Nike en Argentina y Uruguay, 21 tiendas listadas, canales propio, online y multimarca.
 * - iProfesional, 2026-08-13 ("claves para entrar a trabajar en Southbay"): unas 750 personas; "Mi Tiempo", "Mi Desarrollo",
 *   viernes flex, día de cumpleaños y "semana Southbay".
 * - Forbes Argentina, 2026-03: plan de 4 a 6 aperturas por año en el interior; e-commerce cerca del 20% de la facturación.
 * - Avisos de Halaxia 2025-2026: SAP, Google Workspace con Gemini, VTEX, Power BI y Looker. No se encontró CRM.
 * Hipótesis para validar con Marcos: los dolores de "hoy", las decisiones de la tabla y el orden de las olas.
 * Los datos de la consola son inventados. Sin nombres de personas.
 */
export const southbay: PresentacionCuenta = {
  slug: "southbay",
  idioma: "es",
  meta: {
    titulo: "Southbay · Central IA",
    descripcion: "Un solo cerebro para Southbay: las oficinas, 21 tiendas y un mismo criterio en Argentina y Uruguay.",
  },
  sistema: "Central IA",
  cuenta: "Southbay",

  portada: {
    eyebrow: "Southbay · Nike Argentina y Uruguay · Central IA",
    titulo: "750 personas.\n21 tiendas.\n*Un solo cerebro.*",
    bajada: "Central IA reúne lo que Southbay sabe hacer, en Olivos y en cada tienda, y lo convierte en respuestas, con permisos y con una persona que decide.",
    pista: "Bajá para ver cómo",
  },

  hoy: {
    titulo: "La empresa crece rápido.\nSu memoria, más despacio.",
    giro: "Y si Southbay tuviera *un solo cerebro*?",
    dolores: [
      "Cada tienda nueva arranca con un equipo nuevo, y lo que se aprendió en Alto Palermo tarda en llegar a Neuquén.",
      "Las consultas de los colaboradores sobre licencias, beneficios y horarios llegan a People una por una.",
      "Las políticas viven en documentos de Drive, y saber cuál es la versión vigente depende de a quién le preguntes.",
      "El dato está repartido entre SAP, VTEX, los tableros y las planillas de cada área.",
      "Cada uno usa la IA por su cuenta, y ninguna conoce el criterio de Southbay.",
    ],
  },

  idea: {
    eyebrow: "La idea",
    titulo: "Southbay en el centro.\nCada área alrededor.",
    bajada: "SAP, VTEX y Google Workspace siguen en su lugar. Central IA trabaja sobre ellos y sobre todo lo que sabe la gente de Southbay.",
    rotuloLobulo: "Área",
    lobulos: [
      {
        nombre: "People & Culture",
        color: "#5CC4B0",
        texto: "Cada colaborador tiene la respuesta en el momento, y People dedica su tiempo a lo que necesita criterio.",
        nodos: [
          { nombre: "Consultas", fase: 1 },
          { nombre: "Políticas y beneficios", fase: 1 },
          { nombre: "Inducción", fase: 1 },
          { nombre: "Compensaciones", fase: 2 },
          { nombre: "Clima y desarrollo", fase: 2 },
          { nombre: "Selección", fase: 3 },
        ],
      },
      {
        nombre: "Tiendas",
        color: "#D4F36B",
        texto: "Lo que funciona en una tienda llega a todas, y cada apertura arranca con lo que la red ya aprendió.",
        nodos: [
          { nombre: "Vendedores", fase: 2 },
          { nombre: "Aperturas", fase: 2 },
          { nombre: "Operación de tienda", fase: 2 },
          { nombre: "Nike Value Stores", fase: 3 },
        ],
      },
      {
        nombre: "Digital commerce",
        color: "#8FB8FF",
        texto: "El catálogo, las consultas y la experiencia online con un mismo criterio en los dos países.",
        nodos: [
          { nombre: "nike.com", fase: 2 },
          { nombre: "Catálogo", fase: 2 },
          { nombre: "Mercado Libre", fase: 3 },
          { nombre: "Omnicanal", fase: 3 },
        ],
      },
      {
        nombre: "Mayorista y planeamiento",
        color: "#F2A65A",
        texto: "Lo que se sabe de cada socio multimarca y de la demanda, a la vista de quien planifica y compra.",
        nodos: [
          { nombre: "Multimarcas", fase: 3 },
          { nombre: "Demand planning", fase: 3 },
          { nombre: "Compras", fase: 3 },
          { nombre: "Finanzas", fase: 3 },
        ],
      },
    ],
    cierreTitulo: "Cuatro áreas.\n*Una sola memoria.*",
    cierreBajada: "Lo que aprende Alto Palermo empieza a servirle a Neuquén, a Montevideo y a la próxima apertura.",
  },

  comoFunciona: {
    eyebrow: "Cómo funciona",
    titulo: "Los sistemas siguen siendo el registro.\nCentral IA suma *el criterio de Southbay.*",
    pasos: [
      { rotulo: "Fuentes", titulo: "Lo que ya existe", texto: "SAP, VTEX, Google Workspace, los tableros y las planillas de cada área. Todo sigue en su lugar." },
      { rotulo: "Brain", titulo: "La memoria de Southbay", texto: "Las políticas vigentes, los beneficios, cómo se abre una tienda, cómo se induce a un vendedor y lo que aprendió cada equipo." },
      { rotulo: "Central IA", titulo: "El cerebro", texto: "Responde con todas las fuentes a la vez, muestra de dónde sale cada dato y prepara el trabajo para que el equipo lo apruebe.", central: true },
      { rotulo: "Equipos", titulo: "Con las herramientas de siempre", texto: "Desde la plataforma o desde el asistente de IA que cada uno ya usa, con los mismos permisos." },
    ],
    nota: "Cada persona ve lo que le corresponde según su función, su área y su tienda.",
  },

  beneficios: {
    eyebrow: "Lo que gana People, y lo que gana Southbay",
    titulo: "Una empresa que crece\n*sin perder lo que sabe.*",
    cifras: [
      { valor: 750, texto: "personas en Argentina y Uruguay" },
      { valor: 21, texto: "tiendas propias" },
      { valor: 2, texto: "países" },
    ],
    items: [
      { titulo: "People, en lo que necesita criterio", texto: "Las consultas de todos los días se responden con la política vigente, y el equipo se queda con los casos que piden una decisión." },
      { titulo: "Cada apertura, más rápida", texto: "La tienda nueva arranca con la inducción, el manual y lo que aprendieron las demás." },
      { titulo: "Una sola versión de cada política", texto: "Lo que vale en Olivos vale en cada tienda y en los dos países, a una pregunta de distancia." },
      { titulo: "IA con gobierno", texto: "Toda la empresa usa IA con el criterio de Southbay, con permisos por función y con registro." },
    ],
    fuente: "Southbay según iProfesional (agosto de 2026) y las tiendas listadas en southbay.com.ar.",
  },

  consola: {
    eyebrow: "Central IA en acción",
    titulo: "Preguntar es\nasí de simple.",
    rotulo: "Ejemplo ilustrativo · datos inventados",
    nota: "Probá los cuatro ejemplos. Lo que sale hacia un colaborador o un candidato lo confirma alguien del equipo.",
    demos: [
      {
        pestana: "Colaboradores",
        pregunta: "Entré hace un mes a la tienda de Alto Comahue. Cómo funciona la semana Southbay y cuándo la puedo tomar?",
        respuesta: [
          { texto: "Es una semana extra de descanso al año. Para tu caso:" },
          { filas: [["Desde cuándo", "Con 6 meses de antigüedad · enero de 2027"], ["Cómo se pide", "Con tu líder de tienda, 30 días antes"], ["Temporada alta", "No se toma en diciembre ni en la vuelta a clases"]] },
          { texto: "Si querés, te aviso cuando se habilite y te dejo el pedido armado para tu líder." },
          { fuente: "Fuente: política de beneficios vigente, aprobada por People & Culture" },
        ],
      },
      {
        pestana: "Inducción",
        pregunta: "Armame la inducción para las 12 personas que entran en la próxima tienda.",
        respuesta: [
          { texto: "Listo. Tomé la inducción estándar y le sumé lo que aprendimos en las últimas cuatro aperturas:" },
          { filas: [["Semana 1", "Cultura, beneficios y producto · en la tienda más cercana"], ["Semana 2", "Caja, stock y omnicanal · con un vendedor referente"], ["Semana 3", "Piso de venta con acompañamiento"]] },
          { archivo: "Plan de inducción · tienda nueva" },
          { texto: "Te preparo las invitaciones para las 12 personas y sus líderes?" },
          { acciones: { si: "Preparar invitaciones", no: "Después", hecho: "Invitaciones listas para revisar. Todavía no se envió nada.", descartado: "Quedan para después." } },
          { fuente: "Fuente: inducción estándar, minutas de las últimas aperturas y encuestas a ingresantes" },
        ],
      },
      {
        pestana: "Rotación",
        pregunta: "Cómo viene la rotación de vendedores por tienda este trimestre, y qué la explica?",
        respuesta: [
          { texto: "Retención a 6 meses de los ingresos del trimestre, contra el objetivo:" },
          { barras: [{ etiqueta: "Buenos Aires", valor: 86, lobulo: 0 }, { etiqueta: "Interior", valor: 71, lobulo: 1 }, { etiqueta: "Outlets", valor: 64, lobulo: 2 }, { etiqueta: "Uruguay", valor: 90, lobulo: 3 }] },
          { texto: "En outlets e interior, 6 de cada 10 salidas mencionan horarios en la entrevista de egreso. Las tiendas con cronograma fijo a 30 días retienen 18 puntos más. Te armo la propuesta para llevarlo al resto?" },
          { acciones: { si: "Armar la propuesta", no: "Ahora no", hecho: "Propuesta lista para el comité de People.", descartado: "Sin cambios." } },
          { fuente: "Fuente: SAP, entrevistas de egreso y encuesta de clima" },
        ],
      },
      {
        pestana: "Tiendas",
        pregunta: "Qué hizo Alto Palermo después de la remodelación que convenga llevar a otras tiendas?",
        respuesta: [
          { texto: "Tres prácticas que no estaban en el manual y se sostuvieron en el tiempo:" },
          { filas: [["Turnos por franja de tráfico", "Más vendedores en el piso de 17 a 21"], ["Referente de running", "Un vendedor formado por categoría"], ["Retiro en tienda", "Un espacio propio para pedidos online"]] },
          { texto: "Te armo la ficha de cada práctica para sumarla al manual de tiendas?" },
          { acciones: { si: "Armar las fichas", no: "Después", hecho: "Fichas listas para que las apruebe el área de Retail.", descartado: "Quedan para después." } },
          { fuente: "Fuente: minutas de Retail, ventas por tienda y pedidos con retiro en tienda" },
        ],
      },
    ],
  },

  procesos: {
    eyebrow: "Decisiones",
    titulo: "Lo que hoy sabe una persona,\nlo sabe *toda Southbay.*",
    bajada: "Muchas decisiones de todos los días se toman con el criterio de quien tiene más experiencia. Central IA lo escucha, la dirección lo aprueba y queda escrito como el método de Southbay. Lo que entra en la regla se resuelve solo. Lo que queda afuera le llega a quien decide, con los antecedentes.",
    rotuloHoy: "Hoy",
    rotuloCon: "Con Central IA",
    items: [
      { titulo: "Qué excepción se acepta", hoy: "Un cambio de horario o una licencia fuera de lo habitual lo resuelve cada líder de tienda, o lo consulta con People.", con: "Las excepciones aprobadas quedan escritas. Lo que entra en ellas se responde solo, y el resto le llega a People con los casos anteriores." },
      { titulo: "Dónde cae un aumento por mérito", hoy: "La ubicación en la banda y el porcentaje los sabe aplicar quien conoce la matriz de memoria.", con: "La matriz de mérito queda escrita. Central IA propone el aumento de cada persona con su porqué, y el líder lo revisa." },
      { titulo: "Quién abre la próxima tienda", hoy: "A qué vendedor proponer como líder o referente lo sabe el gerente que conoce a cada equipo.", con: "Los criterios quedan acordados: desempeño, antigüedad, formación. Central IA propone la terna con los antecedentes de cada uno." },
      { titulo: "Cuándo una tienda necesita refuerzo", hoy: "Lo detecta el líder de tienda cuando el piso ya está desbordado.", con: "Las señales quedan acordadas: tráfico, temporada, ausencias. Central IA avisa antes y propone la dotación que corresponde." },
      { titulo: "Qué beneficio corresponde en un caso especial", hoy: "Un nacimiento, una mudanza o una situación familiar se resuelven según quién los recibe.", con: "El criterio queda escrito para Argentina y Uruguay. Central IA prepara la respuesta, y lo nuevo le llega a quien decide." },
    ],
  },

  etapas: {
    eyebrow: "Etapas",
    titulo: "Cada etapa termina\ncon algo concreto.",
    rotuloResultado: "Resultado:",
    fases: [
      { rotulo: "Radar", titulo: "Primero, el mapa", texto: "Relevamos con cada área qué sistemas usa, dónde están sus políticas y qué preguntas se repiten más.", resultado: "el plan a dos años y la primera ola definida." },
      { rotulo: "Ola 0", titulo: "People & Culture", texto: "El brain de People con sus permisos: políticas, beneficios e inducción, y las consultas de los colaboradores como primer circuito.", resultado: "consultas respondidas con la política vigente, medidas contra la línea de base." },
      { rotulo: "Ola 1", titulo: "Tiendas y digital", texto: "La operación de tienda, las aperturas, compensaciones y el canal online se suman al cerebro.", resultado: "cada apertura arranca con el plan, la inducción y el manual listos." },
      { rotulo: "Ola 2", titulo: "Toda Southbay", texto: "Mayorista, planeamiento, compras y finanzas se suman, cada uno con sus permisos.", resultado: "una sola memoria para toda la empresa, en los dos países." },
    ],
    nota: "Ilustrativo. El orden de las áreas se define en el Radar.",
  },

  control: {
    eyebrow: "Control",
    titulo: "Central IA propone.\n*El equipo decide.*",
    items: [
      { titulo: "Una persona confirma", texto: "Central IA prepara respuestas, propuestas e invitaciones. Lo que sale hacia un colaborador o un candidato lo aprueba alguien del equipo." },
      { titulo: "Datos personales protegidos", texto: "Los datos de los colaboradores se tratan según la ley 25.326 en Argentina y la 18.331 en Uruguay, con acceso por función." },
      { titulo: "Cada uno ve lo suyo", texto: "Permisos por persona, por área y por tienda, iguales en la plataforma y en el asistente de cada uno." },
      { titulo: "Cada respuesta, con su fuente", texto: "Central IA muestra de dónde salió cada dato. Si le falta, lo dice." },
      { titulo: "Todo queda registrado", texto: "Quién preguntó, qué vio y qué se confirmó, en un registro inalterable." },
      { titulo: "Todo es de Southbay", texto: "El conocimiento y los datos quedan a nombre de Southbay." },
    ],
  },

  cierre: {
    frase: "Hay 21 tiendas. Ahora también hay *una sola memoria.*",
    cta: { texto: "Charlemos", href: "mailto:matias@innov.as" },
  },
}
