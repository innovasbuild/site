import type { PresentacionCuenta } from "../cuentas/types"

/**
 * /en/ai-central/overview. The AI Central overview we leave in outreach follow-ups. Since December 2026 it tells
 * the decision-criteria story (as on the home page): the criteria your people decide with, written down with them
 * and put to work by agents. Same engine as the per-account presentations, for any company, written as an original English version of
 * the "INNOV.AS · AI Central · Summary" deck. It closes by offering a conversation, for which we build a
 * presentation tailored to the company. Not indexed. The skills console and the repetitive-work table use made-up
 * data, labeled as an example.
 */
export const historia: PresentacionCuenta = {
  slug: "overview",
  idioma: "en",
  meta: {
    titulo: "AI Central · Overview",
    descripcion: "AI Central puts your company's decision criteria to work: written down with your people, connected to your systems, and applied by agents.",
  },
  sistema: "AI Central",
  cuenta: "INNOV.AS",

  portada: {
    eyebrow: "INNOV.AS · AI Central",
    titulo: "AI that works\nwith your company's\n*decision criteria.*",
    bajada: "We work with your people to write down the criteria they decide with, connect them to the systems you already use, and put them to work in agents. The agents get the work ready, and a person approves it.",
    pista: "Scroll to see how",
  },

  hoy: {
    titulo: "AI already speeds up each person.\n*Each in their own direction.*",
    giro: "What if the whole company decided *by the same criteria*?",
    dolores: [
      "One person asks ChatGPT, another asks Claude, and each comes back with a different answer.",
      "How to quote, collect, or pick a supplier lives in the heads of two or three people.",
      "When one of them leaves, their judgment leaves too.",
      "Client data, prices, and salaries go through personal accounts, outside the company's permissions.",
      "Every conversation with an assistant starts from scratch, without the company's criteria.",
    ],
  },

  idea: {
    eyebrow: "The idea",
    titulo: "Your decision criteria at the center.\nEvery team around them.",
    bajada: "Each team keeps its systems. AI Central works on top of them with the criteria your people write down, and agents apply them under the same permissions.",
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
        texto: "Each team's criteria get written down and help whoever joins next.",
        nodos: [
          { nombre: "Policies", fase: 1 },
          { nombre: "Onboarding", fase: 1 },
          { nombre: "Training", fase: 3 },
        ],
      },
    ],
    cierreTitulo: "Four teams.\n*The same criteria.*",
    cierreBajada: "Each team writes down its criteria, and the whole company can work with them.",
  },

  comoFunciona: {
    eyebrow: "Three pieces, one place",
    titulo: "Criteria, agents, and systems,\n*under the same permissions.*",
    pasos: [
      { rotulo: "Tools", titulo: "What you already have", texto: "Your ERP, CRM, email, and spreadsheets, connected with the same permission levels. Everything stays where it is." },
      { rotulo: "Brain", titulo: "Your decision criteria", texto: "How you quote, how you collect, who you buy from, and the decisions already made. Each team decides who writes them and who approves them." },
      { rotulo: "AI Central", titulo: "The platform", texto: "It runs the agents with your criteria and every source at once, shows where each fact comes from, and gets the work ready for a person to approve.", central: true },
      { rotulo: "Agents", titulo: "The work that repeats", texto: "Built with each team: inquiries, quotes, documents, reports. They start on their own, apply your company's criteria, and leave the result ready to approve. An agent never sees more than the person who approves its work." },
    ],
    nota: "Two doors: from the platform, or from the Claude, ChatGPT, Gemini, or Copilot each person already uses, with the same permissions. It starts from the licenses you already pay for.",
  },

  repetitivo: {
    eyebrow: "Repetitive work, measured",
    titulo: "Every week, the same work.\n*Measured in hours.*",
    bajada: "Every team has tasks that repeat week after week. Once the criteria are written down, an agent does that work and a person reviews it.",
    rotulo: "Illustrative example · made-up data",
    columnas: ["Task", "Per month", "Hours per month", "Handled by"],
    tipos: { regla: "A rule", skill: "An agent", persona: "A person" },
    filas: [
      { tarea: "Entering supplier invoices", volumen: "600 per month", horas: "50 hours", tipo: "skill" },
      { tarea: "Payment reminders", volumen: "300 per month", horas: "40 hours", tipo: "skill" },
      { tarea: "Discount requests", volumen: "120 per month", horas: "30 hours", tipo: "skill" },
      { tarea: "Weekly report for leadership", volumen: "4 per month", horas: "24 hours", tipo: "skill" },
      { tarea: "Setting up new clients in the system", volumen: "80 per month", horas: "16 hours", tipo: "regla" },
      { tarea: "Exceptions for key clients", volumen: "20 per month", horas: "30 hours", tipo: "persona" },
    ],
    total: "160 hours a month your team no longer does by hand.",
  },

  beneficios: {
    eyebrow: "What we propose",
    titulo: "From the judgment of a few\nto *the whole company.*",
    items: [
      { titulo: "One version of every criterion", texto: "Each team decides who writes its criteria and who approves them. Everyone works from the same version." },
      { titulo: "Agents by role", texto: "Each person approves what their team's agents prepare, with the data they're allowed to see." },
      { titulo: "More capacity, not more headcount", texto: "The work that repeats runs on its own, and your team gets hours back for what needs judgment. Operations grow without adding people at the same pace." },
      { titulo: "The judgment stays", texto: "When someone leaves, their access is cut and their criteria stay written down in the brain." },
    ],
  },

  consola: {
    eyebrow: "Agents at work",
    titulo: "The work that repeats,\n*an agent handles it.*",
    rotulo: "Illustrative example · made-up data",
    nota: "Anything that goes outside is approved by a person. And when someone needs something specific, they ask AI Central from the platform or from their assistant.",
    rotulos: { enMarcha: "Running", listo: "Ready for review", antes: "Before", ahora: "Now" },
    skills: [
      {
        pestana: "Collections",
        nombre: "Payment reminders",
        disparador: "Runs Mondays at 7:00 a.m.",
        pasos: [
          "Read the invoices due in the next 30 days",
          "Checked each client's payment history",
          "Applied the collections criteria by client type",
          "Drafted a reminder for each client",
        ],
        resultado: [
          { texto: "12 invoices are due. Each client has a reminder, in the tone their history calls for." },
          { filas: [["This week", "3 invoices"], ["In 15 days", "4 invoices"], ["In 30 days", "5 invoices"]] },
          { acciones: { si: "Review drafts", no: "Later", hecho: "Drafts open for review. Nothing has been sent.", descartado: "Saved for later." } },
          { fuente: "Source: billing system and approved collections criteria" },
        ],
        antes: "10 hours a week",
        ahora: "30 minutes of review",
      },
      {
        pestana: "Discounts",
        nombre: "Discount requests",
        disparador: "When an order with a discount comes in",
        pasos: [
          "Read the order: 15% for volume, tier A client",
          "Pulled the current sales policy",
          "Reviewed the client's precedents",
          "Calculated the margin at the requested discount",
        ],
        resultado: [
          { texto: "15% falls outside the policy: up to 10% is approved automatically. The request for the sales manager is ready, with the precedents." },
          { filas: [["Policy", "Up to 10% for volume, tier A clients"], ["Precedent", "2 similar orders approved at 12% this year"], ["Margin at 15%", "Below the product line's floor"]] },
          { acciones: { si: "Send to the sales manager", no: "Not now", hecho: "Request sent to the sales manager, with the precedents. The client hasn't been answered yet.", descartado: "No changes." } },
          { fuente: "Source: approved sales policy, client history, and price list" },
        ],
        antes: "15 minutes per order",
        ahora: "1 minute of review",
      },
      {
        pestana: "Suppliers",
        nombre: "Entering supplier invoices",
        disparador: "When an invoice reaches the purchasing inbox",
        pasos: [
          "Read the attached invoice",
          "Matched it against the purchase order and delivery note",
          "Found a price difference on one item",
          "Prepared the entry in the ERP",
        ],
        resultado: [
          { texto: "The invoice matches the purchase order, except for one item billed 4% above the agreed price." },
          { filas: [["Purchase order", "PO 2,418, matches"], ["Delivery note", "Received in full"], ["Difference", "1 item, 4% above agreed price"]] },
          { acciones: { si: "Enter and flag for purchasing", no: "Put on hold", hecho: "Invoice entered in the system. The difference is flagged for purchasing.", descartado: "On hold, not entered." } },
          { fuente: "Source: purchasing inbox, purchase orders, and ERP" },
        ],
        antes: "5 minutes per invoice",
        ahora: "30 seconds of review",
      },
      {
        pestana: "For leadership",
        nombre: "Weekly report for leadership",
        disparador: "Runs Fridays at 6:00 p.m.",
        pasos: [
          "Read sales, collections, and each team's progress",
          "Compared the week against this month's target",
          "Flagged the issues that need a decision",
          "Put the report together",
        ],
        resultado: [
          { texto: "The company is very close to this month's target. Sales and Finance are ahead; Operations is furthest behind. Two issues need a decision." },
          { barras: [{ etiqueta: "Sales", valor: 104, lobulo: 0 }, { etiqueta: "Operations", valor: 92, lobulo: 1 }, { etiqueta: "Finance", valor: 101, lobulo: 2 }] },
          { archivo: "Weekly report · Leadership" },
          { acciones: { si: "Send to leadership", no: "Review first", hecho: "Report sent to leadership.", descartado: "Left open for review." } },
          { fuente: "Progress against this month's target · Source: CRM, billing, and company dashboard" },
        ],
        antes: "6 hours a week",
        ahora: "20 minutes of review",
      },
    ],
  },

  procesos: {
    eyebrow: "Decision criteria",
    titulo: "One person's judgment,\n*the whole company's criteria.*",
    bajada: "Many everyday decisions rely on the judgment of whoever has the most experience. We write it down with the person who applies it, leadership approves it, and it becomes the company's criteria. What fits the rule gets resolved on its own. What doesn't goes to the person who decides, with the precedents.",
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
      { rotulo: "Assessment", titulo: "First, the map", texto: "We map how the company decides: what criteria each team uses, where its data lives, and where it makes sense to start.", resultado: "a 24-month plan, organized in waves." },
      { rotulo: "Kickoff wave", titulo: "The first criteria", texto: "We set up AI Central and build the brain with the first criteria, their permissions, and their owners, with a first workflow running.", resultado: "the first teams working in AI Central and a first workflow running on its own within weeks." },
      { rotulo: "3-month waves", titulo: "One process per wave", texto: "Each wave takes one concrete business process, with agents for the repetitive work, and leaves it running with its metric.", resultado: "workflows running on their own and hours freed up, measured against the baseline. In the example, 4 agents and 144 hours a month." },
      { rotulo: "The whole company", titulo: "The whole company", texto: "The remaining teams and their systems join, under the same permissions. A mid-size company joins all at once; a large one goes stage by stage or department by department. At the end of each wave you decide: keep going, change focus, or stop.", resultado: "the whole company deciding by the same criteria." },
    ],
    nota: "A senior team with 25 years transforming more than 150 organizations in 14 countries, from the first conversation to day-to-day operations.",
  },

  control: {
    eyebrow: "Governance built in",
    titulo: "AI Central proposes.\n*People decide.*",
    items: [
      { titulo: "A person confirms", texto: "Anything that reaches someone outside, like a client, is approved by a person. Always." },
      { titulo: "Everyone sees their own", texto: "Permissions by folder, person, and role, the same on the platform, in the assistant, and in every agent." },
      { titulo: "Every action has a level", texto: "Reading runs on its own. Writing to a company system follows the policy the company chooses, and asks for approval by default." },
      { titulo: "Every result, with its source", texto: "AI Central shows where each number came from. If it's missing the data, it says so." },
      { titulo: "Everything is logged", texto: "What each agent did, with which data, who approved it, and what it cost, in a tamper-proof log." },
      { titulo: "Credentials stay apart", texto: "Each system's keys stay out of the model's reach." },
    ],
  },

  cierre: {
    frase: "Every company decides its own way.\nIts AI should *decide the same way.*",
    bajada: "Let's set up a conversation. For the meeting, we'll build a presentation like this one, tailored to your company: its teams, its systems, and where it makes sense to start.",
    cta: { texto: "Set up a conversation", href: "/en/contact" },
  },
}
