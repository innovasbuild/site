import type { Cta, Vertical } from "../types"
import { primaryCta, quizCta, conversationCtaNote, meetingCtaNote } from "../global/es"
import { imagenes, type Imagen } from "../imagenes/es"

/**
 * Home, diciembre 2026. Pedido: poner el criterio de la empresa al centro. El Brain es la capa donde viven
 * los criterios con los que decide la gente, y los agentes trabajan con ellos. Se reemplazan las
 * abstracciones por ejemplos concretos (cobranza, presupuestos, listas de precios) y se sacan los
 * organismos de la lista de logos.
 */

export const hero = {
  eyebrow: "// consultoría e implementación de IA",
  posterTitle: "La IA que trabaja con el criterio de tu empresa",
  posterAccent: "el criterio",
  supportLine: "Ordenamos los criterios con los que decide tu gente, los conectamos con tus sistemas y los ponemos a trabajar.",
  subhead:
    "Cada día tu gente decide cientos de veces: a qué cliente reclamarle primero, cómo cotizar una obra, qué proveedor elegir. Escribimos esos criterios con quien los aplica, y los agentes dejan el trabajo listo para que una persona lo apruebe.",
  ctaPrimary: primaryCta,
  note: conversationCtaNote,
  rails: [
    { from: "licencias sueltas", to: "IA de toda la empresa", vertical: "company" as Vertical, note: "adopción" },
    { from: "cada uno por su cuenta", to: "permisos por persona", vertical: "company" as Vertical, note: "control" },
  ],
}

/**
 * Manifiesto: se enciende palabra por palabra al entrar en pantalla. Cada frase puede llevar una foto chica
 * incrustada en la línea, después de su texto.
 */
export const manifiesto = {
  kicker: { index: "01", label: "qué hacemos" },
  frases: [
    { texto: "Escribimos cómo decide tu gente, con quien decide.", foto: imagenes.rolesTuLado },
    { texto: "Lo conectamos con tus sistemas, y los agentes hacen el trabajo que se repite.", foto: imagenes.rolesNuestro },
    { texto: "Tu gente aprueba. El criterio queda en la empresa.", foto: imagenes.equipoFondo },
  ] as { texto: string; foto: Imagen }[],
}

export const antesDespues = {
  kicker: { index: "02", label: "dónde estás hoy" },
  posterTitle: "Del criterio de pocos al de toda la empresa",
  posterAccent: "toda la empresa",
  intro:
    "En cada empresa hay personas que saben cómo se hacen las cosas. Ese criterio es su ventaja, y hoy vive en sus cabezas.",
  hoyLabel: "Hoy",
  despuesLabel: "Con INNOV.AS",
  filas: [
    {
      hoy: "La cobranza la sabe una persona. Si se va, se la lleva.",
      despues: "Sus criterios quedan escritos, y quien llega arranca desde ahí.",
    },
    {
      hoy: "Armar un presupuesto lleva días de buscar antecedentes y costos.",
      despues: "Los antecedentes y el borrador quedan listos para revisar.",
    },
    {
      hoy: "Nadie recuerda por qué el directorio decidió lo que decidió.",
      despues: "Cada decisión queda registrada, con quién la tomó y por qué.",
    },
    {
      hoy: "Datos de clientes en cuentas personales de IA.",
      despues: "Todo en un espacio de la empresa, con permisos y registro.",
    },
  ],
}

export const oferta = {
  kicker: { index: "03", label: "lo que contratas" },
  posterTitle: "Tres capas, un responsable",
  posterAccent: "un responsable",
  intro:
    "No es una licencia ni un proyecto suelto. Es la infraestructura, los agentes y el equipo, con una sola relación de punta a punta.",
  cards: [
    {
      etiqueta: "infraestructura",
      titulo: "La base sobre la que se construye todo",
      texto:
        "Central IA, nuestra plataforma, es donde vive el criterio de tu empresa: sus decisiones, sus procesos y quién puede ver y cambiar cada cosa. Conectada al asistente que cada uno ya usa, funciona como la voz de la conciencia de la empresa. Cada agente nuevo trabaja con ese criterio y con las mismas reglas.",
      foto: imagenes.estructura,
      cta: { label: "Conoce Central IA", href: "/central-ia" } as Cta,
    },
    {
      etiqueta: "agentes",
      titulo: "Agentes que toman trabajo",
      texto:
        "Diseñados con tu equipo para tareas concretas: cotizar, revisar legajos, responder, hacer seguimiento. Trabajan con tus sistemas y tu gente aprueba lo importante.",
      foto: imagenes.operacion,
      cta: { label: "Ver ejemplos", href: "#agentes" } as Cta,
    },
    {
      etiqueta: "equipo",
      titulo: "Un equipo que te acompaña",
      texto:
        "Consultores senior que relevan, implementan y operan contigo. Están desde la primera reunión hasta la operación de todos los días.",
      foto: imagenes.taller,
      cta: { label: "Ver servicios", href: "/servicios" } as Cta,
    },
  ],
}

/** Capas que se van encendiendo a medida que avanza el recorrido (de abajo hacia arriba). */
export const capas = [
  "Infraestructura y accesos",
  "Los criterios de la empresa",
  "Primer agente en producción",
  "Agentes en más áreas",
  "Operación y mejora continua",
]

export const recorrido = {
  kicker: { index: "04", label: "cómo trabajamos" },
  posterTitle: "Un proceso, no un proyecto",
  posterAccent: "proceso",
  intro:
    "Cada etapa deja algo funcionando y prepara la siguiente. Tú decides la velocidad. Nosotros estamos en cada paso.",
  capasTitulo: "Lo que ya está funcionando",
  tablistLabel: "Etapas del trabajo",
  estados: { encendida: "funcionando", planeada: "en el plan" },
  entregaLabel: "Qué te llevas",
  equipoLabel: "Quiénes están",
  etapas: [
    {
      nombre: "Primera conversación",
      duracion: "30 minutos",
      texto:
        "Quien conduce la empresa y nuestro equipo. Vemos qué IA ya usan, dónde quedó trabada y qué tendría sentido mover primero.",
      entrega: "Un primer mapa de dónde está tu empresa con la IA.",
      equipo: "Socios de INNOV.AS y quien conduce la empresa.",
      capas: { encendidas: 0, planeadas: 0 },
    },
    {
      nombre: "Radar",
      duracion: "3 a 4 horas",
      texto:
        "Relevamos con tu equipo directivo cómo se reparte el negocio, dónde está el volumen y qué decisiones lo mueven. Ponderamos cada oportunidad por su impacto y por cuánto se repite.",
      entrega: "Un informe con el método relevado, las oportunidades priorizadas y un plan a dos años.",
      equipo: "Tu equipo directivo y nuestros consultores senior.",
      capas: { encendidas: 0, planeadas: 5 },
    },
    {
      nombre: "Ola cero",
      duracion: "3 meses",
      texto:
        "Instalamos la base: Central IA en tu empresa, los accesos de cada persona, el Brain con los criterios de tu empresa y un primer circuito de negocio, elegido en el Radar.",
      entrega: "La infraestructura andando y un primer agente trabajando con tu equipo.",
      equipo: "Un grupo chico de tu área, nuestro perfil de datos y quien construye los agentes.",
      capas: { encendidas: 3, planeadas: 5 },
    },
    {
      nombre: "Olas",
      duracion: "cada 3 meses",
      texto:
        "Cada ola suma un circuito de negocio con sus agentes. Se implementa, se mide y se pasa al siguiente. Entre una ola y otra decides si aceleras, cambias el orden o frenas.",
      entrega: "Un circuito nuevo operando por ola, con su medición.",
      equipo: "Los responsables de cada área y el equipo de INNOV.AS que contrataste.",
      capas: { encendidas: 4, planeadas: 5 },
    },
    {
      nombre: "Operación continua",
      duracion: "siempre",
      texto:
        "Mantenemos el Brain al día, ajustamos los agentes con el uso, cuidamos el costo de cada operación y sumamos lo que cambia en tu empresa.",
      entrega: "IA que mejora con el uso, y un equipo que responde.",
      equipo: "Tu gente en el día a día, con nuestro equipo detrás.",
      capas: { encendidas: 5, planeadas: 5 },
    },
  ],
}

export const agentes = {
  kicker: { index: "05", label: "agentes en el trabajo" },
  posterTitle: "Agentes que toman trabajo",
  posterAccent: "trabajo",
  intro:
    "Cada agente se diseña con tu equipo para una tarea concreta y trabaja con los sistemas que ya usas. Tu gente decide, los agentes ejecutan.",
  agenteLabel: "El agente",
  genteLabel: "Tu gente",
  rubrosLabel: "Rubros",
  rubros: [
    {
      nombre: "Construcción",
      tareas: [
        {
          titulo: "Antecedentes de un pliego",
          agente: "Reúne obras, certificados y costos de antecedentes para el pliego.",
          gente: "Quien presupuesta lo revisa.",
        },
        {
          titulo: "Registros de calidad por obra",
          agente: "Carga cada registro con el mismo formato en todas las obras.",
          gente: "El responsable de calidad lo valida.",
        },
        {
          titulo: "Comparación de cotizaciones",
          agente: "Compara las cotizaciones con los criterios de compra de la empresa.",
          gente: "Compras decide.",
        },
      ],
    },
    {
      nombre: "Industria y distribución",
      tareas: [
        {
          titulo: "Listas de precios",
          agente: "Prepara la lista con los criterios de margen de la empresa.",
          gente: "La dirección la aprueba.",
        },
        {
          titulo: "Pedidos",
          agente: "Toma el pedido que entra por mail o WhatsApp y lo carga.",
          gente: "Ventas confirma las excepciones.",
        },
        {
          titulo: "Seguimiento de clientes",
          agente: "Detecta quién dejó de comprar y prepara el contacto.",
          gente: "El vendedor decide.",
        },
      ],
    },
    {
      nombre: "Salud y servicios",
      tareas: [
        {
          titulo: "Consultas internas",
          agente: "Responde las preguntas frecuentes de sueldos y licencias con los criterios vigentes.",
          gente: "El equipo toma los casos especiales.",
        },
        {
          titulo: "Legajos",
          agente: "Reúne la documentación y la controla contra la política de la empresa.",
          gente: "El responsable aprueba las excepciones.",
        },
        {
          titulo: "Turnos y agenda",
          agente: "Confirma y reprograma con las reglas de la empresa.",
          gente: "Recepción resuelve lo que no encaja.",
        },
      ],
    },
    {
      nombre: "Toda la empresa",
      tareas: [
        {
          titulo: "Cobranzas",
          agente: "Con el estado de cuenta del sistema contable y los criterios de cada cliente, redacta cada gestión.",
          gente: "Administración la aprueba antes de que salga.",
        },
        {
          titulo: "Minutas de dirección",
          agente: "Registra las decisiones y los pendientes de cada reunión.",
          gente: "Cada responsable confirma.",
        },
        {
          titulo: "Altas y bajas",
          agente: "Cuando alguien entra o se va, prepara sus accesos y avisa a cada área.",
          gente: "Recursos humanos lo confirma.",
        },
      ],
    },
  ],
}

export const control = {
  kicker: { index: "06", label: "control" },
  frase: "Tu gente decide, los agentes ejecutan.",
  intro:
    "Las reglas no quedan en un documento: las hace cumplir la infraestructura, igual para todas las personas y todos los agentes, todos los días.",
  foto: imagenes.reunionControl,
  items: [
    { titulo: "Cada uno ve lo suyo", texto: "Los márgenes los ven el dueño y su socio, y nadie más. Los agentes trabajan con los mismos permisos de quien los usa." },
    { titulo: "Los datos son de tu empresa", texto: "Se descargan en archivos legibles cuando quieras, y si cierras la cuenta, se borran." },
    { titulo: "Lo que sale, lo aprueba una persona", texto: "Ningún mail llega a un cliente sin una aprobación." },
    { titulo: "Todo queda registrado", texto: "Cada acción y su costo, en un registro que no se edita." },
  ],
}

export const trayectoria = {
  stats: [
    { value: 25, suffix: "", label: "años", tone: "company" as const },
    { value: 150, suffix: "+", label: "organizaciones", tone: "ink" as const },
    { value: 14, suffix: "", label: "países", tone: "company" as const },
  ],
  logosLabel: "Organizaciones para las que trabajó nuestro equipo",
  logos: [
    "Lenovo",
    "Kimberly-Clark",
    "Pearson Education",
    "McGraw Hill",
    "Despegar.com",
    "Falabella",
    "Google Argentina",
    "Grupo Don Mario",
    "BASF",
  ],
}

export const quienesSomos = {
  kicker: { index: "07", label: "quiénes somos" },
  posterTitle: "Un equipo senior, en tu mesa",
  posterAccent: "en tu mesa",
  body:
    "Somos un equipo senior con 25 años transformando más de 150 organizaciones en 14 países, en consumo masivo, educación, agro, organismos internacionales y sector público. Trabajamos en español y directamente con quien conduce la empresa.",
  body2:
    "Y usamos lo mismo que vendemos: nuestra área comercial trabaja todos los días sobre Central IA, con un agente que investiga, redacta y espera que una persona lo apruebe antes de enviar. En la demo te lo mostramos funcionando.",
  cta: { label: "Conócenos →", href: "/nosotros" } as Cta,
}

export const faqSection = {
  kicker: { index: "08", label: "preguntas frecuentes" },
  posterTitle: "Preguntas",
}

export const finalCta = {
  title: "Hablemos de tu empresa",
  cta: primaryCta,
  secondary: quizCta,
  note: meetingCtaNote,
}

/** Los tres dolores de la versión anterior del home. Los usa components/home-portada.tsx (hoy fuera del home). */
export const dolores = {
  kicker: { index: "01", label: "dónde estás hoy" },
  posterTitle: "IA por todos lados",
  intro:
    "Tu empresa ya usa IA: licencias repartidas, asistentes personales y alguna automatización por área. Funciona, pero cada uno por su lado. El paso que sigue es ordenarla.",
  cards: [
    {
      illustration: "dolorAdopcion",
      title: "La IA quedó en una o dos personas",
      description:
        "Alguien del equipo avanzó mucho con su asistente: tableros, rutinas, criterios. Todo eso vive en su cuenta. El resto sigue arrancando de cero, y si esa persona se va, se lo lleva.",
    },
    {
      illustration: "dolorEscritura",
      title: "La IA aprende de todos, sin filtro",
      description:
        "Cuando cualquiera puede enseñarle a la IA de la empresa, aprende de todo: lo que está bien y lo que no. Hace falta definir quién escribe en cada tema, quién lee y quién aprueba.",
    },
    {
      illustration: "dolorFuga",
      title: "Lo confidencial, en cuentas personales",
      description:
        "Datos de clientes y números de la empresa pasan por cuentas personales de IA. Y cada aplicación hecha adentro tiene su propia base y su propio acceso.",
    },
  ],
  closing: "Los ordenamos con tu equipo.",
  closingAccent: "ordenamos",
} as const
