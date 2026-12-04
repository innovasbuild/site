import type { PresentacionCuenta } from "./types"

/**
 * Southbay · Nike Argentina y Uruguay. En voseo: va para Marcos Ramallo, People & Culture Director (desde 2023-08).
 * Alineada con el deck "INNOV.AS - Southbay - Programa por áreas" que Marcos Botta le mandó el 2026-11-20: programa área por área
 * que lleva People & Culture (abrir, seguir, cerrar), doce semanas por área (método escrito, lo repetitivo, feedback de
 * rediseño, quick win) y tablero de control. Área 1 People & Culture, área 2 Retail, el resto lo abre la dirección.
 * Fuentes (consultadas el 2026-12-04):
 * - southbay.com.ar: distribuidor oficial de Nike en Argentina y Uruguay, 21 tiendas listadas, canales propio, online y multimarca.
 * - iProfesional, 2026-08-13 ("claves para entrar a trabajar en Southbay"): unas 750 personas; "Mi Tiempo", "Mi Desarrollo",
 *   viernes flex, día de cumpleaños y "semana Southbay".
 * - Forbes Argentina, 2026-03: plan de 4 a 6 aperturas por año en el interior; e-commerce cerca del 20% de la facturación.
 * - Avisos de Halaxia 2025-2026: SAP, Google Workspace con Gemini, VTEX, Power BI y Looker. No se encontró CRM.
 * Hipótesis para validar con Marcos: los dolores de "hoy", las decisiones de la tabla y las cifras de la consola.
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
    bajada: "Central IA reúne lo que Southbay sabe hacer, área por área y con People & Culture al mando, y lo convierte en respuestas, con permisos y con una persona que decide.",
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
    bajada: "SAP, VTEX y Google Workspace siguen en su lugar. Central IA trabaja sobre ellos y sobre lo que sabe la gente de Southbay, y People & Culture decide qué área se suma y cuándo.",
    rotuloLobulo: "Área",
    lobulos: [
      {
        nombre: "People & Culture",
        color: "#5CC4B0",
        texto: "La primera área en abrir, y la que lleva el programa: su método escrito, su trabajo repetitivo tomado por agentes y el control de las que siguen.",
        nodos: [
          { nombre: "Consultas", fase: 1 },
          { nombre: "Políticas y beneficios", fase: 1 },
          { nombre: "Inducción", fase: 1 },
          { nombre: "Compensaciones", fase: 1 },
          { nombre: "Selección", fase: 1 },
          { nombre: "Clima y desarrollo", fase: 1 },
        ],
      },
      {
        nombre: "Retail",
        color: "#D4F36B",
        texto: "Tienda por tienda: lo que funciona en una llega a todas, y cada apertura arranca con lo que la red ya aprendió.",
        nodos: [
          { nombre: "Tiendas, una por una", fase: 2 },
          { nombre: "Vendedores", fase: 2 },
          { nombre: "Aperturas", fase: 2 },
          { nombre: "Nike Value Stores", fase: 2 },
        ],
      },
      {
        nombre: "E-commerce y atención",
        color: "#8FB8FF",
        texto: "El catálogo, las consultas y la experiencia online con un mismo criterio en los dos países.",
        nodos: [
          { nombre: "nike.com", fase: 3 },
          { nombre: "Mercado Libre", fase: 3 },
          { nombre: "Atención", fase: 3 },
          { nombre: "Omnicanal", fase: 3 },
        ],
      },
      {
        nombre: "Mayorista y operaciones",
        color: "#F2A65A",
        texto: "Lo que se sabe de cada socio multimarca, de la demanda y de la operación, a la vista de quien decide.",
        nodos: [
          { nombre: "Multimarcas", fase: 3 },
          { nombre: "Planeamiento", fase: 3 },
          { nombre: "Logística", fase: 3 },
          { nombre: "Administración", fase: 3 },
        ],
      },
    ],
    cierreTitulo: "Área por área.\n*Una sola memoria.*",
    cierreBajada: "Lo que aprende People & Culture empieza a servirle a cada tienda, a Montevideo y a la próxima apertura.",
  },

  comoFunciona: {
    eyebrow: "Cómo se abre un área",
    titulo: "Doce semanas por área,\n*del método escrito al quick win.*",
    pasos: [
      { rotulo: "Semanas 1 a 8", titulo: "El método, escrito", texto: "Todo el método de trabajo del área, de la dirección a cada puesto, escrito y validado en el brain, con responsables, permisos por rol y niveles de aprobación.", central: true },
      { rotulo: "Semanas 4 a 8", titulo: "Lo repetitivo", texto: "Cada tarea que se repite, con su volumen y las horas que consume por mes. Qué resuelve una regla y qué puede tomar un agente." },
      { rotulo: "Semanas 6 a 9", titulo: "Feedback de rediseño", texto: "La capacidad que el área deja disponible y la estructura objetivo, con el perfil de cada rol, para que la dirección decida." },
      { rotulo: "Semanas 8 a 12", titulo: "Quick win", texto: "El circuito repetitivo de mayor volumen, con el agente adentro del proceso, funcionando de punta a punta y medido antes y después." },
    ],
    nota: "Todo se sigue en el tablero de control. People & Culture decide y abre la siguiente área: una por vez, o tres a cinco en paralelo.",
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
      { titulo: "Capacidad que queda disponible", texto: "El trabajo repetitivo pasa a agentes con aprobación humana, medido en horas, y la dirección decide cómo redimensiona cada área." },
      { titulo: "Cada apertura, más rápida", texto: "La tienda nueva arranca con la inducción, el manual y lo que aprendieron las demás." },
      { titulo: "Una sola versión de cada política", texto: "Lo que vale en Olivos vale en cada tienda y en los dos países, a una pregunta de distancia." },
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
        pestana: "Lo repetitivo",
        pregunta: "Qué trabajo se repite más en People & Culture y qué puede tomar un agente?",
        respuesta: [
          { texto: "Relevé las tareas del área con su volumen y las horas que llevan por mes:" },
          { filas: [["Consultas de colaboradores", "1.200 por mes · 160 horas · la resuelve la política"], ["Altas y documentación de ingreso", "60 por mes · 90 horas · un agente con aprobación"], ["Cartas y certificados", "180 por mes · 45 horas · un agente con aprobación"]] },
          { texto: "Las consultas son el circuito de mayor volumen. Te armo el quick win, con la línea de base para medir antes y después?" },
          { acciones: { si: "Armar el quick win", no: "Después", hecho: "Quick win propuesto, listo para revisar en el próximo control.", descartado: "Queda para después." } },
          { fuente: "Fuente: entrevistas del área, bandeja de consultas y registro de ingresos" },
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
        pestana: "Tablero",
        pregunta: "Armame el tablero del programa para la dirección.",
        respuesta: [
          { texto: "Listo. People & Culture está en la semana 9. Avance de cada paso:" },
          { barras: [{ etiqueta: "Método", valor: 100, lobulo: 0 }, { etiqueta: "Lo repetitivo", valor: 100, lobulo: 0 }, { etiqueta: "Rediseño", valor: 80, lobulo: 0 }, { etiqueta: "Quick win", valor: 30, lobulo: 0 }] },
          { texto: "El área deja disponibles 210 horas por mes. Retail está lista para abrir en el próximo control." },
          { archivo: "Tablero de control · Programa por áreas" },
          { fuente: "Fuente: brain del área, registro del quick win y usuarios activos de Central IA" },
        ],
      },
    ],
  },

  procesos: {
    eyebrow: "Decisiones",
    titulo: "Lo que hoy sabe una persona,\nlo sabe *toda Southbay.*",
    bajada: "Muchas decisiones de todos los días se toman con el criterio de quien tiene más experiencia. Central IA lo escucha, People & Culture y la dirección lo aprueban y queda escrito como el método de Southbay. Lo que entra en la regla se resuelve solo. Lo que queda afuera le llega a quien decide, con los antecedentes.",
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
    eyebrow: "Área por área",
    titulo: "People & Culture abre.\n*La dirección sigue.*",
    rotuloResultado: "Resultado:",
    fases: [
      { rotulo: "Programa", titulo: "El control, en People & Culture", texto: "People & Culture elige el área, tienda o equipo, su alcance y cuándo empieza. Cada dos semanas se revisa con los números del tablero.", resultado: "un programa que escala sin perder el control." },
      { rotulo: "Área 1", titulo: "People & Culture", texto: "Abre primero: su método escrito, su trabajo repetitivo medido, el feedback de rediseño y las consultas de los colaboradores como quick win.", resultado: "el área funcionando con Central IA y medida antes y después." },
      { rotulo: "Área 2", titulo: "Retail, tienda por tienda", texto: "Las tiendas se suman una por una, con la inducción, el manual y lo que aprendió cada apertura.", resultado: "cada tienda con el método de la red y su propio quick win." },
      { rotulo: "Las que siguen", titulo: "Las abre la dirección", texto: "Mayorista, e-commerce y atención, logística y administración, una por vez o varias en paralelo.", resultado: "una sola memoria para toda Southbay, con el mismo tablero." },
    ],
    nota: "Doce semanas por área. Al cierre de cada una se decide seguir, reordenar o pausar.",
  },

  control: {
    eyebrow: "Control",
    titulo: "Central IA propone.\n*El equipo decide.*",
    items: [
      { titulo: "People & Culture lleva el programa", texto: "Abre cada área, la sigue cada dos semanas con el tablero y decide al cierre si sigue, se reordena o se pausa." },
      { titulo: "Una persona confirma", texto: "Central IA prepara respuestas, propuestas e invitaciones. Lo que sale hacia un colaborador o un candidato lo aprueba alguien del equipo." },
      { titulo: "Datos personales protegidos", texto: "Los datos de los colaboradores se tratan según la ley 25.326 en Argentina y la 18.331 en Uruguay, con acceso por función." },
      { titulo: "Cada uno ve lo suyo", texto: "Permisos por persona, por área y por tienda, iguales en la plataforma y en el asistente de cada uno." },
      { titulo: "Cada respuesta, con su fuente", texto: "Central IA muestra de dónde salió cada dato. Si le falta, lo dice." },
      { titulo: "Todo queda registrado", texto: "Quién preguntó, qué vio y qué se confirmó, en un registro inalterable." },
    ],
  },

  cierre: {
    frase: "Hay 21 tiendas. Ahora también hay *una sola memoria.*",
    cta: { texto: "Charlemos", href: "mailto:matias@innov.as" },
  },
}
