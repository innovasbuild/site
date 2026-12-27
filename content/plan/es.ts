/** Metadata de la página: lleva el nombre de la empresa y va fuera de los buscadores. */
export const meta = (cuenta: string) => ({
  titulo: `Plan de IA para ${cuenta}`,
  descripcion: "Tres oportunidades de IA, los primeros 90 días de la primera y qué puedes hacer esta semana.",
})

export const nuevaPestana = "se abre en otra pestaña"

export const portada = {
  eyebrow: "// tus respuestas → un plan",
  /** El nombre de la empresa va después, en el mismo titular. */
  titulo: "Plan de IA para",
  bajada: "Lo armamos con tus respuestas y con información pública. Es tuyo: puedes usarlo con tu equipo, trabajes con nosotros o no.",
  nivel: "Cómo está tu empresa hoy",
  empieza: "Por dónde empezar",
  verPrimera: "Ver cómo se hace",
}

/** El nivel describe a la empresa según sus respuestas: no es una nota ni se compara con otras. */
export const niveles = {
  por_empezar: { nombre: "Por empezar", texto: "La oportunidad está en elegir bien el primer caso." },
  uso_suelto: { nombre: "Uso suelto", texto: "Ya hay iniciativas. Lo que aprende cada uno todavía no le queda a la empresa." },
  en_orden: { nombre: "En orden", texto: "Ya hay una base. Falta conectarla con el trabajo de todos los días." },
  listos_para_escalar: { nombre: "Listos para escalar", texto: "El criterio y los datos que ya tiene tu empresa permiten sumar casos con velocidad." },
}

export const industria = {
  titulo: "Cómo viene tu industria",
  acento: "tu industria",
  /** Cuando el plan sale con la ficha genérica: no se habla de "tu industria". */
  sinNombre: { kicker: "adopción de IA", titulo: "Cómo viene la adopción de IA", acento: "adopción de IA" },
  hipotesis: "Esto es lo que suele pasar en otras empresas. En la tuya puede ser distinto.",
  adopcion: "Qué está pasando",
  fuente: "Fuente",
  frenos: "Qué suele frenar",
}

export const empresa = {
  kicker: "tu empresa",
  titulo: "Dónde está tu empresa",
  acento: "tu empresa",
  intro: "Lo que nos contaste en cuatro temas, y por qué importa cada uno.",
  respondiste: "Respondiste",
  dimensiones: {
    uso_ia: {
      nombre: "Uso de IA",
      importa: "Muestra si lo que aprende una persona le sirve también al resto.",
      respuestas: ["Todavía no la usamos", "Algunos, por su cuenta", "Con licencias de la empresa", "Conectada a nuestros sistemas"],
    },
    criterio: {
      nombre: "Criterio",
      importa: "Cuando está escrito, lo puede seguir todo el equipo, y también un asistente.",
      respuestas: [
        "Cada uno a su manera",
        "Le preguntamos a quien más sabe",
        "Hay algo escrito, pero se usa poco",
        "Seguimos un criterio escrito y al día",
      ],
    },
    datos: {
      nombre: "Información",
      importa: "Cuanto más a mano está, menos tiempo se va en buscarla y copiarla.",
      respuestas: ["En papel, mails y mensajes", "En planillas", "En sistemas que no se hablan", "En sistemas conectados"],
    },
    reglas: {
      nombre: "Reglas",
      importa: "Dejan claro qué información se puede usar con IA y quién responde por eso.",
      respuestas: ["Ninguna", "Lo hablamos, sin escribirlo", "Hay reglas escritas", "Hay reglas, permisos y registro"],
    },
  },
}

export const oportunidades = {
  kicker: "oportunidades",
  titulo: "Tus tres oportunidades",
  acento: "tres oportunidades",
  intro: "Empieza por la primera. Las otras dos pueden venir después.",
  primera: "Empieza por aquí",
  porque: "Por qué mirarla",
  cambia: "Qué cambia",
}

export const primera = {
  kicker: "la primera",
  titulo: "La primera, a fondo",
  acento: "a fondo",
  hoy: "Hoy",
  conCentral: "Con Central IA",
  criterio: "El criterio que se escribe",
  criterioNota: "Queda en el Brain, la parte de Central IA que guarda cómo decide tu empresa.",
  pasos: "Cómo trabaja, paso a paso",
  aprueba: "Quién aprueba",
  apruebaNota: "La IA prepara. La decisión es de una persona.",
  datos: "Qué información hace falta",
}

export const reunion = {
  texto: "Si quieres ver cómo sería con un caso real de tu empresa, conversemos.",
  boton: "Agendar una reunión",
}

export const meses = {
  kicker: "90 días",
  titulo: "Los primeros 90 días",
  acento: "90 días",
  intro: "Es un punto de partida. Las fechas se ajustan con tu equipo.",
  mes: "Mes",
  queda: "Qué queda funcionando",
}

export const semana = {
  kicker: "esta semana",
  titulo: "Para hacer esta semana",
  acento: "esta semana",
  intro: "Tres acciones que puedes hacer con tu equipo, sin contratar a nadie.",
}

export const cierre = {
  kicker: "lo que falta",
  titulo: "Lo que falta saber",
  acento: "falta saber",
  intro: "Este plan se apoya en tus respuestas y en información pública. Hay cuatro cosas que solo se pueden definir con tu equipo.",
  falta: [
    { titulo: "El orden", texto: "Qué conviene hacer primero cuando se miran todas las áreas juntas." },
    { titulo: "El impacto", texto: "Cuánto tiempo o dinero mueve cada oportunidad, con los números de tu empresa." },
    { titulo: "El esfuerzo", texto: "Qué sistemas hay que conectar y cuánto tiempo le pide a tu gente." },
    { titulo: "El plan a dos años", texto: "Qué se hace en cada etapa y en qué momentos decides si seguir." },
  ],
  frenoRotulo: "Lo que frenó a tu empresa hasta ahora",
  /** Una respuesta por cada opción de la pregunta sobre el freno. */
  frenos: {
    por_donde_empezar: {
      titulo: "No saber por dónde empezar",
      texto: "Ya tienes un punto de partida: la primera oportunidad de este plan. En la reunión vemos si es la indicada para tu empresa o si conviene otra.",
    },
    seguridad: {
      titulo: "La seguridad de los datos",
      texto: "Antes de conectar un sistema se define quién ve cada cosa y qué puede hacer cada asistente. Se empieza con la información que tú elijas, y todo queda registrado.",
    },
    tiempo: {
      titulo: "La falta de tiempo",
      texto: "Se empieza por una sola tarea y con un grupo pequeño. En la reunión vemos cuánto tiempo le pediría a tu gente, antes de que decidas.",
    },
    costo: {
      titulo: "El costo",
      texto: "El primer paso tiene un precio fijo, y cada etapa se cotiza antes de empezar. Al final de cada una decides si sigues.",
    },
    ya_probamos: {
      titulo: "Probaron y no funcionó",
      texto: "Cuéntanos qué probaron y dónde se trabó. Con eso vemos si faltaba información, criterio o alguien a cargo, y si tiene sentido volver a intentarlo.",
    },
    dudas_equipo: {
      titulo: "Las dudas del equipo",
      texto: "Esas dudas ayudan a decidir qué tiene que quedar en manos de una persona. Quienes hacen la tarea escriben el criterio, y alguien del equipo aprueba lo que sale.",
    },
  },
  radar: {
    rotulo: "Radar",
    titulo: "Así se define lo que falta",
    texto: "Son tres a cuatro horas con tu equipo directivo. Te queda un informe con las oportunidades ordenadas y un plan a dos años. El informe es tuyo, sigas con nosotros o no.",
    precio: "USD 1.500",
    precioNota: "Precio fijo. Se bonifica completo si después implementas la primera etapa.",
    invitacion: "Antes, una conversación: repasamos este plan contigo y vemos si el Radar tiene sentido para tu empresa.",
  },
}
