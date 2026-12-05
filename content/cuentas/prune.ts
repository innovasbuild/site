import type { PresentacionCuenta } from "./types"

/**
 * Prüne. En voseo cercano: va para Sebastián Berbech, CEO, compañero de Mati en el máster del IAE. El objetivo es abrir la
 * conversación, sin propuesta formal: Radar, Ola 0 por tiendas y franquicias, Ola 1 online, clientas y países, Ola 2 diseño,
 * producto y operación.
 * Fuentes (consultadas el 2026-12-04):
 * - La Nación, 2024-09-19: fundada en 1999, unas 1.000 personas, unos 80.000 productos de cuero por mes, alrededor de la mitad
 *   de los locales son franquicias. La Nación, 2023-06-29: fábrica familiar de Avellaneda desde los años 70; e-commerce
 *   alrededor del 18% de las ventas.
 * - EY / La Nación "Hacedores que inspiran", 2024-09: presencia en Argentina, Chile, Perú, Colombia, Uruguay y Paraguay.
 * - prune.com.ar, pruneshop.cl y prune.com.pe: Magento, chat de WhatsApp, colecciones SS/AW, cápsulas.
 * - alangidekel.com, 2020-10-22: RFID de proveedores a tiendas, impulsado por Sebastián.
 * - IAE, 2018: Sebastián, CEO de Prüne & Mishka, máster en el IAE en 2008. Su cargo actual no se confirmó en fuentes de 2024 a 2026.
 * No se encontró ERP ni CRM. Mishka (comparte administración con Prüne desde 2016) queda fuera de la página.
 * El número de locales queda fuera: las fuentes no coinciden.
 * Hipótesis para validar con Sebastián: los dolores de "hoy", las decisiones de la tabla y el orden de las olas.
 * Los datos de la consola y de la tabla de lo repetitivo son inventados. Sin nombres de personas.
 */
export const prune: PresentacionCuenta = {
  slug: "prune",
  idioma: "es",
  meta: {
    titulo: "Prüne · Central IA",
    descripcion: "Un solo cerebro para Prüne: del taller a cada tienda, con el mismo criterio en seis países.",
  },
  sistema: "Central IA",
  cuenta: "Prüne",

  portada: {
    eyebrow: "Prüne · Central IA",
    titulo: "27 años haciendo carteras.\nSeis países.\n*Un solo cerebro.*",
    bajada: "Central IA toma el trabajo que se repite en Prüne, del taller a cada tienda, con el criterio de quien más sabe. El equipo aprueba y se queda con lo que pide criterio.",
    pista: "Bajá para ver cómo",
  },

  hoy: {
    titulo: "Prüne sabe muchísimo.\nLo sabe en muchas cabezas.",
    giro: "Y si Prüne tuviera *un solo cerebro*?",
    dolores: [
      "Lo que funciona en Alcorta tarda en llegar a una franquicia del interior o a una tienda en Lima.",
      "Qué modelo se reedita, qué se repone y qué va a outlet lo deciden pocas personas, con un criterio que no está escrito.",
      "La clienta pregunta por WhatsApp, en la tienda y en la web, y cada canal le responde a su manera.",
      "El dato está repartido entre Magento, el RFID, el sistema de las tiendas y las planillas de cada área.",
      "Cada uno usa la IA por su cuenta, y ninguna conoce el criterio de Prüne.",
    ],
  },

  idea: {
    eyebrow: "La idea",
    titulo: "Prüne en el centro.\nCada frente alrededor.",
    bajada: "Magento, el RFID y los sistemas que ya usan siguen en su lugar. Central IA trabaja sobre ellos y sobre lo que sabe la gente de Prüne, y vos decidís qué frente se suma y cuándo.",
    rotuloLobulo: "Frente",
    lobulos: [
      {
        nombre: "Tiendas y franquicias",
        color: "#5CC4B0",
        texto: "Cada local, propio o franquiciado, trabaja con el manual vigente y con lo que ya aprendió la red. El primero en encenderse.",
        nodos: [
          { nombre: "Locales propios", fase: 1 },
          { nombre: "Franquiciados", fase: 1 },
          { nombre: "Vendedoras", fase: 1 },
          { nombre: "Aperturas", fase: 1 },
          { nombre: "Outlet", fase: 1 },
        ],
      },
      {
        nombre: "Online y clientas",
        color: "#D4F36B",
        texto: "La web, WhatsApp y la tienda responden con un mismo criterio, y lo que pregunta cada clienta queda a la vista.",
        nodos: [
          { nombre: "E-commerce", fase: 2 },
          { nombre: "WhatsApp", fase: 2 },
          { nombre: "Atención", fase: 2 },
          { nombre: "Tax Free y turistas", fase: 2 },
        ],
      },
      {
        nombre: "Países",
        color: "#8FB8FF",
        texto: "Cada país arranca con lo que Prüne ya sabe, y lo que aprende vuelve a Buenos Aires.",
        nodos: [
          { nombre: "Chile", fase: 2 },
          { nombre: "Perú", fase: 2 },
          { nombre: "Uruguay", fase: 2 },
          { nombre: "Colombia", fase: 2 },
          { nombre: "Paraguay", fase: 2 },
        ],
      },
      {
        nombre: "Diseño y producto",
        color: "#F2A65A",
        texto: "Lo que se vendió, lo que se devolvió y lo que pidió la clienta, a mano de quien arma la próxima colección.",
        nodos: [
          { nombre: "Colecciones", fase: 3 },
          { nombre: "Cápsulas", fase: 3 },
          { nombre: "Proveedores", fase: 3 },
          { nombre: "El taller", fase: 3 },
        ],
      },
      {
        nombre: "Operación",
        color: "#5CC4B0",
        texto: "Abastecimiento, stock y distribución con el criterio de quien más sabe, a la vista de quien decide.",
        nodos: [
          { nombre: "Abastecimiento", fase: 3 },
          { nombre: "Centro de distribución", fase: 3 },
          { nombre: "Stock y reposición", fase: 3 },
          { nombre: "Administración", fase: 3 },
        ],
      },
    ],
    cierreTitulo: "Cinco frentes.\n*Una sola memoria.*",
    cierreBajada: "Lo que aprende una tienda de Alcorta le sirve a la franquicia de Córdoba, a Santiago y a la próxima colección.",
  },

  beneficios: {
    eyebrow: "Lo que gana Prüne",
    titulo: "Una marca que crece\n*sin perder lo que sabe.*",
    cifras: [
      { valor: 1000, texto: "personas" },
      { valor: 80000, texto: "productos de cuero por mes" },
      { valor: 6, texto: "países" },
    ],
    items: [
      { titulo: "Cada apertura, más rápida", texto: "La tienda o la franquicia nueva arranca con el manual, la inducción y lo que aprendieron las demás." },
      { titulo: "La clienta, con una sola respuesta", texto: "Lo que vale en la tienda vale en la web y en WhatsApp, en los seis países." },
      { titulo: "El criterio, escrito", texto: "Lo que hoy sabe la familia y el equipo de diseño queda en el método de Prüne, aprobado por quien corresponde." },
      { titulo: "Crecer sin sumar gente al mismo ritmo", texto: "Cada tienda, franquicia o país nuevo suma trabajo que ya hacen las skills. El equipo crece por lo que pide criterio, no por lo que se repite." },
    ],
    fuente: "Prüne según La Nación (septiembre de 2024) y EY / La Nación, Hacedores que inspiran (2024).",
  },

  repetitivo: {
    eyebrow: "Lo repetitivo, medido",
    titulo: "Mucho del trabajo de Prüne\n*se repite todas las semanas.*",
    bajada: "Cuando el criterio de quien más sabe queda escrito, el trabajo que se repite lo toma una regla o una skill. El equipo se queda con lo que pide criterio.",
    rotulo: "Ejemplo ilustrativo · datos inventados",
    columnas: ["Tarea", "Por mes", "Horas por mes", "La toma"],
    tipos: { regla: "Una regla", skill: "Una skill", persona: "Una persona" },
    filas: [
      { tarea: "Consultas de stock por WhatsApp", volumen: "2.400", horas: "200", tipo: "skill" },
      { tarea: "Cambios y excepciones en tiendas", volumen: "900", horas: "75", tipo: "regla" },
      { tarea: "Planes de apertura", volumen: "1", horas: "30", tipo: "skill" },
      { tarea: "Propuestas de reposición", volumen: "4", horas: "24", tipo: "skill" },
      { tarea: "Lista de outlet", volumen: "1", horas: "16", tipo: "skill" },
      { tarea: "Qué entra en la próxima colección", volumen: "1", horas: "20", tipo: "persona" },
    ],
    total: "345 horas por mes que el equipo deja de hacer a mano.",
  },

  consola: {
    eyebrow: "Skills en marcha",
    titulo: "El trabajo que se repite,\n*lo hace una skill.*",
    rotulo: "Ejemplo ilustrativo · datos inventados",
    nota: "Probá las cuatro. Lo que sale hacia una clienta o un franquiciado lo aprueba alguien del equipo. Y si alguien necesita algo puntual, le pregunta a Central IA desde la plataforma o desde su asistente.",
    rotulos: { enMarcha: "En marcha", listo: "Listo para revisar", antes: "Antes", ahora: "Ahora" },
    skills: [
      {
        pestana: "Reposición",
        nombre: "Reposición semanal",
        disparador: "Corre los lunes a las 7:00",
        pasos: [
          "Leyó el stock por RFID de cada tienda",
          "Cruzó la venta de las últimas cuatro semanas",
          "Aplicó el criterio de reposición aprobado",
          "Armó el envío de cada tienda desde el centro de distribución",
        ],
        resultado: [
          { texto: "Propuesta de envío para esta semana:" },
          { filas: [["Tiendas con envío", "41 de 48"], ["Unidades", "3.860"], ["Quiebres evitados", "126 modelos que se agotaban antes del jueves"]] },
          { archivo: "Reposición · semana 49" },
          { acciones: { si: "Aprobar el envío", no: "Revisar", hecho: "Envío aprobado. El centro de distribución ya lo tiene para preparar.", descartado: "Queda para revisar con logística." } },
          { fuente: "Fuente: stock por RFID, ventas por tienda y criterio de reposición vigente" },
        ],
        antes: "6 horas por semana",
        ahora: "20 minutos de revisión",
      },
      {
        pestana: "WhatsApp",
        nombre: "Consultas de stock por WhatsApp",
        disparador: "Cuando una clienta escribe por WhatsApp",
        pasos: [
          "Reconoció el modelo que vio en la web",
          "Buscó el stock por RFID en las tiendas de su zona",
          "Aplicó la política de reservas",
          "Redactó la respuesta con el tono de Prüne",
        ],
        resultado: [
          { texto: "La tote negra está disponible:" },
          { filas: [["Unicenter", "2 unidades · reserva por 24 horas"], ["Alto Palermo", "1 unidad"], ["Web", "Envío en 48 horas"]] },
          { acciones: { si: "Enviar la respuesta", no: "Editar", hecho: "Respuesta enviada y reserva cargada en Unicenter.", descartado: "Queda en la bandeja para editar." } },
          { fuente: "Fuente: stock por RFID, catálogo de la web y política de reservas" },
        ],
        antes: "200 horas por mes",
        ahora: "40 horas de revisión",
      },
      {
        pestana: "Outlet",
        nombre: "Lista de outlet",
        disparador: "Al cierre de cada mes",
        pasos: [
          "Midió las semanas en tienda de cada modelo",
          "Calculó la rotación por país",
          "Aplicó las señales de outlet aprobadas",
          "Separó lo que conviene mover entre países",
        ],
        resultado: [
          { texto: "Propuesta de este mes:" },
          { barras: [{ etiqueta: "A outlet", valor: 18, lobulo: 3 }, { etiqueta: "Mover de país", valor: 9, lobulo: 2 }, { etiqueta: "Sigue en tienda", valor: 73, lobulo: 0 }] },
          { archivo: "Outlet · propuesta de diciembre" },
          { acciones: { si: "Aprobar la lista", no: "Revisar", hecho: "Lista aprobada. Las tiendas la reciben con su envío.", descartado: "Queda para la reunión de producto." } },
          { fuente: "Fuente: ventas y stock por país, señales de outlet aprobadas por la dirección" },
        ],
        antes: "16 horas por mes",
        ahora: "1 hora de revisión",
      },
      {
        pestana: "Aperturas",
        nombre: "Plan de apertura",
        disparador: "Cuando se confirma un local nuevo",
        pasos: [
          "Tomó el plan estándar de apertura",
          "Sumó lo aprendido en las últimas aperturas del país",
          "Armó el surtido con lo que más vende en la zona",
          "Preparó la inducción y el aviso a las clientas",
        ],
        resultado: [
          { filas: [["8 semanas antes", "Selección del equipo e inducción en una tienda de Santiago"], ["4 semanas antes", "Surtido con lo que más vende en Chile"], ["Apertura", "Aviso a la base de clientas de la zona"]] },
          { archivo: "Plan de apertura · Chile" },
          { acciones: { si: "Aprobar el plan", no: "Revisar", hecho: "Plan aprobado. Invitaciones y aviso listos para revisar; todavía no se envió nada.", descartado: "Queda para revisar." } },
          { fuente: "Fuente: plan estándar, minutas de las últimas aperturas y ventas por país" },
        ],
        antes: "30 horas por apertura",
        ahora: "3 horas de revisión",
      },
    ],
  },

  procesos: {
    eyebrow: "Decisiones",
    titulo: "Lo que hoy sabe una persona,\nlo sabe *toda Prüne.*",
    bajada: "Muchas decisiones de todos los días se toman con el criterio de quien tiene más experiencia. Central IA lo escucha, la dirección lo aprueba y queda escrito como el método de Prüne. Lo que entra en la regla se resuelve solo. Lo que queda afuera le llega a quien decide, con los antecedentes.",
    rotuloHoy: "Hoy",
    rotuloCon: "Con Central IA",
    items: [
      { titulo: "Qué va a outlet y cuándo", hoy: "Lo decide quien conoce la colección, mirando la venta y el stock de memoria.", con: "Las señales quedan acordadas: semanas en tienda, rotación, talles y país. Central IA propone la lista, y la dirección la aprueba." },
      { titulo: "Qué se repone en cada tienda", hoy: "Cada local pide lo que cree que va a vender, y el centro de distribución reparte lo que hay.", con: "El criterio de reposición queda escrito. Central IA propone el envío de cada tienda con el stock del RFID y la venta de cada una." },
      { titulo: "Qué excepción de cambio se acepta", hoy: "Cada vendedora o franquiciado resuelve según su experiencia, o llama a la oficina.", con: "Las excepciones aprobadas quedan escritas. Lo que entra en ellas se resuelve en la tienda, y el resto le llega a quien decide." },
      { titulo: "Qué modelo se reedita", hoy: "Lo deciden diseño y la familia, con lo que vieron y escucharon en la temporada.", con: "Venta, devoluciones y pedidos de las clientas, de todos los países, en una sola vista para quien arma la colección." },
      { titulo: "Qué se adapta en cada país", hoy: "El surtido y los precios de cada país los ajusta quien lo conoce de cerca.", con: "Lo aprendido en cada país queda escrito. Central IA propone el surtido de la próxima temporada, y el responsable lo revisa." },
    ],
  },

  etapas: {
    eyebrow: "Ola por ola",
    titulo: "Un frente por vez.\n*Vos marcás el ritmo.*",
    rotuloResultado: "Resultado:",
    fases: [
      { rotulo: "Radar", titulo: "Tres o cuatro horas con la dirección", texto: "Recorremos los frentes de Prüne, elegimos por dónde arrancar y armamos el plan a dos años, con datos, skills y herramientas.", resultado: "un plan concreto y la primera ola dimensionada." },
      { rotulo: "Ola 0", titulo: "Tiendas y franquicias", texto: "El manual, la política de cambios y la inducción escritos en el brain, y las consultas de las tiendas como primer circuito.", resultado: "la reposición y los cambios funcionando solos, y 99 horas por mes liberadas." },
      { rotulo: "Ola 1", titulo: "Online, clientas y países", texto: "La web, WhatsApp y la atención con una sola respuesta, y cada país con lo que Prüne ya sabe.", resultado: "las consultas de stock y las aperturas funcionando solas, y 230 horas por mes más." },
      { rotulo: "Ola 2", titulo: "Diseño, producto y operación", texto: "La colección, la reposición y el abastecimiento con el criterio de quien más sabe, a la vista de quien decide.", resultado: "la lista de outlet sola, y diseño con todo el dato a mano para decidir." },
    ],
    nota: "Tres meses por ola, con algo funcionando al final de cada una. Al cierre se decide seguir, reordenar o pausar.",
  },

  control: {
    eyebrow: "Control",
    titulo: "Central IA propone.\n*El equipo decide.*",
    items: [
      { titulo: "Una persona confirma", texto: "Central IA prepara respuestas, propuestas y planes. Lo que sale hacia una clienta o un franquiciado lo aprueba alguien del equipo." },
      { titulo: "Cada uno ve lo suyo", texto: "Permisos por persona, por tienda y por país. Un franquiciado ve lo de su local, y nada más." },
      { titulo: "El criterio lo aprueba quien corresponde", texto: "Lo que entra al método de Prüne lo valida la dirección. Nadie le enseña algo equivocado al cerebro." },
      { titulo: "Datos de las clientas protegidos", texto: "Se tratan según la ley de cada país, con acceso por función." },
      { titulo: "Cada respuesta, con su fuente", texto: "Central IA muestra de dónde salió cada dato. Si le falta, lo dice." },
      { titulo: "Todo queda registrado", texto: "Qué corrió cada skill, con qué datos y quién lo aprobó, en un registro inalterable." },
    ],
  },

  cierre: {
    frase: "Desde 1999 Prüne sabe hacer carteras.\nAhora ese saber tiene *un solo cerebro.*",
    bajada: "Te muestro cómo se vería en Prüne, con un café de por medio.",
    cta: { texto: "Charlemos", href: "mailto:matias@innov.as" },
  },
}
