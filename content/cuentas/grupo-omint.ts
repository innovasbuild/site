import type { PresentacionCuenta } from "./types"

/**
 * Grupo OMINT · División Clínicas. En voseo: va para Diego Martinez, director de la división, con quien se habla así.
 * Estructura, ejes y áreas: perfil profesional de Diego Martinez (consultado el 2026-12-01). La facturación de la
 * división no se publica acá. Los dolores de "hoy" son hipótesis para validar con él. Los datos de la consola son
 * inventados y los financiadores van sin nombre.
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
    bajada: "Central IA reúne lo que la división sabe hacer en cada sede y lo convierte en respuestas, con permisos y con una persona que decide.",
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
      { rotulo: "Central IA", titulo: "El cerebro", texto: "Responde con todas las fuentes a la vez, muestra de dónde sale cada dato y prepara el trabajo para que el equipo lo apruebe.", central: true },
      { rotulo: "Equipos", titulo: "Con las herramientas de siempre", texto: "Desde la plataforma o desde el asistente de IA que cada uno ya usa, con los mismos permisos." },
    ],
    nota: "Cada persona ve lo que le corresponde según su función y su sede.",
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
      { titulo: "Un estándar que se cumple", texto: "El procedimiento de la división está a una pregunta de distancia, en cualquier sede y a cualquier hora." },
      { titulo: "Crecer sin empezar de cero", texto: "Cada centro nuevo arranca con lo que la red ya aprendió." },
    ],
    fuente: "Estructura de la División Clínicas de Grupo OMINT según el perfil profesional de su director.",
  },

  consola: {
    eyebrow: "Central IA en acción",
    titulo: "Preguntar es\nasí de simple.",
    rotulo: "Ejemplo ilustrativo · datos inventados",
    nota: "Probá los cuatro ejemplos. Lo que sale hacia un financiador o un paciente lo confirma alguien del equipo.",
    demos: [
      {
        pestana: "Débitos",
        pregunta: "Por qué subieron los débitos del Financiador A en octubre?",
        respuesta: [
          { texto: "Subieron 38% contra septiembre. Casi todo se explica por tres motivos:" },
          { filas: [["Falta de autorización previa", "41% · sobre todo en Del Sol"], ["Código de prestación mal cargado", "27% · prácticas de diagnóstico por imágenes"], ["Documentación incompleta", "19% · internaciones de más de 5 días"]] },
          { texto: "Los dos primeros son recuperables: hay 112 casos dentro del plazo de refacturación. Te preparo los reclamos con la documentación de cada uno?" },
          { acciones: { si: "Preparar los reclamos", no: "Después", hecho: "112 reclamos listos para revisar. Todavía no se envió nada al financiador.", descartado: "Quedan para después." } },
          { fuente: "Fuente: liquidaciones del Financiador A, facturación y procedimiento de débitos de la división" },
        ],
      },
      {
        pestana: "Pacientes",
        pregunta: "Qué se repite en los reclamos de pacientes de este mes, por clínica?",
        respuesta: [
          { texto: "Entraron 214 reclamos. Lo que más se repite en cada sede:" },
          { filas: [["Bazterrica", "Demoras en la admisión de guardia"], ["Santa Isabel", "Turnos de imágenes reprogramados"], ["Del Sol", "Información al alta"]] },
          { texto: "Santa Isabel bajó un 30% los reclamos por alta con un instructivo de egreso que armó en marzo. Te preparo la propuesta para llevarlo a Del Sol?" },
          { acciones: { si: "Preparar la propuesta", no: "Ahora no", hecho: "Propuesta lista para el jefe de Calidad de Del Sol.", descartado: "Sin cambios." } },
          { fuente: "Fuente: registro de reclamos, encuestas de egreso y procedimiento de alta de Santa Isabel" },
        ],
      },
      {
        pestana: "Red ambulatoria",
        pregunta: "Dónde conviene abrir el próximo centro médico?",
        respuesta: [
          { texto: "Crucé la procedencia de los pacientes de los centros actuales con las derivaciones a las clínicas. Tres zonas destacan:" },
          { filas: [["Zona norte · corredor Panamericana", "1 de cada 4 pacientes viaja más de 40 minutos"], ["Zona oeste", "Alta derivación a Bazterrica sin centro cercano"], ["CABA sur", "Demanda de odontología sin cubrir"]] },
          { texto: "Te armo el caso de negocio de la primera, con la demanda estimada y la derivación esperada a cada clínica?" },
          { acciones: { si: "Armar el caso", no: "Después", hecho: "Caso de negocio armado, listo para revisar antes del directorio.", descartado: "Queda para después." } },
          { fuente: "Fuente: agenda de los centros médicos, derivaciones e internaciones de las clínicas" },
        ],
      },
      {
        pestana: "Comité Directivo",
        pregunta: "Armame el tablero del mes para el Comité Directivo.",
        respuesta: [
          { texto: "Listo. Avance de cada eje contra el objetivo del mes:" },
          { barras: [{ etiqueta: "Rentabilidad", valor: 94, lobulo: 0 }, { etiqueta: "Pacientes", valor: 103, lobulo: 1 }, { etiqueta: "Red", valor: 88, lobulo: 2 }, { etiqueta: "Organización", valor: 97, lobulo: 3 }] },
          { archivo: "Tablero mensual · División Clínicas" },
          { fuente: "Fuente: sistema de gestión, facturación, encuestas de pacientes y agenda ambulatoria" },
        ],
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
      { rotulo: "Ola 0", titulo: "Facturación y procedimientos", texto: "El brain de la división con sus permisos, conectado a la facturación, y los débitos como primer circuito.", resultado: "débitos recuperados medidos contra la línea de base." },
      { rotulo: "Ola 1", titulo: "Pacientes y red", texto: "Reclamos, calidad y agenda de los centros médicos se suman al cerebro, con el tablero del Comité Directivo.", resultado: "el tablero mensual de los cuatro ejes, sin armarlo a mano." },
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
      { titulo: "Cada respuesta, con su fuente", texto: "Central IA muestra de dónde salió cada número. Si le falta el dato, lo dice." },
      { titulo: "Todo queda registrado", texto: "Quién preguntó, qué vio y qué se confirmó, en un registro inalterable." },
      { titulo: "Todo es del grupo", texto: "El conocimiento y los datos quedan a nombre de Grupo OMINT." },
    ],
  },

  cierre: {
    frase: "Hay tres clínicas. Ahora también hay *una sola memoria.*",
    cta: { texto: "Charlemos", href: "mailto:matias@innov.as" },
  },
}
