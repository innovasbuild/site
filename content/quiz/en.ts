import { empresa } from "../plan/en.ts"
import type { ContenidoQuiz } from "./types.ts"

export const oferta: ContenidoQuiz["oferta"] = {
  eyebrow: "// AI assessment → AI plan",
  titulo: "Where to start with AI at your company",
  acento: "Where to start",
  bajada: "Answer a few questions and see where you stand in minutes. Then, if you'd like, we'll build your company's plan.",
  llevas: "What's in the plan",
  items: [
    "Three AI opportunities for your company. The first comes from the work that takes your team the most time.",
    "The first 90 days of that first opportunity, month by month.",
    "What you can do this week with your own team, without hiring anyone.",
  ],
  regalo: "It's free and it's yours, whether or not you work with INNOV.AS.",
}

export const recorrido: ContenidoQuiz["recorrido"] = {
  volver: "Back",
  seguir: "Continue",
  verResultado: "See my result",
  avance: (n, total) => `Question ${n} of ${total}`,
}

/** The ids come from lib/quiz.ts. The four dimensions use the plan's answers, so both say the same thing. */
export const preguntas: ContenidoQuiz["preguntas"] = {
  rubro: {
    titulo: "What does your company do?",
    acento: "your company",
    ayuda: "Choose what your company does, not what your customers do.",
    opciones: {
      "servicios-profesionales": "Professional services",
      salud: "Healthcare",
      "industria-manufacturera": "Manufacturing",
      "distribucion-mayorista": "Wholesale distribution",
      "retail-alimenticio": "Food retail",
      seguros: "Insurance",
      "agroindustria-granos": "Agribusiness and grains",
      "credito-fintech": "Lending and fintech",
      logistica: "Logistics and freight",
      construccion: "Construction",
      otro: "Other",
    },
    otra: {
      etiqueta: "What industry are you in?",
      ayuda: "A few words will do. For example: hospitality.",
      error: "Enter your industry in 2 to 80 characters, with no links, @ or the < and > signs.",
    },
  },
  tamano: {
    titulo: "How many people work there?",
    acento: "How many people",
    opciones: { hasta_50: "Up to 50", "50_a_200": "50 to 200", "200_a_500": "200 to 500", mas_de_500: "More than 500" },
  },
  rol: {
    titulo: "What's your role?",
    acento: "your role",
    opciones: {
      dueno_ceo: "Owner or CEO",
      gerencia_general: "General manager",
      direccion_area: "Head of a department",
      otro: "Other",
    },
  },
  uso_ia: {
    titulo: "How does your team use AI today?",
    acento: "today",
    opciones: empresa.dimensiones.uso_ia.respuestas,
  },
  criterio: {
    titulo: "When a difficult case comes up, how does it get resolved?",
    acento: "a difficult case",
    opciones: empresa.dimensiones.criterio.respuestas,
  },
  datos: {
    titulo: "Where is the information you use to make decisions?",
    acento: "the information",
    opciones: empresa.dimensiones.datos.respuestas,
  },
  reglas: {
    titulo: "What rules do you have for using AI with company information?",
    acento: "What rules",
    opciones: empresa.dimensiones.reglas.respuestas,
  },
  tarea: { titulo: "What work takes your team the most time?", acento: "the most time" },
  frecuencia: {
    titulo: "How often do you do it?",
    acento: "How often",
    opciones: {
      diaria: "Every day",
      semanal: "Every week",
      mensual: "Every month",
      cuando_aparece: "Whenever a case comes up",
    },
  },
  freno: {
    titulo: "What has held you back so far?",
    acento: "so far",
    opciones: {
      por_donde_empezar: "Not knowing where to start",
      seguridad: "Data security",
      tiempo: "Not enough time",
      costo: "The cost",
      ya_probamos: "We tried it and it didn't work",
      dudas_equipo: "The team has doubts",
    },
  },
  plazo: {
    titulo: "When would you like to see something up and running?",
    acento: "up and running",
    opciones: {
      "3_meses": "In the next 3 months",
      "3_a_6_meses": "In 3 to 6 months",
      este_ano: "This year",
      explorando: "I'm just exploring",
    },
  },
  decide: {
    titulo: "Who decides whether to go ahead with a project like this?",
    acento: "Who decides",
    opciones: {
      yo: "I do",
      yo_con_socios: "I do, with my partners or the leadership team",
      directorio: "The board",
      otra_persona: "Someone else",
    },
  },
  nota: {
    titulo: "Optional: which everyday decision would you like to stop making yourself?",
    acento: "stop making yourself",
    ayuda: "Up to 500 characters. Please leave out personal information.",
    ayudaSalud: "Don't include any patient information.",
  },
}

/** The level and the dimensions come from content/plan. */
export const resultado: ContenidoQuiz["resultado"] = {
  eyebrow: "// your answers → your result",
  segun: "This is where your company is today, based on what you told us.",
  respuestas: "What you answered",
  industria: "Your industry",
  sinFicha: "Other companies",
}

export const contacto: ContenidoQuiz["contacto"] = {
  titulo: "Leave your details to get the full plan, tailored to your company",
  acento: "the full plan",
  bajada:
    "It has your three opportunities, the first 90 days of the first one, and what you can do this week. We'll email you a link: once you open it, we build the plan.",
  regalo: "It's free and it's yours, whether or not you work with INNOV.AS.",
  campos: {
    nombre: "Name",
    email: "Company email",
    emailAyuda: "It has to be your company email, on the same domain as the website. Personal addresses like Gmail don't work.",
    empresa: "Company",
    web: "Company website",
    webEjemplo: "yourcompany.com",
    webAyuda: "We'll go through your website to understand your company better and tailor the plan even more closely to it.",
    enviar: "Get my AI plan",
    enviando: "Sending...",
  },
  privacidad: {
    texto: "We use your details and your answers to build the plan and for sales follow-up. More in our",
    link: "privacy policy",
    href: "/en/privacy",
  },
}

export const errores: ContenidoQuiz["errores"] = {
  nombreRequerido: "Enter your name.",
  nombreLargo: "The name is too long.",
  nombreSinLinks: "The name can't include links, @ or the < and > signs.",
  emailInvalido: "Enter a valid email address.",
  emailUnico: "Enter a single email address.",
  emailLargo: "The email address is too long.",
  emailGratuito:
    "We need your company email, on the same domain as the website. Personal email addresses don't work for the plan.",
  emailOtroDominio: "We need your company email, on the same domain as the website you entered.",
  empresaRequerida: "Enter your company.",
  empresaLarga: "The company name is too long.",
  empresaSinLinks: "The company name can't include links, @ or the < and > signs.",
  webRequerida: "Enter your company website.",
  webHttp: "The website has to start with http:// or https://.",
  webInvalida: "Check the website address.",
  webLarga: "The website address is too long.",
  notaLarga: "The text is too long: it can be up to 500 characters.",
  revisar: "Check your details and your answers, and try again.",
  generico: "We couldn't send your plan request. Try again in a few minutes or write to us at hola@innov.as.",
}

export const exito = (email: string) => `We've sent an email to ${email}. Open the link and we'll build your plan.`

export const sinJs: ContenidoQuiz["sinJs"] = {
  texto: "The AI assessment needs JavaScript, which is turned off in your browser.",
  link: "Write to us and we'll go through it with you",
  href: "/en/contact",
}

/** Copied from the approved sheets in the brain. "generico" covers every industry that doesn't have its own yet. */
export const fichas: ContenidoQuiz["fichas"] = {
  "servicios-profesionales": {
    linea:
      "Professional firms, consultancies and agencies already use AI to search, summarize and draft. What's often missing is the partners' judgment behind that work.",
    oportunidades: [
      {
        id: "armar-entregables",
        tarea: "Preparing reports and documents for clients",
        resumen:
          "Every document starts from a draft built on the team's past work, so professionals spend their time reviewing and deciding.",
      },
      {
        id: "responder-clientes",
        tarea: "Answering client questions and requests",
        resumen:
          "Every request has an owner and a status, and each reply starts from a draft that's ready to review.",
      },
      {
        id: "resolver-dudas",
        tarea: "Helping the team decide how to handle a case",
        resumen:
          "The team settles everyday doubts using the partners' judgment, and partners focus on the cases that really need them.",
      },
      {
        id: "buscar-antecedentes",
        tarea: "Finding a client's background and history",
        resumen:
          "Anyone on the team can catch up on a client with a single question, even if the person who handled the account is on vacation or has left.",
      },
      {
        id: "armar-propuestas",
        tarea: "Writing proposals and quotes",
        resumen:
          "Proposals go out sooner, with a clear scope and the lessons from similar work built in.",
      },
      {
        id: "ver-rentabilidad",
        tarea: "Tracking hours and profitability by client",
        resumen:
          "You see how each client is doing while the work is under way, in time to discuss scope or reassign the team.",
      },
    ],
  },
  salud: {
    linea:
      "In healthcare, AI already supports physicians and administrative work. What's often missing is a shared set of criteria across every site and department.",
    oportunidades: [
      {
        id: "gestionar-turnos",
        tarea: "Booking and rescheduling appointments",
        resumen:
          "Simple requests are handled with clear rules, and front desk staff have more time for people who need help.",
      },
      {
        id: "responder-pacientes",
        tarea: "Answering questions from patients and members",
        resumen:
          "People get the same answer at any site and through any channel, and the team no longer has to look it up each time.",
      },
      {
        id: "revisar-autorizaciones",
        tarea: "Preparing and reviewing authorization requests",
        resumen:
          "Every request reaches the decision-maker complete, with the relevant rule alongside it.",
      },
      {
        id: "controlar-facturacion",
        tarea: "Checking services before billing",
        resumen:
          "Errors are corrected before the bill is submitted, and the team spends its time on cases with differences.",
      },
      {
        id: "consultar-convenios",
        tarea: "Looking up contracts, rules and procedures",
        resumen:
          "The whole team works from the same version, and new hires can find out how things are done from day one.",
      },
      {
        id: "seguir-indicadores",
        tarea: "Tracking indicators for each site",
        resumen:
          "Management sees what changed at each site in time to act, and every decision has an owner.",
      },
    ],
  },
  "industria-manufacturera": {
    linea:
      "In manufacturing, AI often comes in through sales and administration. What's often missing is the technical judgment of the people who know the product and the plant.",
    oportunidades: [
      {
        id: "cotizar-a-medida",
        tarea: "Quoting custom orders",
        resumen:
          "Every quote starts from similar jobs you've already done, so estimators spend their time on what's new about the request.",
      },
      {
        id: "consultar-criterio-tecnico",
        tarea: "Matching the right product to each use",
        resumen:
          "Sales and the plant settle everyday questions using your experts' judgment, and the experts focus on new cases.",
      },
      {
        id: "responder-homologaciones",
        tarea: "Answering customers' supplier questionnaires",
        resumen:
          "Every questionnaire starts mostly filled in with current answers, and the quality team reviews only what changed.",
      },
      {
        id: "preparar-auditorias",
        tarea: "Preparing for audits and certifications",
        resumen:
          "Records are checked throughout the year, so the team goes into the audit with its file ready.",
      },
      {
        id: "investigar-reclamos",
        tarea: "Tracing a batch after a complaint",
        resumen:
          "The quality team gets the batch history already gathered, so it can focus on finding the cause and answering the customer.",
      },
      {
        id: "controlar-pedidos",
        tarea: "Checking and tracking orders",
        resumen:
          "Differences get settled before production starts, and sales knows where each order stands without calling the plant.",
      },
    ],
  },
  seguros: {
    linea:
      "In insurance, AI often comes in through customer service. Where judgment matters most, in claims and underwriting, the work still depends on a few people with years of experience.",
    oportunidades: [
      {
        id: "preparar-siniestros",
        tarea: "Preparing each claim file",
        resumen:
          "Analysts open a claim with a complete file and spend their time resolving it.",
      },
      {
        id: "aplicar-criterio-siniestros",
        tarea: "Applying your claims criteria to every case",
        resumen:
          "The whole team works with your best adjusters' judgment, and the adjusters focus on the hard cases.",
      },
      {
        id: "cotizar-riesgos-especiales",
        tarea: "Quoting risks outside the standard rates",
        resumen:
          "Underwriters receive the risk already analyzed and a draft proposal, so they can spend their time deciding.",
      },
      {
        id: "atender-productores",
        tarea: "Answering agents and policyholders",
        resumen:
          "Every question gets a prepared answer with the real status, so agents can take better care of their clients.",
      },
      {
        id: "seguir-renovaciones",
        tarea: "Tracking renewals and overdue payments",
        resumen:
          "Every expiration shows up in time to act, and agents reach their clients with a proposal.",
      },
      {
        id: "comparar-coberturas",
        tarea: "Comparing coverage across insurers",
        resumen:
          "The agent gets the comparison ready-made and spends the time advising the client.",
      },
    ],
  },
  "credito-fintech": {
    linea:
      "In lending, models already help score a customer. What often goes unwritten is the judgment behind borderline cases, collections and payment plans.",
    oportunidades: [
      {
        id: "preparar-solicitudes",
        tarea: "Preparing each credit application",
        resumen:
          "Analysts open a complete, organized application and spend their time evaluating it.",
      },
      {
        id: "aplicar-criterio-credito",
        tarea: "Applying your credit criteria to borderline cases",
        resumen:
          "The whole team works with your best analysts' judgment, and those analysts focus on the hard cases.",
      },
      {
        id: "priorizar-cobranzas",
        tarea: "Deciding whom to contact first in collections",
        resumen:
          "Every collector starts the day with the cases worth attention and each customer's history.",
      },
      {
        id: "proponer-planes-pago",
        tarea: "Putting together payment plans",
        resumen:
          "Customers get a proposal that follows your rules, and collectors negotiate with the options in front of them.",
      },
      {
        id: "atender-clientes-credito",
        tarea: "Answering customer questions and complaints",
        resumen:
          "Every customer gets a clear answer, with their loan details and current terms.",
      },
      {
        id: "preparar-informe-cartera",
        tarea: "Preparing the portfolio report",
        resumen:
          "The committee gets the portfolio explained and uses the meeting to decide.",
      },
    ],
  },
  logistica: {
    linea:
      "In logistics, systems already show where each load is. What often goes unwritten is the judgment behind pricing a shipment, handling a disruption and knowing what to tell each customer.",
    oportunidades: [
      {
        id: "cotizar-fletes",
        tarea: "Preparing freight and service quotes",
        resumen:
          "Customers get a complete quote while they're still deciding, and the sales team protects the margin.",
      },
      {
        id: "controlar-documentos-carga",
        tarea: "Checking the documents for each shipment",
        resumen:
          "Mismatches come up before the load leaves, while they're still easy to fix.",
      },
      {
        id: "informar-envios",
        tarea: "Keeping customers informed about their shipments",
        resumen:
          "Customers hear about a delay from you, with a new date and enough time to adjust.",
      },
      {
        id: "resolver-imprevistos",
        tarea: "Handling disruptions with your team's judgment",
        resumen:
          "Whoever is on shift handles the problem with the whole team's experience in view.",
      },
      {
        id: "armar-reclamos-carga",
        tarea: "Building claims for missing or damaged goods",
        resumen:
          "Every claim goes out with its evidence and on time, and the team knows where it stands.",
      },
      {
        id: "revisar-rentabilidad",
        tarea: "Reviewing which trips and customers make money",
        resumen:
          "Leadership sees which lanes and customers to protect, and which ones call for a new conversation about price.",
      },
    ],
  },
  construccion: {
    linea:
      "At a construction company, the drawings and the budget say what to build. What often goes unwritten is the judgment behind pricing a job, choosing a supplier and solving what the drawings didn't anticipate.",
    oportunidades: [
      {
        id: "armar-presupuestos-obra",
        tarea: "Building estimates and bids",
        resumen:
          "Every bid starts from what your past jobs really cost, and your estimator spends their time on price and risk.",
      },
      {
        id: "comparar-cotizaciones-obra",
        tarea: "Comparing supplier and subcontractor quotes",
        resumen:
          "Purchasing sees what each quote includes and what's missing, and chooses with everything in view.",
      },
      {
        id: "preparar-certificados-obra",
        tarea: "Preparing progress billings and change orders",
        resumen:
          "Every billing goes out with its backup, and change orders are in view so you can discuss them.",
      },
      {
        id: "informar-avance-obra",
        tarea: "Reporting progress on each job",
        resumen:
          "Clients, partners and leadership get the job's status without chasing the person running it.",
      },
      {
        id: "resolver-dudas-obra",
        tarea: "Answering jobsite questions with your team's experience",
        resumen:
          "Every job draws on what the previous ones taught you, and questions reach the decision maker better prepared.",
      },
      {
        id: "seguir-costos-obra",
        tarea: "Tracking costs on each job",
        resumen:
          "Overruns show up while the job is still running and there are decisions left to make.",
      },
    ],
  },
  "distribucion-mayorista": {
    linea:
      "At a distributor, the system records orders, stock and customer accounts. What often goes unwritten is the judgment behind which customer to call, who gets credit and how to plan the day's deliveries.",
    oportunidades: [
      {
        id: "cargar-pedidos-clientes",
        tarea: "Entering orders that come in by message or phone",
        resumen:
          "Customers order the way they always have, and your team reviews a finished order instead of retyping it.",
      },
      {
        id: "seguir-compras-clientes",
        tarea: "Spotting customers who are buying less",
        resumen:
          "Each rep knows whom to visit first, with the reason in view and time to do something about it.",
      },
      {
        id: "informar-ventas-marcas",
        tarea: "Preparing sales reports for your suppliers",
        resumen:
          "Each supplier gets its numbers on time, and your team walks into the negotiation knowing what to show.",
      },
      {
        id: "armar-repartos",
        tarea: "Planning each day's deliveries",
        resumen:
          "Deliveries go out by the same rules even when the person who always plans them is away.",
      },
      {
        id: "priorizar-cobranzas",
        tarea: "Prioritizing collections on customer accounts",
        resumen:
          "Collections knows whom to call today and how to approach them, and sales knows where things stand before taking another order.",
      },
      {
        id: "revisar-stock-parado",
        tarea: "Spotting products that stop selling",
        resumen:
          "Slow products show up in time to move them, return them or stop buying them.",
      },
    ],
  },
  "agroindustria-granos": {
    linea:
      "At a grain company, the system records trucks, weights and settlements. What often goes unwritten is the judgment behind what to buy, which lot goes to which destination and which differences to accept.",
    oportunidades: [
      {
        id: "proponer-compra-grano",
        tarea: "Preparing the grain purchase proposal",
        resumen:
          "Your buyer decides with position, quality and commitments in view, and their judgment is written down for everyone else.",
      },
      {
        id: "conciliar-camiones",
        tarea: "Matching the paperwork for each truck",
        resumen:
          "Differences show up the same day, with the details at hand to talk them through with the grower.",
      },
      {
        id: "preparar-informe-mesa",
        tarea: "Putting together the trading desk's daily report",
        resumen:
          "The morning starts with reading the report, and whoever used to build it spends that time thinking.",
      },
      {
        id: "cargar-pedidos-credito",
        tarea: "Entering orders and checking each customer's credit",
        resumen:
          "Each order is entered once, and whoever approves credit sees only the cases that need a decision.",
      },
      {
        id: "unificar-calidad-lotes",
        tarea: "Bringing each lot's quality data into one place",
        resumen:
          "Your quality team answers a complaint with the lot's history in view, and every plant speaks the same language.",
      },
      {
        id: "conciliar-cobranzas-exterior",
        tarea: "Reconciling export payments",
        resumen:
          "Treasury knows what's been paid and what's outstanding, without chasing it between email and paper.",
      },
    ],
  },
  generico: {
    linea:
      "In many companies, people already use AI on their own. What's often missing is a shared way of working, based on the company's own judgment.",
    oportunidades: [
      {
        id: "responder-consultas",
        tarea: "Answering customer questions",
        resumen:
          "Every question has an owner and a prepared answer, and the team handles more with the people it already has.",
      },
      {
        id: "armar-propuestas",
        tarea: "Writing proposals and quotes",
        resumen:
          "Every quote goes out with your company's rules applied, and salespeople spend their time with the customer.",
      },
      {
        id: "preparar-informes",
        tarea: "Preparing reports and documents",
        resumen:
          "Every report starts from a draft with the data already gathered, so whoever signs it can focus on the conclusions.",
      },
      {
        id: "controlar-documentos",
        tarea: "Checking invoices, orders and documents",
        resumen:
          "Differences show up before you pay, bill or ship, and people review only the cases in doubt.",
      },
      {
        id: "resolver-dudas",
        tarea: "Answering the team's internal questions",
        resumen:
          "Anyone can find out how something is done without interrupting anybody, and your most experienced people get time back.",
      },
      {
        id: "seguir-numeros",
        tarea: "Keeping track of business numbers",
        resumen:
          "You see what matters in time to decide, and meetings are about what to do.",
      },
    ],
  },
}
