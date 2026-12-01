import type { PresentacionCuenta } from "./types"

/**
 * IAE Alumni (IAE Business School). En voseo: va para una persona con la que se habla así.
 * Cifras de la comunidad: iae.edu.ar/alumni (consultado el 2026-12-01). Tamaño del equipo: dato de Mati.
 * Los dolores de "hoy" son hipótesis para validar con el equipo. Los datos de la consola son inventados.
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
      "Los datos de cada alumni viven en el CRM, en planillas y en LinkedIn.",
      "Cada evento arranca de cero: lo que funcionó el año pasado lo recuerda alguien del equipo.",
      "Cinco personas para una comunidad que espera un trato personal.",
      "Para mostrar el impacto del área hay que juntar números de varios lados.",
      "Cada uno usa la IA por su cuenta, con datos de egresados adentro.",
    ],
  },

  idea: {
    eyebrow: "La idea",
    titulo: "Alumni en el centro.\nToda la comunidad alrededor.",
    bajada: "El equipo sigue con sus herramientas. Central IA lee lo que ya existe, lo ordena y lo une.",
    rotuloLobulo: "Frente",
    lobulos: [
      {
        nombre: "Comunidad",
        color: "#5CC4B0",
        texto: "Cada alumni con sus datos al día y la historia completa de su vínculo con el IAE.",
        nodos: [
          { nombre: "Clubes regionales", fase: 1 },
          { nombre: "Reencuentros", fase: 1 },
          { nombre: "Directorio", fase: 1 },
          { nombre: "Datos de contacto", fase: 1 },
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

  beneficios: {
    eyebrow: "Lo que gana Alumni, y lo que gana el IAE",
    titulo: "Una comunidad que el IAE\nve *entera.*",
    cifras: [
      { valor: 21000, prefijo: "+", texto: "alumni en la comunidad" },
      { valor: 55, prefijo: "+", texto: "países" },
      { valor: 17, texto: "clubes regionales" },
    ],
    items: [
      { titulo: "Un equipo de cinco que llega a todos", texto: "Lo repetitivo llega preparado y el equipo dedica su tiempo a la relación con cada alumni." },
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
        pregunta: "Armame la convocatoria al reencuentro de los 25 años del MBA.",
        respuesta: [
          { texto: "Encontré 48 alumni de esa promoción con datos al día. Preparé una invitación para cada uno, con una mención a su club y a su último evento." },
          { filas: [["Con datos al día", "48 alumni"], ["Con mail para actualizar", "6 · los busco por LinkedIn"], ["Vinieron al reencuentro de los 20", "31 alumni"]] },
          { texto: "Las invitaciones esperan la revisión de alguien del equipo." },
          { acciones: { si: "Revisar invitaciones", no: "Después", hecho: "Invitaciones abiertas para revisar. Todavía no salió ninguna.", descartado: "Quedan para después." } },
          { fuente: "Fuente: base de alumni y asistencia a eventos" },
        ],
      },
      {
        pestana: "Club Chile",
        pregunta: "Qué alumni en Chile trabajan en agro?",
        respuesta: [
          { texto: "Hay 14 alumni en Chile vinculados al agro. 5 participan del club de Santiago; estos 3 todavía no:" },
          { filas: [["Gerente comercial", "Agroexportadora · MBA 2009"], ["Directora de operaciones", "Forestal · EMBA 2015"], ["Fundador", "Agtech · PDD 2019"]] },
          { texto: "Los sumo a la invitación del próximo encuentro del club?" },
          { acciones: { si: "Sí, sumarlos", no: "Ahora no", hecho: "Sumados a la lista. La invitación sale cuando el equipo la apruebe.", descartado: "Sin cambios en la lista." } },
          { fuente: "Fuente: directorio de alumni y clubes regionales" },
        ],
      },
      {
        pestana: "Speakers",
        pregunta: "Quién puede hablar en el ciclo de IA de marzo?",
        respuesta: [
          { texto: "Tres alumni con experiencia reciente en IA aplicada y muy buena valoración en eventos anteriores:" },
          { filas: [["Directora de datos", "Banca · EMBA 2012"], ["CTO", "Retail · MBA 2016"], ["Socio", "Consultora · PDD 2018"]] },
          { texto: "Te preparo el mail de invitación para cada uno?" },
          { acciones: { si: "Sí, prepararlos", no: "Después", hecho: "Borradores listos para revisar. Todavía no se envió nada.", descartado: "Quedan para después." } },
          { fuente: "Fuente: directorio, encuestas de eventos y perfiles públicos" },
        ],
      },
      {
        pestana: "Informe del trimestre",
        pregunta: "Armame el informe del trimestre para la dirección.",
        respuesta: [
          { texto: "Listo. Participación, membresías y aportes del trimestre, contra el objetivo:" },
          { barras: [{ etiqueta: "Eventos", valor: 108, lobulo: 1 }, { etiqueta: "Membresías", valor: 96, lobulo: 3 }, { etiqueta: "Aportes", valor: 101, lobulo: 3 }] },
          { archivo: "Informe trimestral · Alumni" },
          { fuente: "Fuente: asistencia a eventos, membresías y desarrollo institucional" },
        ],
      },
    ],
  },

  procesos: {
    eyebrow: "Procesos",
    titulo: "Lo repetitivo\nllega preparado.",
    rotuloHoy: "Hoy",
    rotuloCon: "Con Central IA",
    items: [
      { titulo: "Convocatorias", hoy: "Cada invitación se arma a mano, promoción por promoción.", con: "Llegan los borradores personalizados, listos para revisar." },
      { titulo: "Datos de contacto", hoy: "Se actualizan cuando alguien avisa.", con: "Se revisan de forma continua y cada cambio queda registrado." },
      { titulo: "Informes para la dirección", hoy: "Se arman juntando las planillas de cada evento.", con: "Salen con el último dato, listos para presentar." },
      { titulo: "Membresías", hoy: "Cada vencimiento se sigue en una planilla.", con: "Avisa antes del vencimiento, con el mensaje de renovación ya escrito." },
    ],
  },

  etapas: {
    eyebrow: "Etapas",
    titulo: "Cada etapa termina\ncon algo concreto.",
    rotuloResultado: "Resultado:",
    fases: [
      { rotulo: "Radar", titulo: "Primero, el mapa", texto: "Relevamos con el equipo qué usa cada frente, dónde están los datos de los alumni y por dónde conviene empezar.", resultado: "el plan a dos años y la primera ola definida." },
      { rotulo: "Ola 0", titulo: "La comunidad en un lugar", texto: "El brain de Alumni con permisos para el equipo, los datos de la comunidad ordenados y las convocatorias como primer circuito.", resultado: "convocatorias con borradores listos para revisar." },
      { rotulo: "Ola 1", titulo: "Eventos y desarrollo", texto: "Cada evento suma lo que aprendió el anterior. Informes para la dirección y seguimiento de membresías y aportes.", resultado: "el impacto del área medido contra la línea de base." },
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
