export const hero = {
  eyebrow: "// informe de oportunidades → por mail",
  title: "Qué oportunidades tiene una empresa como la tuya",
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
  webPlaceholder: "https://tuempresa.com",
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
  texto: "Usamos tus datos solo para armar el informe y conversar sobre él. Más detalle en la",
  link: "política de privacidad",
  href: "/privacidad",
}
