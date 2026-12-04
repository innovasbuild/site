import type { PresentacionCuenta } from "./types"

/**
 * IAE Alumni (IAE Business School). En voseo: va para una persona con la que se habla así.
 * Cifras de la comunidad: iae.edu.ar/alumni (consultado el 2026-12-01). Tamaño del equipo: dato de Mati.
 * Los dolores de "hoy" son hipótesis para validar con el equipo. Los datos de la consola son inventados.
 * El CRM se nombra en genérico hasta confirmar cuál usan (probablemente Dynamics 365). El foco es lo que suma
 * Central IA sobre el CRM: la memoria del equipo, las fuentes de afuera del CRM y agentes con su criterio.
 */
export const iaeAlumni: PresentacionCuenta = {
  slug: "iae-alumni",
  idioma: "es",
  meta: {
    titulo: "IAE Alumni · Central IA",
    descripcion: "Un solo cerebro para el equipo de Alumni: la comunidad, los eventos, la carrera y el desarrollo institucional en un mismo lugar.",
  },
  sistema: "Central IA",
  cuenta: "IAE Alumni",

  portada: {
    eyebrow: "IAE Alumni · Central IA",
    titulo: "21.000 alumni.\nUn equipo de cinco.\n*Un solo cerebro.*",
    bajada: "Central IA reúne lo que el equipo de Alumni sabe de cada egresado y lo convierte en respuestas, con permisos y con una persona que decide.",
    pista: "Bajá para ver cómo",
  },

  hoy: {
    titulo: "La comunidad existe.\nSu memoria está repartida.",
    giro: "Y si Alumni tuviera *un solo cerebro*?",
    dolores: [
      "Lo que el equipo sabe de cada alumni queda en mails, en notas y en la cabeza de quien lo atendió.",
      "Cada evento arranca de cero: lo que funcionó el año pasado lo recuerda alguien del equipo.",
      "Cinco personas para una comunidad que espera un trato personal.",
      "El CRM, las encuestas y las planillas cuentan cada uno una parte del impacto del área.",
      "Cada uno usa la IA por su cuenta, con datos de egresados adentro.",
    ],
  },

  idea: {
    eyebrow: "La idea",
    titulo: "Alumni en el centro.\nToda la comunidad alrededor.",
    bajada: "El CRM sigue siendo el registro de cada alumni. Central IA trabaja sobre él y sobre todo lo que sabe el equipo.",
    rotuloLobulo: "Frente",
    lobulos: [
      {
        nombre: "Comunidad",
        color: "#5CC4B0",
        texto: "Cada alumni con su historia completa: lo que dice el CRM y lo que el equipo sabe de su vínculo con el IAE.",
        nodos: [
          { nombre: "Clubes regionales", fase: 1 },
          { nombre: "Reencuentros", fase: 1 },
          { nombre: "Directorio", fase: 1 },
          { nombre: "Consultas de alumni", fase: 1 },
        ],
      },
      {
        nombre: "Eventos y contenidos",
        color: "#D4F36B",
        texto: "Cada evento arranca con lo que aprendió el anterior: quién vino, qué funcionó y a quién invitar.",
        nodos: [
          { nombre: "IAE Summit", fase: 2 },
          { nombre: "Ciclos Alumni", fase: 2 },
          { nombre: "Webinars", fase: 2 },
          { nombre: "Revista Alumni", fase: 2 },
          { nombre: "Informe Económico", fase: 2 },
        ],
      },
      {
        nombre: "Carrera y aprendizaje",
        color: "#8FB8FF",
        texto: "La propuesta justa para cada alumni según su momento de carrera, y el dato de quién vuelve a formarse.",
        nodos: [
          { nombre: "Desarrollo de carrera", fase: 3 },
          { nombre: "Portal de empleos", fase: 3 },
          { nombre: "Feria Ejecutiva", fase: 3 },
          { nombre: "Programas", fase: 3 },
        ],
      },
      {
        nombre: "Desarrollo institucional",
        color: "#F2A65A",
        texto: "Membresías, becas y campañas con el seguimiento de cada aporte y la persona indicada para cada pedido.",
        nodos: [
          { nombre: "Membresías", fase: 2 },
          { nombre: "Fondo de Ayuda al Mérito", fase: 2 },
          { nombre: "Sponsorship", fase: 3 },
          { nombre: "Campaña DOT", fase: 3 },
        ],
      },
    ],
    cierreTitulo: "Cuatro frentes.\n*Una sola memoria.*",
    cierreBajada: "Lo que aprende un evento empieza a servirle a la convocatoria siguiente.",
  },

  comoFunciona: {
    eyebrow: "Cómo funciona",
    titulo: "El CRM sigue siendo el registro.\nCentral IA suma *la memoria del equipo.*",
    pasos: [
      { rotulo: "Fuentes", titulo: "Lo que ya existe", texto: "El CRM, las encuestas de eventos, las planillas, la Revista y los mails. Todo sigue en su lugar." },
      { rotulo: "Brain", titulo: "La memoria del equipo", texto: "Cómo se arma cada evento, con qué criterio se elige un speaker, qué tono lleva cada comunicación y qué se aprendió en cada edición." },
      { rotulo: "Central IA", titulo: "El cerebro", texto: "Responde con todas las fuentes a la vez, muestra de dónde sale cada dato y prepara el trabajo para que el equipo lo apruebe.", central: true },
      { rotulo: "Equipo", titulo: "Con las herramientas de siempre", texto: "Desde la plataforma o desde el asistente de IA que cada uno ya usa, con los mismos permisos." },
    ],
    nota: "Cada persona ve lo que le corresponde según su función.",
  },

  beneficios: {
    eyebrow: "Lo que gana Alumni, y lo que gana el IAE",
    titulo: "Una comunidad que el IAE\nve *entera.*",
    cifras: [
      { valor: 21000, prefijo: "+", texto: "alumni en la comunidad" },
      { valor: 55, prefijo: "+", texto: "países" },
      { valor: 17, texto: "clubes regionales" },
    ],
    items: [
      { titulo: "Un equipo de cinco que llega a todos", texto: "El criterio del equipo trabaja solo, y el equipo dedica su tiempo a la relación con cada alumni." },
      { titulo: "El impacto del área, con números", texto: "Participación, membresías y aportes, listos para la dirección cuando se necesitan." },
      { titulo: "Un dato que sirve a toda la universidad", texto: "Admisiones, Programas Ejecutivos y Desarrollo encuentran en Alumni a sus mejores candidatos." },
      { titulo: "La innovación que el IAE enseña, aplicada adentro", texto: "El área muestra IA funcionando con gobierno, permisos y resultados medidos." },
    ],
    fuente: "Cifras publicadas por IAE Alumni en iae.edu.ar/alumni.",
  },

  consola: {
    eyebrow: "Central IA en acción",
    titulo: "Preguntar es\nasí de simple.",
    rotulo: "Ejemplo ilustrativo · datos inventados",
    nota: "Probá los cuatro ejemplos. Lo que le llega a un alumni lo confirma alguien del equipo.",
    demos: [
      {
        pestana: "Reencuentro",
        pregunta: "Cómo organizamos el reencuentro del año pasado y qué cambiaríamos?",
        respuesta: [
          { texto: "Así lo organizaron, según la minuta del equipo y la encuesta a los asistentes:" },
          { filas: [["8 semanas antes", "Convocatoria por club y por promoción"], ["4 semanas antes", "Speakers y lugar confirmados"], ["Encuesta", "8,6 de satisfacción · pidieron más networking"]] },
          { texto: "Para este año propongo sumar 30 minutos de networking y convocar primero por club, que fue el canal que mejor respondió." },
          { acciones: { si: "Armar el plan", no: "Después", hecho: "Plan armado con las fechas de este año, listo para revisar.", descartado: "Queda para después." } },
          { fuente: "Fuente: minuta del reencuentro 2025, encuesta a asistentes y CRM" },
        ],
      },
      {
        pestana: "Encuestas",
        pregunta: "Qué dijeron los asistentes del último ciclo de IA?",
        respuesta: [
          { texto: "Respondieron 64 de los 112 asistentes. Lo más valorado y lo que pidieron:" },
          { filas: [["Lo más valorado", "Casos reales de alumni"], ["Lo que pidieron", "Más tiempo para preguntas"], ["Temas para el próximo", "IA en finanzas y en recursos humanos"]] },
          { texto: "Cruzado con el CRM: 9 de los que pidieron IA en finanzas trabajan en bancos. Te armo la lista para invitarlos al próximo?" },
          { acciones: { si: "Armar la lista", no: "Ahora no", hecho: "Lista armada. Las invitaciones salen cuando el equipo las apruebe.", descartado: "Sin cambios." } },
          { fuente: "Fuente: encuesta del ciclo y CRM" },
        ],
      },
      {
        pestana: "Speakers",
        pregunta: "Quién puede hablar en el ciclo de IA de marzo, con nuestro criterio de speakers?",
        respuesta: [
          { texto: "Con el criterio del equipo (experiencia reciente, buena valoración en eventos anteriores y primera participación del año), estos tres:" },
          { filas: [["Directora de datos", "Banca · EMBA 2012"], ["CTO", "Retail · MBA 2016"], ["Socio", "Consultora · PDD 2018"]] },
          { texto: "Te preparo el mail de invitación para cada uno, con el tono que usamos para speakers?" },
          { acciones: { si: "Sí, prepararlos", no: "Después", hecho: "Borradores listos para revisar. Todavía no se envió nada.", descartado: "Quedan para después." } },
          { fuente: "Fuente: criterio de speakers del equipo, encuestas de eventos y CRM" },
        ],
      },
      {
        pestana: "Informe del trimestre",
        pregunta: "Armame el informe del trimestre para la dirección.",
        respuesta: [
          { texto: "Listo. Participación, membresías y aportes del trimestre, contra el objetivo:" },
          { barras: [{ etiqueta: "Eventos", valor: 108, lobulo: 1 }, { etiqueta: "Membresías", valor: 96, lobulo: 3 }, { etiqueta: "Aportes", valor: 101, lobulo: 3 }] },
          { archivo: "Informe trimestral · Alumni" },
          { fuente: "Fuente: CRM, encuestas de eventos y desarrollo institucional" },
        ],
      },
    ],
  },

  procesos: {
    eyebrow: "Decisiones",
    titulo: "Lo que hoy sabe una persona,\nlo sabe *todo el equipo.*",
    bajada: "Muchas decisiones del área se toman con el criterio de quien más conoce a la comunidad. Central IA lo escucha, la dirección lo aprueba y queda escrito como el método del equipo. Lo que entra en la regla sale preparado. Lo que queda afuera le llega a quien decide, con los antecedentes.",
    rotuloHoy: "Hoy",
    rotuloCon: "Con Central IA",
    items: [
      { titulo: "A quién invitar como speaker", hoy: "Lo decide quien conoce a la comunidad y recuerda cómo le fue a cada uno.", con: "El criterio de speakers queda escrito. Central IA propone la terna con el porqué de cada nombre." },
      { titulo: "Cómo se arma un evento", hoy: "Formato, fecha y a quién convocar primero los recuerda quien organizó la edición anterior.", con: "Lo aprendido en cada edición queda como regla. El evento arranca con el plan y la convocatoria propuestos." },
      { titulo: "Qué se responde a un pedido especial", hoy: "Una beca, un descuento o un acceso fuera de lo habitual los resuelve quien tiene más años en el equipo.", con: "Las excepciones aprobadas quedan escritas. Central IA prepara la respuesta con ese criterio, y lo nuevo le llega a quien decide." },
      { titulo: "A quién pedirle un aporte", hoy: "Quién está listo para sumarse a una membresía o a una campaña lo intuye quien conoce su vínculo con el IAE.", con: "Las señales quedan acordadas: participación, momento de carrera, promoción. Central IA propone a quién, cuándo y con qué tono." },
    ],
  },

  etapas: {
    eyebrow: "Etapas",
    titulo: "Cada etapa termina\ncon algo concreto.",
    rotuloResultado: "Resultado:",
    fases: [
      { rotulo: "Radar", titulo: "Primero, el mapa", texto: "Relevamos con el equipo qué usa cada frente, dónde están los datos de los alumni y por dónde conviene empezar.", resultado: "el plan a dos años y la primera ola definida." },
      { rotulo: "Ola 0", titulo: "La comunidad en un lugar", texto: "El brain de Alumni con la memoria del equipo y sus permisos, conectado al CRM, y la organización de eventos como primer circuito.", resultado: "el próximo evento organizado con el paso a paso y lo aprendido." },
      { rotulo: "Ola 1", titulo: "Eventos y desarrollo", texto: "Encuestas, informes para la dirección y seguimiento de membresías y aportes, todo cruzado con el CRM.", resultado: "el impacto del área medido contra la línea de base." },
      { rotulo: "Ola 2", titulo: "Del equipo a la universidad", texto: "Carrera y programas se suman al cerebro, y el modelo queda listo para otras áreas del IAE, cada una con sus permisos.", resultado: "Alumni como el área que mostró cómo se adopta IA con gobierno." },
    ],
    nota: "Ilustrativo. El orden de los frentes se define en el Radar.",
  },

  control: {
    eyebrow: "Control",
    titulo: "Central IA propone.\n*El equipo decide.*",
    items: [
      { titulo: "Una persona confirma", texto: "Central IA prepara invitaciones y mensajes. Lo que le llega a un alumni lo aprueba alguien del equipo." },
      { titulo: "Datos protegidos", texto: "Los datos personales de los egresados se tratan según la Ley 25.326, con acceso por función." },
      { titulo: "Cada uno ve lo suyo", texto: "Permisos por persona y por frente, iguales en la plataforma y en el asistente de cada uno." },
      { titulo: "Cada respuesta, con su fuente", texto: "Central IA muestra de dónde salió cada número. Si le falta el dato, lo dice." },
      { titulo: "Todo queda registrado", texto: "Quién preguntó, qué vio y qué se confirmó, en un registro inalterable." },
      { titulo: "Todo es del IAE", texto: "El conocimiento y los datos quedan a nombre del IAE." },
    ],
  },

  cierre: {
    frase: "Hay comunidad. Ahora también hay *memoria.*",
    cta: { texto: "Charlemos", href: "mailto:matias@innov.as" },
  },
}
