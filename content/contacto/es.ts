export const hero = {
  eyebrow: "// contacto → primera conversación",
  title: "Empecemos por conversar",
  accent: "conversar",
  subhead: "Déjanos tus datos y te escribimos, o agenda directo una charla de orientación con nuestro equipo.",
}

/** Charla de orientación. La URL de reservas (HubSpot Meetings) está en shared.ts. */
export const orientacion = {
  kicker: "charla de orientación",
  title: "Agenda una charla de orientación",
  lead: "30 minutos, sin costo, con el equipo que después implementa.",
  items: [
    "Repasamos cómo es para una empresa trabajar con IA coordinada y con gobernanza.",
    "Vemos con ejemplos prácticos de tu empresa cómo funcionaría.",
  ],
  cta: "Agendar una charla de orientación",
}

export const formTitle = "Escríbenos"

/** Etiquetas de los campos del formulario. */
export const fields = {
  nombre: "Nombre",
  email: "Email laboral",
  empresa: "Empresa",
  pais: "País",
  tamano: "Cuántas personas son",
  usoIA: "Qué IA usan hoy",
  consulta: "Algo que quieras contarnos antes (opcional)",
  elige: "Elige una opción",
  enviando: "Enviando...",
}

export const tamanos = ["Hasta 50 personas", "50 a 200", "200 a 500", "Más de 500"]
export const usosIA = ["Licencias de ChatGPT", "Licencias de Claude", "Copilot u otra", "Cuentas personales", "Todavía nada"]

/** Mensajes de validación del formulario. El esquema está en index.ts. */
export const formErrors = {
  nombreRequerido: "Ingresa tu nombre.",
  nombreLargo: "El nombre es demasiado largo.",
  emailInvalido: "Ingresa un email válido.",
  emailLargo: "El email es demasiado largo.",
  empresaRequerida: "Ingresa tu empresa.",
  empresaLarga: "El nombre de la empresa es demasiado largo.",
  paisRequerido: "Ingresa tu país.",
  paisLargo: "El país es demasiado largo.",
  opcionRequerida: "Elige una opción.",
  consultaLarga: "El mensaje es demasiado largo.",
}

export const submitNote = "Solo usamos tus datos para coordinar la conversación."
export const directEmailNote = "¿Prefieres escribir por email?"
