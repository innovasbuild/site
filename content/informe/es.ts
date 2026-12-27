export const hero = {
  eyebrow: "// informe de oportunidades → por mail",
  title: "Qué oportunidades tiene una empresa como la tuya",
  accent: "como la tuya",
  subhead:
    "Una aproximación inicial, armada con lo que nos cuentes y con lo que dice tu web. Te llega por mail.",
}

/** Tarjeta lateral: qué trae el informe y qué no. */
export const incluye = {
  kicker: "qué incluye",
  title: "Qué vas a recibir",
  items: [
    "Los dolores típicos de tu rubro: dónde se traba el trabajo en empresas como la tuya.",
    "Las tareas que se pueden automatizar, con ejemplos de empresas de tu rubro.",
    "Cómo se vería con Central IA: los criterios de tu empresa, los agentes y las herramientas trabajando juntos.",
  ],
  aclaracion: "Es una primera mirada. El detalle de tu caso lo vemos en una reunión con tu equipo.",
}

export const formTitle = "Pide tu informe"

/** Etiquetas de los campos del formulario. Las opciones de tamaño son las de contacto. */
export const fields = {
  nombre: "Nombre",
  email: "Email de la empresa",
  emailAyuda: "Tiene que ser de tu empresa, del mismo dominio que la web. Los emails personales, como Gmail, no sirven.",
  empresa: "Empresa",
  web: "Web de la empresa",
  webPlaceholder: "tuempresa.com",
  rubro: "Rubro",
  tamano: "Cuántas personas son",
  nota: "¿Qué te gustaría ordenar? (opcional)",
  elige: "Elige una opción",
  enviar: "Pedir mi informe",
  enviando: "Enviando...",
}

/** Nombre visible de cada rubro, por su valor en la plataforma. */
export const rubros = {
  "agroindustria-granos": "Agroindustria y granos",
  "industria-manufacturera": "Industria manufacturera",
  "servicios-profesionales": "Servicios profesionales",
  seguros: "Seguros",
  "distribucion-mayorista": "Distribución mayorista",
  "retail-alimenticio": "Retail alimenticio",
  otro: "Otro",
}

/** Mensajes de validación y de envío. El esquema está en index.ts. */
export const formErrors = {
  nombreRequerido: "Ingresa tu nombre.",
  nombreLargo: "El nombre es demasiado largo.",
  nombreSinLinks: "El nombre no puede llevar links, @ ni los signos < y >.",
  emailInvalido: "Ingresa un email válido.",
  emailUnico: "Ingresa una sola dirección de email.",
  emailLargo: "El email es demasiado largo.",
  emailGratuito:
    "Necesitamos el email de tu empresa, del mismo dominio que la web. Los emails personales no sirven para el informe.",
  emailOtroDominio: "Necesitamos el email de tu empresa, del mismo dominio que la web que cargaste.",
  empresaRequerida: "Ingresa tu empresa.",
  empresaLarga: "El nombre de la empresa es demasiado largo.",
  empresaSinLinks: "El nombre de la empresa no puede llevar links, @ ni los signos < y >.",
  webRequerida: "Ingresa la web de tu empresa.",
  webHttp: "La web tiene que empezar con http:// o https://.",
  webInvalida: "Revisa la dirección de la web.",
  webLarga: "La dirección de la web es demasiado larga.",
  opcionRequerida: "Elige una opción.",
  notaLarga: "El texto es demasiado largo.",
  revisar: "Revisa los datos del formulario y prueba de nuevo.",
  generico: "No pudimos enviar tu pedido. Prueba de nuevo en unos minutos o escríbenos a hola@innov.as.",
}

export const exito = (email: string) => `Te mandamos un mail a ${email}. Abre el link para generar tu informe.`

export const privacidad = {
  texto: "Usamos tus datos para armar el informe y para contactarte con fines comerciales. Más detalle en la",
  link: "política de privacidad",
  href: "/privacidad",
}

/** Página de espera (/informe/generar): el sistema ejecutando tareas de análisis hasta abrir el informe. */
export const generar = {
  eyebrow: "// informe de oportunidades → en marcha",
  title: "Estamos armando tu informe",
  subhead:
    "El sistema está ejecutando tareas de análisis sobre tu web y tu rubro. Cuando termine, el informe se abre solo en esta página.",
  pasos: {
    reading_site: "Leyendo tu web",
    identifying: "Identificando tu rubro",
    matching: "Cruzando con lo que vemos en empresas como la tuya",
    drafting: "Armando las oportunidades",
    validating: "Validando el informe",
  },
  estadoPaso: { hecho: "Listo", actual: "En curso", pendiente: "Pendiente" },
  /** Solo para lectores de pantalla: se anuncia cuando cambia el paso. */
  anuncioPaso: (n: number, total: number, paso: string) => `Paso ${n} de ${total}: ${paso}`,
  listo: "Tu informe está listo. Abriéndolo...",
  avisoMail: "Está tardando más de lo habitual. Puedes cerrar esta página: el informe te llega por mail apenas esté listo.",
  errores: {
    sinLink: "Abre el link del mail en este dispositivo para generar tu informe.",
    // Desde que el canje es idempotente, solo aparece con un token inválido o vencido.
    linkUsado: {
      texto: "Este link ya no es válido. Puede haber vencido: los links duran 72 horas.",
      link: "Pide tu informe de nuevo",
    },
    noDisponible: "No pudimos arrancar tu informe. Prueba de nuevo en unos segundos.",
    // En este caso la plataforma no manda mail: se invita a escribir por contacto.
    fallo: { texto: "No pudimos generar tu informe automático.", link: "Escríbenos y lo vemos juntos." },
  },
  reintentar: "Reintentar",
}
