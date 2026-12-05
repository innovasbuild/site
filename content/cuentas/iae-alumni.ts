import type { PresentacionCuenta } from "./types"

/**
 * IAE Alumni (IAE Business School). En voseo: va para una persona con la que se habla así.
 * Cifras de la comunidad: iae.edu.ar/alumni (consultado el 2026-12-01). Tamaño del equipo: dato de Mati.
 * Los dolores de "hoy" son hipótesis para validar con el equipo. Los datos de la consola de skills y de la tabla de lo
 * repetitivo son inventados.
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
    bajada: "Central IA toma el trabajo que se repite en Alumni, con el criterio del equipo, y deja a las cinco personas en la relación con cada egresado. Con permisos y con una persona que decide.",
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
      { rotulo: "Central IA", titulo: "El cerebro", texto: "Corre las skills con todas las fuentes a la vez, muestra de dónde sale cada dato y deja el trabajo listo para que el equipo lo apruebe.", central: true },
      { rotulo: "Equipo", titulo: "Con las herramientas de siempre", texto: "Desde la plataforma o desde el asistente de IA que cada uno ya usa, con los mismos permisos." },
    ],
    nota: "Cada persona ve lo que le corresponde según su función.",
  },

  repetitivo: {
    eyebrow: "Lo repetitivo, medido",
    titulo: "Lo que se repite en el equipo,\n*medido.*",
    bajada: "Cuando el criterio del equipo queda escrito, el trabajo que se repite se hace solo. El tiempo de las cinco personas va a la relación con cada alumni.",
    rotulo: "Ejemplo ilustrativo · datos inventados",
    columnas: ["Tarea", "Por mes", "Horas por mes", "La toma"],
    tipos: { regla: "Una regla", skill: "Una skill", persona: "Una persona" },
    filas: [
      { tarea: "Plan y convocatoria de eventos", volumen: "8 eventos", horas: "40 horas", tipo: "skill" },
      { tarea: "Actualización de cargos y empresas en el CRM", volumen: "900 cambios", horas: "30 horas", tipo: "regla" },
      { tarea: "Propuesta de speakers", volumen: "4 ciclos", horas: "18 horas", tipo: "skill" },
      { tarea: "Informe de encuestas de eventos", volumen: "8 encuestas", horas: "16 horas", tipo: "skill" },
      { tarea: "Informe para la dirección", volumen: "1 informe", horas: "12 horas", tipo: "skill" },
      { tarea: "Pedidos especiales: becas, descuentos y excepciones", volumen: "15 pedidos", horas: "20 horas", tipo: "persona" },
    ],
    total: "116 horas por mes que el equipo de cinco deja de hacer a mano.",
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
      { titulo: "Un equipo de cinco que llega a todos", texto: "Las horas de convocatorias, encuestas e informes vuelven al equipo, y la comunidad crece sin sumar gente al mismo ritmo." },
      { titulo: "El impacto del área, con números", texto: "Participación, membresías y aportes, listos para la dirección cuando se necesitan." },
      { titulo: "Un dato que sirve a toda la universidad", texto: "Admisiones, Programas Ejecutivos y Desarrollo encuentran en Alumni a sus mejores candidatos." },
      { titulo: "La innovación que el IAE enseña, aplicada adentro", texto: "El área muestra IA funcionando con gobierno, permisos y resultados medidos." },
    ],
    fuente: "Cifras publicadas por IAE Alumni en iae.edu.ar/alumni.",
  },

  consola: {
    eyebrow: "Skills en marcha",
    titulo: "El trabajo que se repite,\n*lo hace una skill.*",
    rotulo: "Ejemplo ilustrativo · datos inventados",
    nota: "Lo que le llega a un alumni lo aprueba alguien del equipo. Y si alguien necesita algo puntual, le pregunta a Central IA desde la plataforma o desde su asistente.",
    rotulos: { enMarcha: "En marcha", listo: "Listo para revisar", antes: "Antes", ahora: "Ahora" },
    skills: [
      {
        pestana: "Eventos",
        nombre: "Plan y convocatoria de eventos",
        disparador: "Cuando se confirma la fecha de un evento",
        pasos: [
          "Leyó la minuta y la encuesta de la edición anterior",
          "Armó el plan con 8 semanas de anticipación",
          "Segmentó la convocatoria por club y por promoción",
          "Preparó las invitaciones con el tono del equipo",
        ],
        resultado: [
          { filas: [["8 semanas antes", "Convocatoria por club y por promoción"], ["4 semanas antes", "Speakers y lugar confirmados"], ["Cambio de este año", "30 minutos más de networking, como pidió la encuesta"]] },
          { texto: "1.240 invitaciones listas, primero por club, que fue el canal que mejor respondió el año pasado." },
          { acciones: { si: "Aprobar el plan", no: "Después", hecho: "Plan aprobado. Las invitaciones quedan listas y todavía no se envió nada.", descartado: "Queda para después." } },
          { fuente: "Fuente: minuta del reencuentro 2025, encuesta a asistentes y CRM" },
        ],
        antes: "40 horas por mes",
        ahora: "5 horas de revisión por mes",
      },
      {
        pestana: "Encuestas",
        nombre: "Informe de encuestas de eventos",
        disparador: "Cuando cierra la encuesta de un evento",
        pasos: [
          "Leyó las 64 respuestas del ciclo de IA",
          "Agrupó lo más valorado y lo que pidieron",
          "Cruzó los temas pedidos con el CRM",
          "Armó la lista para el próximo ciclo",
        ],
        resultado: [
          { filas: [["Lo más valorado", "Casos reales de alumni"], ["Lo que pidieron", "Más tiempo para preguntas"], ["Temas para el próximo", "IA en finanzas y en recursos humanos"]] },
          { texto: "9 de los que pidieron IA en finanzas trabajan en bancos. Quedan propuestos para la convocatoria del próximo ciclo." },
          { acciones: { si: "Sumarlos a la convocatoria", no: "Ahora no", hecho: "Sumados a la lista. Las invitaciones salen cuando el equipo las apruebe.", descartado: "Sin cambios." } },
          { fuente: "Fuente: encuesta del ciclo y CRM" },
        ],
        antes: "16 horas por mes",
        ahora: "2 horas de revisión por mes",
      },
      {
        pestana: "Speakers",
        nombre: "Propuesta de speakers",
        disparador: "Cuando se abre un ciclo nuevo",
        pasos: [
          "Leyó el tema y la fecha del ciclo de IA de marzo",
          "Aplicó el criterio de speakers del equipo",
          "Revisó la valoración de cada uno en eventos anteriores",
          "Preparó la terna y los mails de invitación",
        ],
        resultado: [
          { texto: "Experiencia reciente, buena valoración y primera participación del año. Estos tres cumplen el criterio:" },
          { filas: [["Directora de datos", "Banca · EMBA 2012"], ["CTO", "Retail · MBA 2016"], ["Socio", "Consultora · PDD 2018"]] },
          { acciones: { si: "Aprobar las invitaciones", no: "Después", hecho: "Invitaciones aprobadas. Todavía no se envió nada.", descartado: "Quedan para después." } },
          { fuente: "Fuente: criterio de speakers del equipo, encuestas de eventos y CRM" },
        ],
        antes: "18 horas por mes",
        ahora: "2 horas de revisión por mes",
      },
      {
        pestana: "Dirección",
        nombre: "Informe para la dirección",
        disparador: "Al cierre de cada mes",
        pasos: [
          "Juntó el CRM, las encuestas y los aportes del mes",
          "Calculó participación, membresías y aportes contra el objetivo",
          "Explicó cada desvío con su dato de origen",
          "Armó el informe del área",
        ],
        resultado: [
          { barras: [{ etiqueta: "Eventos", valor: 108, lobulo: 1 }, { etiqueta: "Membresías", valor: 96, lobulo: 3 }, { etiqueta: "Aportes", valor: 101, lobulo: 3 }] },
          { archivo: "Informe mensual · Alumni" },
          { acciones: { si: "Enviar a la dirección", no: "Revisar", hecho: "Informe aprobado. Todavía no se envió a la dirección.", descartado: "Queda para revisar." } },
          { fuente: "Fuente: CRM, encuestas de eventos y desarrollo institucional" },
        ],
        antes: "12 horas por mes",
        ahora: "1 hora de revisión",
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
      { rotulo: "Ola 0", titulo: "La comunidad en un lugar", texto: "El brain de Alumni con la memoria del equipo y sus permisos, conectado al CRM, y la organización de eventos como primer circuito.", resultado: "2 circuitos funcionando solos, eventos y CRM, y 70 horas por mes liberadas." },
      { rotulo: "Ola 1", titulo: "Eventos y desarrollo", texto: "Encuestas, informes para la dirección y seguimiento de membresías y aportes, todo cruzado con el CRM.", resultado: "3 circuitos más funcionando solos, encuestas, speakers e informe, y 46 horas por mes liberadas." },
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
      { titulo: "Cada resultado, con su fuente", texto: "Central IA muestra de dónde salió cada número. Si le falta el dato, lo dice." },
      { titulo: "Todo queda registrado", texto: "Qué corrió cada skill, con qué datos y quién lo aprobó, en un registro inalterable." },
      { titulo: "Todo es del IAE", texto: "El conocimiento y los datos quedan a nombre del IAE." },
    ],
  },

  cierre: {
    frase: "Hay comunidad. Ahora también hay *memoria.*",
    cta: { texto: "Charlemos", href: "mailto:matias@innov.as" },
  },
}
