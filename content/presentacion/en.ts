import type { PresentacionCuenta } from "../cuentas/types"

/**
 * /en/ai-central/overview. The AI Central overview we leave in outreach follow-ups. It tells the brain story with
 * the same engine as the per-account presentations, for any company, written as an original English version of
 * the "INNOV.AS · AI Central · Summary" deck. It closes by offering a conversation, for which we build a
 * presentation tailored to the company. Not indexed. The console data is made up and labeled as an example.
 */
export const historia: PresentacionCuenta = {
  slug: "overview",
  idioma: "en",
  meta: {
    titulo: "AI Central · Overview",
    descripcion: "AI is already inside your company. AI Central is where you govern it: one brain for every team.",
  },
  sistema: "AI Central",
  cuenta: "INNOV.AS",

  portada: {
    eyebrow: "INNOV.AS · AI Central",
    titulo: "AI is already\ninside your company.\n*Now it needs order.*",
    bajada: "AI Central brings your company's knowledge, agents, and tools under one permission model, and a team rolls it out wave by wave.",
    pista: "Scroll to see how",
  },

  hoy: {
    titulo: "AI already speeds up each person.\nThe company, not yet.",
    giro: "What if the company learned *as one*?",
    dolores: [
      "What each person learns with their AI stays in their account, and leaves with them.",
      "Everyone teaches their AI what they believe: a procedure or a price list ends up in several versions.",
      "Client data, prices, and salaries go through personal accounts, outside the company's permissions.",
      "The way the company works lives in emails, spreadsheets, and a few people's heads.",
      "Every conversation with an assistant starts from scratch.",
    ],
  },

  idea: {
    eyebrow: "The idea",
    titulo: "The company at the center.\nEvery team around it.",
    bajada: "Each team keeps its systems. AI Central works on top of them and on what your people know, with a brain, agents, and tools under the same permissions.",
    rotuloLobulo: "Team",
    lobulos: [
      {
        nombre: "Sales",
        color: "#5CC4B0",
        texto: "The whole book of business in one place, with your sales judgment written down and the next step for every client.",
        nodos: [
          { nombre: "Clients", fase: 1 },
          { nombre: "CRM", fase: 1 },
          { nombre: "Quotes", fase: 2 },
          { nombre: "After-sales", fase: 2 },
        ],
      },
      {
        nombre: "Operations",
        color: "#D4F36B",
        texto: "Orders, stock, and suppliers in view of whoever needs them, with each team's way of deciding.",
        nodos: [
          { nombre: "Purchasing", fase: 2 },
          { nombre: "Suppliers", fase: 2 },
          { nombre: "Logistics", fase: 3 },
          { nombre: "Quality", fase: 3 },
        ],
      },
      {
        nombre: "Finance",
        color: "#F2A65A",
        texto: "Collections and margins up to date, with the source of every number.",
        nodos: [
          { nombre: "Collections", fase: 2 },
          { nombre: "Billing", fase: 3 },
          { nombre: "Treasury", fase: 3 },
        ],
      },
      {
        nombre: "People",
        color: "#8FB8FF",
        texto: "What each team knows gets written down and helps whoever joins next.",
        nodos: [
          { nombre: "Policies", fase: 1 },
          { nombre: "Onboarding", fase: 1 },
          { nombre: "Training", fase: 3 },
        ],
      },
    ],
    cierreTitulo: "Four teams.\n*One brain.*",
    cierreBajada: "What one team learns starts working for the others.",
  },

  comoFunciona: {
    eyebrow: "Three pieces, one place",
    titulo: "Brain, agents, and tools,\n*under the same permissions.*",
    pasos: [
      { rotulo: "Tools", titulo: "What you already have", texto: "Your ERP, CRM, email, and spreadsheets, connected with the same permission levels. Everything stays where it is." },
      { rotulo: "Brain", titulo: "The company's memory", texto: "Products, clients, procedures, criteria, and decisions. Each team decides who teaches it and what gets written down." },
      { rotulo: "AI Central", titulo: "The brain at work", texto: "It answers from every source at once, shows where each fact comes from, and prepares the work for a person to approve.", central: true },
      { rotulo: "Agents", titulo: "The repetitive work", texto: "AI workers built with each team: inquiries, quotes, documents, reports. An agent never sees more than the person using it." },
    ],
    nota: "Two doors: from the platform, or from the Claude, ChatGPT, Gemini, or Copilot each person already uses, with the same permissions. It starts from the licenses you already pay for.",
  },

  beneficios: {
    eyebrow: "What we propose",
    titulo: "From faster individuals\nto a company *that learns.*",
    items: [
      { titulo: "A brain that grows through its owners", texto: "Each team decides who teaches it and what gets written. There's one version of every rule." },
      { titulo: "Agents by role", texto: "Each person uses the agents assigned to them, with the data they're allowed to see." },
      { titulo: "Everyone keeps their tool", texto: "People keep working from the assistant they already use, now connected to the company." },
      { titulo: "What's learned stays", texto: "When someone leaves, their access is cut and what they added stays in the brain." },
    ],
  },

  consola: {
    eyebrow: "AI Central at work",
    titulo: "Asking is\nthis simple.",
    rotulo: "Illustrative example · made-up data",
    nota: "Try all four examples. Anything that goes out to a client is confirmed by a person.",
    demos: [
      {
        pestana: "This month",
        pregunta: "How is the company doing this month?",
        respuesta: [
          { texto: "The company is very close to this month's target. Sales and Finance are ahead; Operations is furthest behind." },
          { barras: [{ etiqueta: "Sales", valor: 104, lobulo: 0 }, { etiqueta: "Operations", valor: 92, lobulo: 1 }, { etiqueta: "Finance", valor: 101, lobulo: 2 }] },
          { fuente: "Progress against this month's target · Source: company dashboard, yesterday's close" },
        ],
      },
      {
        pestana: "A judgment call",
        pregunta: "A client wants a 15% volume discount. Do we give it?",
        respuesta: [
          { texto: "Under the current sales policy, their tier allows up to 10% without approval. 15% needs sign-off from the sales manager." },
          { filas: [["Policy", "Up to 10% for volume, tier A clients"], ["Precedent", "2 similar orders approved at 12% this year"], ["Margin at 15%", "Below the product line's floor"]] },
          { texto: "Should I draft the request for the sales manager, with the precedents?" },
          { acciones: { si: "Draft the request", no: "Not now", hecho: "Request ready for the sales manager, with the precedents.", descartado: "No changes." } },
          { fuente: "Source: approved sales policy, client history, and price list" },
        ],
      },
      {
        pestana: "Collections",
        pregunta: "Which invoices are due in the next 30 days?",
        respuesta: [
          { texto: "12 invoices are due. I've drafted a reminder for each client." },
          { filas: [["This week", "3 invoices"], ["In 15 days", "4 invoices"], ["In 30 days", "5 invoices"]] },
          { texto: "The drafts are waiting for a person to review them." },
          { acciones: { si: "Review drafts", no: "Later", hecho: "Drafts open for review. Nothing has been sent.", descartado: "Saved for later." } },
          { fuente: "Source: billing system" },
        ],
      },
      {
        pestana: "For leadership",
        pregunta: "Put together this week's summary for leadership.",
        respuesta: [
          { texto: "Done. Sales, collections, the three fastest-growing clients, and the two issues that need a decision." },
          { archivo: "Weekly summary · Leadership" },
          { fuente: "Source: CRM, billing, and this week's meeting notes" },
        ],
      },
    ],
  },

  procesos: {
    eyebrow: "Decisions",
    titulo: "What one person knows today,\n*the whole company knows.*",
    bajada: "Many everyday decisions rely on the judgment of whoever has the most experience. AI Central captures it, leadership approves it, and it becomes the company's written method. What fits the rule gets resolved on its own. What doesn't goes to the person who decides, with the precedents.",
    rotuloHoy: "Today",
    rotuloCon: "With AI Central",
    items: [
      { titulo: "How far a price can drop", hoy: "The sales manager knows, and gets asked case by case.", con: "The discount policy is written down. What fits it is approved automatically; the rest goes to whoever decides, with past cases." },
      { titulo: "What to do with a client who doesn't pay", hoy: "When to push, when to extend, and when to cut credit is decided by whoever knows each client.", con: "The criteria by client type are agreed on. AI Central prepares the matching reminder or payment plan." },
      { titulo: "Which supplier to buy from", hoy: "Whoever knows each supplier's prices, lead times, and problems makes the call.", con: "The purchasing criteria are written down. AI Central checks each offer against them and recommends one, with the reasons." },
      { titulo: "A client changing hands", hoy: "When someone leaves, what they knew about each client is pieced back together by asking around.", con: "Each client has a record of decisions and agreements, and whoever takes over picks up where it left off." },
    ],
  },

  etapas: {
    eyebrow: "How we work",
    titulo: "Every stage ends\nwith something concrete.",
    rotuloResultado: "Result:",
    fases: [
      { rotulo: "Assessment", titulo: "First, the map", texto: "We map how the company works: what each team uses, where its knowledge lives, and where it makes sense to start.", resultado: "a 24-month plan, organized in waves." },
      { rotulo: "Kickoff wave", titulo: "The company brain", texto: "We set up AI Central and build the brain with its permissions and owners, with a first workflow running.", resultado: "the first teams working in AI Central within weeks." },
      { rotulo: "3-month waves", titulo: "One process per wave", texto: "Each wave takes one concrete business process, with agents for the repetitive work, and leaves it running with its metric.", resultado: "less manual work, measured against the baseline." },
      { rotulo: "The whole company", titulo: "The full brain", texto: "The remaining teams and their tools join, under the same permissions. At the end of each wave you decide: keep going, change focus, or stop.", resultado: "the whole company in one brain." },
    ],
    nota: "A senior team with 25 years transforming more than 150 organizations in 14 countries, from the first conversation to day-to-day operations.",
  },

  control: {
    eyebrow: "Governance built in",
    titulo: "AI Central proposes.\n*People decide.*",
    items: [
      { titulo: "A person confirms", texto: "Anything that reaches someone outside, like a client, is approved by a person. Always." },
      { titulo: "Everyone sees their own", texto: "Permissions by folder, person, and role, the same on the platform, in the assistant, and in a chat with an agent." },
      { titulo: "Every action has a level", texto: "Reading runs on its own. Writing to a company system follows the policy the company chooses, and asks for approval by default." },
      { titulo: "Every answer, with its source", texto: "AI Central shows where each number came from. If it's missing the data, it says so." },
      { titulo: "Everything is logged", texto: "Who asked, what they saw, and what was confirmed, with its cost, in a tamper-proof log." },
      { titulo: "Credentials stay apart", texto: "Each system's keys stay out of the model's reach." },
    ],
  },

  cierre: {
    frase: "Every company has its own way of working.\nIts brain is *one of a kind* too.",
    bajada: "Let's set up a conversation. For the meeting, we'll build a presentation like this one, tailored to your company: its teams, its systems, and where it makes sense to start.",
    cta: { texto: "Set up a conversation", href: "/en/contact" },
  },
}
