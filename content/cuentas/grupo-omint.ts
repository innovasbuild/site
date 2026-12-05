import type { PresentacionCuenta } from "./types"

/**
 * Grupo OMINT · División Clínicas. En voseo: va para Diego Martinez, director de la división, con quien se habla así.
 * Estructura, ejes y áreas: perfil profesional de Diego Martinez (consultado el 2026-12-01). La facturación de la
 * división no se publica acá. Los dolores de "hoy" son hipótesis para validar con él. Los datos de la consola de skills
 * y de la tabla de lo repetitivo son inventados, y los financiadores van sin nombre.
 * Los lóbulos son los cuatro ejes de su portafolio: crecimiento rentable, experiencia del paciente, red ambulatoria
 * y organización ágil.
 */
export const grupoOmint: PresentacionCuenta = {
  slug: "grupo-omint",
  idioma: "es",
  meta: {
    titulo: "Grupo OMINT · División Clínicas · Central IA",
    descripcion: "Un solo cerebro para la División Clínicas: tres clínicas, la red ambulatoria y un mismo criterio en cada sede.",
  },
  sistema: "Central IA",
  cuenta: "Grupo OMINT · División Clínicas",

  portada: {
    eyebrow: "Grupo OMINT · División Clínicas · Central IA",
    titulo: "Tres clínicas.\nUna red ambulatoria.\n*Un solo cerebro.*",
    bajada: "Central IA toma el trabajo que se repite en cada sede, con el criterio de la división, y deja al equipo en lo que pide criterio. Con permisos y con una persona que decide.",
    pista: "Bajá para ver cómo",
  },

  hoy: {
    titulo: "La división es una.\nSu memoria, todavía no.",
    giro: "Y si la división tuviera *un solo cerebro*?",
    dolores: [
      "Cada clínica resuelve lo mismo a su manera: lo estandarizado vive en manuales que pocos abren.",
      "Los débitos de los financiadores se descubren tarde y se recuperan a mano.",
      "El tablero del directorio se arma juntando el sistema de gestión, la facturación y las planillas de cada sede.",
      "Lo que sabe un jefe con veinte años en la clínica se va con él.",
      "Cada uno usa la IA por su cuenta, con datos de pacientes adentro.",
    ],
  },

  idea: {
    eyebrow: "La idea",
    titulo: "La división en el centro.\nLos cuatro ejes alrededor.",
    bajada: "Los sistemas de cada clínica siguen en su lugar. Central IA trabaja sobre ellos y sobre todo lo que sabe la gente de la división.",
    rotuloLobulo: "Eje",
    lobulos: [
      {
        nombre: "Crecimiento rentable",
        color: "#5CC4B0",
        texto: "Cada peso facturado, cobrado. Los débitos se ven a tiempo y el pricing se decide con el dato de las tres clínicas.",
        nodos: [
          { nombre: "Facturación", fase: 1 },
          { nombre: "Débitos", fase: 1 },
          { nombre: "Honorarios médicos", fase: 1 },
          { nombre: "Pricing y convenios", fase: 2 },
        ],
      },
      {
        nombre: "Experiencia del paciente",
        color: "#D4F36B",
        texto: "Lo que dice cada paciente llega a quien puede resolverlo, y lo que funciona en una sede se copia en las otras.",
        nodos: [
          { nombre: "Admisión", fase: 2 },
          { nombre: "Reclamos", fase: 2 },
          { nombre: "Calidad", fase: 2 },
          { nombre: "Hotelería", fase: 3 },
        ],
      },
      {
        nombre: "Red ambulatoria",
        color: "#8FB8FF",
        texto: "La demanda de cada centro médico a la vista, para decidir dónde crecer y qué derivar a cada clínica.",
        nodos: [
          { nombre: "Centro Médico Bazterrica", fase: 2 },
          { nombre: "Centro Médico Santa Rita", fase: 2 },
          { nombre: "Odontología", fase: 3 },
          { nombre: "Nuevas sedes", fase: 3 },
        ],
      },
      {
        nombre: "Organización ágil",
        color: "#F2A65A",
        texto: "Un mismo procedimiento en todas las sedes, y el criterio de los que saben escrito para el que llega.",
        nodos: [
          { nombre: "Comité Directivo", fase: 1 },
          { nombre: "Procedimientos", fase: 1 },
          { nombre: "Mantenimiento", fase: 3 },
          { nombre: "Equipos transversales", fase: 3 },
        ],
      },
    ],
    cierreTitulo: "Cuatro ejes.\n*Una sola memoria.*",
    cierreBajada: "Lo que aprende Bazterrica empieza a servirles a Santa Isabel y a Del Sol.",
  },

  comoFunciona: {
    eyebrow: "Cómo funciona",
    titulo: "Los sistemas siguen siendo el registro.\nCentral IA suma *el criterio de la división.*",
    pasos: [
      { rotulo: "Fuentes", titulo: "Lo que ya existe", texto: "El sistema de gestión, la facturación, las liquidaciones de los financiadores, las encuestas y las planillas de cada sede. Todo sigue en su lugar." },
      { rotulo: "Brain", titulo: "La memoria de la división", texto: "Cómo se factura a cada financiador, qué motivos de débito se repiten, cómo se resuelve un reclamo y qué procedimiento vale en las tres clínicas." },
      { rotulo: "Central IA", titulo: "El cerebro", texto: "Corre las skills con todas las fuentes a la vez, muestra de dónde sale cada dato y deja el trabajo listo para que el equipo lo apruebe.", central: true },
      { rotulo: "Equipos", titulo: "Con las herramientas de siempre", texto: "Desde la plataforma o desde el asistente de IA que cada uno ya usa, con los mismos permisos." },
    ],
    nota: "Cada persona ve lo que le corresponde según su función y su sede.",
  },

  repetitivo: {
    eyebrow: "Lo repetitivo, medido",
    titulo: "Lo que se repite en las tres clínicas,\n*medido.*",
    bajada: "Cuando el criterio de la división queda escrito, el trabajo que se repite se hace solo. Lo que pide criterio sigue en manos de quien decide.",
    rotulo: "Ejemplo ilustrativo · datos inventados",
    columnas: ["Tarea", "Por mes", "Horas por mes", "La toma"],
    tipos: { regla: "Una regla", skill: "Una skill", persona: "Una persona" },
    filas: [
      { tarea: "Reclamos de débitos a financiadores", volumen: "1.400 débitos", horas: "180 horas", tipo: "skill" },
      { tarea: "Control de carga antes de facturar", volumen: "9.000 prácticas", horas: "150 horas", tipo: "regla" },
      { tarea: "Respuesta a reclamos de pacientes", volumen: "220 reclamos", horas: "60 horas", tipo: "skill" },
      { tarea: "Tablero del Comité Directivo", volumen: "1 tablero", horas: "40 horas", tipo: "skill" },
      { tarea: "Demanda de la red ambulatoria", volumen: "4 informes", horas: "32 horas", tipo: "skill" },
      { tarea: "Débitos fuera del criterio de cada financiador", volumen: "25 casos", horas: "30 horas", tipo: "persona" },
    ],
    total: "462 horas por mes que la división deja de hacer a mano.",
  },

  beneficios: {
    eyebrow: "Lo que gana la división, y lo que gana el grupo",
    titulo: "Una división que\nfunciona *como una.*",
    cifras: [
      { valor: 3, texto: "clínicas de alta complejidad" },
      { valor: 1850, texto: "personas en la división" },
      { valor: 4, texto: "ejes estratégicos" },
    ],
    items: [
      { titulo: "Margen que hoy se pierde", texto: "Débitos detectados antes de que se apliquen y refacturados con el motivo justo." },
      { titulo: "El directorio, con el dato al día", texto: "El tablero de cada clínica y de la red sale solo, con la fuente de cada número." },
      { titulo: "Un estándar que se cumple", texto: "El procedimiento vigente se aplica igual en las tres sedes, y Central IA avisa cuando una se aparta." },
      { titulo: "Crecer sin sumar gente al mismo ritmo", texto: "Las horas que hoy van a débitos, tableros y reclamos vuelven al equipo. Cada centro nuevo arranca con lo que la red ya aprendió." },
    ],
    fuente: "Estructura de la División Clínicas de Grupo OMINT según el perfil profesional de su director.",
  },

  consola: {
    eyebrow: "Skills en marcha",
    titulo: "El trabajo que se repite,\n*lo hace una skill.*",
    rotulo: "Ejemplo ilustrativo · datos inventados",
    nota: "Lo que sale hacia un financiador o un paciente lo aprueba alguien del equipo. Y si alguien necesita algo puntual, le pregunta a Central IA desde la plataforma o desde su asistente.",
    rotulos: { enMarcha: "En marcha", listo: "Listo para revisar", antes: "Antes", ahora: "Ahora" },
    skills: [
      {
        pestana: "Débitos",
        nombre: "Reclamos de débitos",
        disparador: "Cuando llega la liquidación de un financiador",
        pasos: [
          "Leyó la liquidación de octubre del Financiador A",
          "Separó 318 débitos por motivo y por clínica",
          "Aplicó el criterio de reclamo de ese financiador",
          "Armó 112 reclamos con la documentación de cada caso",
        ],
        resultado: [
          { texto: "Los débitos subieron 38% contra septiembre. Tres motivos explican casi todo:" },
          { filas: [["Falta de autorización previa", "41% · sobre todo en Del Sol"], ["Código de prestación mal cargado", "27% · diagnóstico por imágenes"], ["Documentación incompleta", "19% · internaciones de más de 5 días"]] },
          { texto: "Los dos primeros son recuperables: 112 casos dentro del plazo de refacturación, con el argumento que ya funcionó con este financiador." },
          { acciones: { si: "Aprobar los reclamos", no: "Después", hecho: "112 reclamos aprobados y listos para enviar. Todavía no se envió nada al financiador.", descartado: "Quedan para después." } },
          { fuente: "Fuente: liquidaciones del Financiador A, facturación y procedimiento de débitos de la división" },
        ],
        antes: "180 horas por mes",
        ahora: "8 horas de revisión por mes",
      },
      {
        pestana: "Pacientes",
        nombre: "Respuesta a reclamos de pacientes",
        disparador: "Cuando entra un reclamo",
        pasos: [
          "Leyó el reclamo y el registro de la atención",
          "Lo clasificó por motivo y por sede",
          "Aplicó la política de respuesta de la división",
          "Preparó la respuesta y avisó al jefe de servicio",
        ],
        resultado: [
          { filas: [["Sede", "Del Sol"], ["Motivo", "Información al alta"], ["Política de respuesta", "Entra en la regla"]] },
          { texto: "La respuesta suma el instructivo de egreso que usa Santa Isabel, que bajó un 30% los reclamos por alta." },
          { acciones: { si: "Aprobar la respuesta", no: "Revisar", hecho: "Respuesta aprobada. Todavía no se envió nada al paciente.", descartado: "Queda para revisar con Calidad." } },
          { fuente: "Fuente: registro de reclamos, política de respuesta y procedimiento de alta de Santa Isabel" },
        ],
        antes: "60 horas por mes",
        ahora: "10 horas de revisión por mes",
      },
      {
        pestana: "Red ambulatoria",
        nombre: "Demanda de la red ambulatoria",
        disparador: "Corre los lunes a las 7:00",
        pasos: [
          "Leyó la agenda de la semana de los centros médicos",
          "Cruzó la procedencia de los pacientes con las derivaciones a cada clínica",
          "Comparó con las últimas 4 semanas",
          "Marcó las zonas con demanda sin cubrir",
        ],
        resultado: [
          { texto: "Tres zonas siguen destacando esta semana:" },
          { filas: [["Zona norte · corredor Panamericana", "1 de cada 4 pacientes viaja más de 40 minutos"], ["Zona oeste", "Alta derivación a Bazterrica sin centro cercano"], ["CABA sur", "Demanda de odontología sin cubrir"]] },
          { acciones: { si: "Sumar al tablero del Comité", no: "Ahora no", hecho: "Sumado al tablero del mes, listo para revisar antes del Comité.", descartado: "Queda en el informe semanal." } },
          { fuente: "Fuente: agenda de los centros médicos, derivaciones e internaciones de las clínicas" },
        ],
        antes: "8 horas por semana",
        ahora: "30 minutos de revisión",
      },
      {
        pestana: "Comité Directivo",
        nombre: "Tablero del Comité Directivo",
        disparador: "Al cierre de cada mes",
        pasos: [
          "Juntó el sistema de gestión, la facturación y las encuestas de las tres clínicas",
          "Calculó el avance de cada eje contra el objetivo del mes",
          "Explicó cada desvío con su dato de origen",
          "Armó el tablero de la división",
        ],
        resultado: [
          { barras: [{ etiqueta: "Rentabilidad", valor: 94, lobulo: 0 }, { etiqueta: "Pacientes", valor: 103, lobulo: 1 }, { etiqueta: "Red", valor: 88, lobulo: 2 }, { etiqueta: "Organización", valor: 97, lobulo: 3 }] },
          { archivo: "Tablero mensual · División Clínicas" },
          { acciones: { si: "Enviar al Comité", no: "Revisar", hecho: "Tablero aprobado. Todavía no se envió al Comité.", descartado: "Queda para revisar." } },
          { fuente: "Fuente: sistema de gestión, facturación, encuestas de pacientes y agenda ambulatoria" },
        ],
        antes: "40 horas por mes",
        ahora: "1 hora de revisión",
      },
    ],
  },

  procesos: {
    eyebrow: "Decisiones",
    titulo: "Lo que hoy sabe una persona,\nlo sabe *toda la división.*",
    bajada: "En cada clínica hay decisiones que se toman todos los días con el criterio de quien más sabe. Central IA lo escucha, el Comité Directivo lo aprueba y queda escrito para las tres sedes. Lo que entra en la regla se resuelve solo. Lo que queda afuera le llega a quien decide, con los antecedentes.",
    rotuloHoy: "Hoy",
    rotuloCon: "Con Central IA",
    items: [
      { titulo: "Qué débito se reclama", hoy: "Cuál vale la pena pelear y con qué argumento lo sabe quien lleva años facturándole a cada financiador.", con: "El criterio de cada financiador queda escrito. Central IA separa lo recuperable y arma el reclamo con el argumento que ya funcionó." },
      { titulo: "Cómo se carga una práctica", hoy: "Ante un código dudoso, el facturista consulta al compañero con más oficio.", con: "La regla de carga por práctica y financiador queda escrita. Central IA la revisa antes de facturar y marca lo que generaría un débito." },
      { titulo: "Qué versión del procedimiento vale", hoy: "Cuando dos sedes lo hacen distinto, cada jefe de servicio sigue la suya.", con: "El Comité aprueba una versión para las tres clínicas. Central IA responde con la vigente y avisa cuando una sede se aparta." },
      { titulo: "Cómo se resuelve un reclamo", hoy: "Cada sede define a su manera hasta dónde llega la respuesta y quién la da.", con: "La política de respuesta es una sola. Lo que entra en ella sale con la respuesta lista, y el resto sube a quien decide con los casos anteriores." },
      { titulo: "El criterio de los que más saben", hoy: "Lo que sabe un jefe con veinte años en la clínica lo aprende quien trabaja a su lado.", con: "Su criterio queda escrito en el brain, con su nombre, y les sirve a las tres sedes y al que llega." },
    ],
  },

  etapas: {
    eyebrow: "Etapas",
    titulo: "Cada etapa termina\ncon algo concreto.",
    rotuloResultado: "Resultado:",
    fases: [
      { rotulo: "Radar", titulo: "Primero, el mapa", texto: "Relevamos con cada área qué sistemas usa, dónde está el dato de cada clínica y dónde se pierde más margen.", resultado: "el plan a dos años y la primera ola definida." },
      { rotulo: "Ola 0", titulo: "Facturación y procedimientos", texto: "El brain de la división con sus permisos, conectado a la facturación, y los débitos como primer circuito.", resultado: "2 circuitos funcionando solos, débitos y control de carga, y 330 horas por mes liberadas." },
      { rotulo: "Ola 1", titulo: "Pacientes y red", texto: "Reclamos, calidad y agenda de los centros médicos se suman al cerebro, con el tablero del Comité Directivo.", resultado: "3 circuitos más funcionando solos, con el tablero del Comité incluido, y 132 horas por mes liberadas." },
      { rotulo: "Ola 2", titulo: "De la división al grupo", texto: "Hotelería, mantenimiento y nuevas sedes se suman, y el modelo queda listo para otras unidades del grupo, cada una con sus permisos.", resultado: "la división como la unidad que mostró cómo se adopta IA con gobierno." },
    ],
    nota: "Ilustrativo. El orden de los ejes se define en el Radar.",
  },

  control: {
    eyebrow: "Control",
    titulo: "Central IA propone.\n*El equipo decide.*",
    items: [
      { titulo: "Una persona confirma", texto: "Central IA prepara reclamos, informes y mensajes. Lo que sale hacia un financiador o un paciente lo aprueba alguien del equipo." },
      { titulo: "Datos de salud protegidos", texto: "Los datos de los pacientes se tratan como datos sensibles, según las leyes 25.326 y 26.529, con acceso por función." },
      { titulo: "Cada uno ve lo suyo", texto: "Permisos por persona, por área y por sede, iguales en la plataforma y en el asistente de cada uno." },
      { titulo: "Cada resultado, con su fuente", texto: "Central IA muestra de dónde salió cada número. Si le falta el dato, lo dice." },
      { titulo: "Todo queda registrado", texto: "Qué corrió cada skill, con qué datos y quién lo aprobó, en un registro inalterable." },
      { titulo: "Todo es del grupo", texto: "El conocimiento y los datos quedan a nombre de Grupo OMINT." },
    ],
  },

  cierre: {
    frase: "Hay tres clínicas. Ahora también hay *una sola memoria.*",
    cta: { texto: "Charlemos", href: "mailto:matias@innov.as" },
  },
}
