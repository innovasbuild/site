export const hero = {
  eyebrow: "// opportunity report → by email",
  title: "The opportunities in a company like yours",
  accent: "like yours",
  subhead: "A first take, built from what you tell us and from your website. It arrives by email.",
}

/** Side card: what the report covers and what it doesn't. */
export const incluye = {
  kicker: "what's included",
  title: "What you'll get",
  items: [
    "The pains that are typical in your industry: where work gets stuck in companies like yours.",
    "The tasks that can be automated, with examples from companies in your industry.",
    "What it would look like with AI Central: your company's criteria, its agents and its tools working together.",
  ],
  aclaracion: "It's a first look. We go through the detail of your case in a meeting with your team.",
}

export const formTitle = "Request your report"

/** Form field labels. The company size options come from the contact form. */
export const fields = {
  nombre: "Name",
  email: "Company email",
  emailAyuda: "It has to be your company email, on the same domain as the website. Personal addresses like Gmail don't work.",
  empresa: "Company",
  web: "Company website",
  webPlaceholder: "https://yourcompany.com",
  rubro: "Industry",
  tamano: "How many people are in your company?",
  nota: "What would you like to sort out? (optional)",
  elige: "Choose an option",
  enviar: "Get my report",
  enviando: "Sending...",
}

/** Display name of each industry, keyed by its platform value. */
export const rubros = {
  "agroindustria-granos": "Agribusiness and grains",
  "industria-manufacturera": "Manufacturing",
  "servicios-profesionales": "Professional services",
  seguros: "Insurance",
  "distribucion-mayorista": "Wholesale distribution",
  "retail-alimenticio": "Food retail",
  otro: "Other",
}

/** Validation and submission messages. The schema is in index.ts. */
export const formErrors = {
  nombreRequerido: "Enter your name.",
  nombreLargo: "The name is too long.",
  nombreSinLinks: "The name can't include links, @ or the < and > signs.",
  emailInvalido: "Enter a valid email address.",
  emailUnico: "Enter a single email address.",
  emailLargo: "The email address is too long.",
  emailGratuito:
    "We need your company email, on the same domain as the website. Personal email addresses don't work for the report.",
  emailOtroDominio: "We need your company email, on the same domain as the website you entered.",
  empresaRequerida: "Enter your company.",
  empresaLarga: "The company name is too long.",
  empresaSinLinks: "The company name can't include links, @ or the < and > signs.",
  webRequerida: "Enter your company website.",
  webHttp: "The website has to start with http:// or https://.",
  webInvalida: "Check the website address.",
  webLarga: "The website address is too long.",
  opcionRequerida: "Choose an option.",
  notaLarga: "The text is too long.",
  revisar: "Check the form details and try again.",
  generico: "We couldn't send your request. Try again in a few minutes or write to us at hola@innov.as.",
}

export const exito = (email: string) => `We've sent an email to ${email}. Open the link to generate your report.`

export const privacidad = {
  texto: "We only use your details to put the report together and talk it through with you. More in our",
  link: "privacy policy",
  href: "/en/privacy",
}

/** Waiting page (/en/opportunity-report/generate): the system running analysis tasks until the report opens. */
export const generar = {
  eyebrow: "// opportunity report → in progress",
  title: "We're putting your report together",
  subhead:
    "The system is running analysis tasks on your website and your industry. When it's done, the report opens on this page.",
  pasos: {
    reading_site: "Reading your website",
    identifying: "Identifying your industry",
    matching: "Comparing with what we see in companies like yours",
    drafting: "Drafting the opportunities",
    validating: "Validating the report",
  },
  estadoPaso: { hecho: "Done", actual: "In progress", pendiente: "Pending" },
  /** Screen readers only: announced when the step changes. */
  anuncioPaso: (n: number, total: number, paso: string) => `Step ${n} of ${total}: ${paso}`,
  listo: "Your report is ready. Opening it...",
  avisoMail: "This is taking longer than usual. You can close this page: your report will reach you by email as soon as it's ready.",
  errores: {
    sinLink: "Open the link from the email on this device to generate your report.",
    // Since redemption is idempotent, this only shows up with an invalid or expired token.
    linkUsado: {
      texto: "This link is no longer valid. It may have expired: links last 72 hours.",
      link: "Request your report again",
    },
    noDisponible: "We couldn't start your report. Try again in a few seconds.",
    // The platform sends no email in this case: we invite them to get in touch.
    fallo: { texto: "We couldn't generate your report automatically.", link: "Write to us and we'll go through it together." },
  },
  reintentar: "Try again",
}
