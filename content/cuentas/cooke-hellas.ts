import type { PresentacionCuenta } from "./types"

/**
 * Cooke Hellas. In English: for Eugenio Meschini, CEO, to share with his directors and with Cooke corporate.
 * Reinout Verhelst runs sales, logistics and IT and reports to Eugenio.
 * Aligned with the proposal "INNOV.AS - Cooke Hellas - Program by areas", version 2026-11-24, and with the brief
 * "INNOV.AS - Cooke Hellas - Content for the Central AI account page" (Drive, 2026-12-03). Served from the English
 * version of the site (/en/ai-central/overview/cooke-hellas), so the product is "AI Central", as on the rest of the
 * English site. Management is not an area: it is the front that starts in week 1 inside every area. No prices and no
 * other clients named: the reference case is "a large healthcare group". Prices and the order of areas after Area 1
 * stay for the conversation.
 * Sources:
 * - Meeting of 2026-11-12 (Eugenio Meschini, Reinout Verhelst, Marcos Botta, Matías O'Keefe; Gemini notes and
 *   transcript): about 50,000 tonnes a year, EUR 350 million turnover, daily shipments to 30 countries; three companies
 *   brought together five or six years ago; 15 people and 70 spreadsheets matching fish on the water with demand;
 *   ERP Navision / Business Central, Salesforce, Power BI over a data warehouse, AquaManager.
 * - Proposal of 2026-11-24: Europe's largest producer of sea bream and sea bass; about 1,800 people (to confirm);
 *   Nireus, Selonda, Andromeda and Perseus; Area 1 proposed: sales, logistics and IT; Area 2: farms and hatcheries.
 * Hypotheses to validate with Eugenio: the pains in "today", the decisions table and the order of areas.
 * Console data is made up. No names of Cooke Hellas people on the page.
 */
export const cookeHellas: PresentacionCuenta = {
  slug: "cooke-hellas",
  idioma: "en",
  meta: {
    titulo: "Cooke Hellas · AI Central",
    descripcion: "One brain for Cooke Hellas: four companies, one standard, opened area by area with management in control.",
  },
  sistema: "AI Central",
  cuenta: "Cooke Hellas",

  portada: {
    eyebrow: "Cooke Hellas · AI Central",
    titulo: "One brain\nfor *Cooke Hellas.*",
    bajada: "Four companies, one standard, opened area by area with management in control.",
    pista: "Scroll to see how",
  },

  hoy: {
    titulo: "One company, built from four.\nIts know-how, still in pieces.",
    giro: "What if Cooke Hellas worked from *one brain*?",
    dolores: [
      "Procedures, structures and criteria from Nireus, Selonda, Andromeda and Perseus still coexist inside one company.",
      "Key criteria live in people across hatcheries, feed mills, farms and processing plants, and leave with them.",
      "Repetitive work has no measured volume or monthly time, so there is no data to decide on structure.",
      "Management lacks one view, area by area, of where each area can be optimized and resized.",
      "Daily shipments to 30 countries depend on documents and checks that each team runs its own way.",
    ],
  },

  idea: {
    eyebrow: "The idea",
    titulo: "Cooke Hellas at the center.\nEvery area around it.",
    bajada: "Business Central, Salesforce, the data warehouse and AquaManager stay where they are. AI Central works on top of them and on what your people know. Management decides which area joins and when, and in each one it works with its own brain from the first week.",
    rotuloLobulo: "Area",
    lobulos: [
      {
        nombre: "Sales, logistics and IT",
        color: "#5CC4B0",
        texto: "The first area to open: orders, daily shipments and customer documents under one standard per destination.",
        nodos: [
          { nombre: "Orders", fase: 1 },
          { nombre: "Daily shipments", fase: 1 },
          { nombre: "Customer documents", fase: 1 },
          { nombre: "Logistics partners", fase: 1 },
          { nombre: "Identity and access", fase: 1 },
        ],
      },
      {
        nombre: "Farms and hatcheries",
        color: "#D4F36B",
        texto: "Site by site: what works at one farm reaches all of them, with one Cooke Hellas standard instead of four.",
        nodos: [
          { nombre: "Hatchery protocols", fase: 2 },
          { nombre: "Farm operations", fase: 2 },
          { nombre: "Site standards", fase: 2 },
          { nombre: "Feeding plans", fase: 2 },
        ],
      },
      {
        nombre: "Fish health, quality and certification",
        color: "#8FB8FF",
        texto: "Health checks, quality controls and certifications written once, current, and ready for every audit.",
        nodos: [
          { nombre: "Fish health", fase: 3 },
          { nombre: "Quality checks", fase: 3 },
          { nombre: "Certifications", fase: 3 },
          { nombre: "Audits", fase: 3 },
        ],
      },
      {
        nombre: "Processing",
        color: "#F2A65A",
        texto: "Processing plants with their planning and yields in view of whoever decides.",
        nodos: [
          { nombre: "Processing plants", fase: 3 },
          { nombre: "Production planning", fase: 3 },
          { nombre: "Yields", fase: 3 },
        ],
      },
      {
        nombre: "People",
        color: "#D4F36B",
        texto: "Roles, policies and onboarding under one standard, so whoever joins learns how Cooke Hellas works.",
        nodos: [
          { nombre: "Roles", fase: 3 },
          { nombre: "Policies", fase: 3 },
          { nombre: "Onboarding", fase: 3 },
        ],
      },
      {
        nombre: "Finance",
        color: "#8FB8FF",
        texto: "Production cost and profitability by SKU, with the source of every figure, and the reporting to the group.",
        nodos: [
          { nombre: "Production cost", fase: 3 },
          { nombre: "Profitability by SKU", fase: 3 },
          { nombre: "Group reporting", fase: 3 },
        ],
      },
    ],
    cierreTitulo: "Six areas.\n*One brain.*",
    cierreBajada: "What one site learns starts working for every other site, and for whoever joins next.",
  },

  comoFunciona: {
    eyebrow: "How an area opens",
    titulo: "Three months per area,\n*with management amplified from week 1.*",
    pasos: [
      { rotulo: "Weeks 1 and 2", titulo: "Management, amplified", texto: "The front that starts every area. Governance, permissions by role and approval levels, and from week 1 the program sponsor and the area head work with their own brain, assistant and dashboard, and approve what is published.", central: true },
      { rotulo: "Weeks 1 to 4", titulo: "The area, listened to", texto: "Short interviews with people at every level, with no extra tasks for them: how the work is really done, what repeats, and the practices that work best." },
      { rotulo: "Weeks 3 to 9", titulo: "The method, written", texto: "With managers and team leads, the area's method is written and approved, with its process owners. Then the redesign feedback, with the target structure." },
      { rotulo: "Weeks 8 to 12", titulo: "Quick win", texto: "The repetitive circuit with the highest volume, run by agents inside the process, with its metric before and after." },
    ],
    nota: "Everything is followed on the control dashboard, with a review every two weeks. At the close of each area, management decides: continue, reorder or pause. It is the same program a large healthcare group runs today, area after area.",
  },

  beneficios: {
    eyebrow: "What management gains",
    titulo: "A consistent change across Cooke Hellas\n*within a year.*",
    cifras: [
      { valor: 50000, texto: "tonnes of sea bream and sea bass a year" },
      { valor: 30, texto: "countries with daily shipments" },
      { valor: 350, prefijo: "EUR ", sufijo: "M", texto: "annual turnover" },
    ],
    items: [
      { titulo: "One standard instead of four", texto: "Procedures, criteria, roles and owners written once per area, and every answer given with the current version." },
      { titulo: "Structure decided with data", texto: "The repetitive work of each area, with its volume and monthly hours, and the capacity it frees up. Decisions about the teams stay with Cooke Hellas." },
      { titulo: "Know-how that stays", texto: "When people change roles or leave, what they knew is already in the brain, approved by management." },
      { titulo: "Before refilling a position", texto: "The process shows which part of the work agents can take, so each opening is covered with the area's real needs in view." },
    ],
    fuente: "Cooke Hellas figures shared by management, November 2026.",
  },

  consola: {
    eyebrow: "AI Central at work",
    titulo: "Asking is\nthis simple.",
    rotulo: "Illustrative example · made-up data",
    nota: "Try all four examples. Anything that goes out to a customer is approved by a person on the team.",
    demos: [
      {
        pestana: "Shipment check",
        pregunta: "Is the documentation for today's shipment to Italy complete?",
        respuesta: [
          { texto: "I checked each document against the Cooke Hellas standard for Italy. One is missing:" },
          { filas: [["Commercial invoice", "Ready"], ["Health certificate", "Ready, issued this morning"], ["Packing list", "Ready"], ["Catch certificate", "Missing for 2 of 14 pallets"]] },
          { texto: "Should I prepare the request to the processing plant for the two missing certificates?" },
          { acciones: { si: "Prepare the request", no: "Not now", hecho: "Request ready for review. Nothing goes to the customer until a person approves.", descartado: "No changes." } },
          { fuente: "Source: shipping checklist for Italy, approved by logistics, and today's order in Business Central" },
        ],
      },
      {
        pestana: "Current procedure",
        pregunta: "Which grading procedure applies at the Selonda site?",
        respuesta: [
          { texto: "The current Cooke Hellas grading procedure applies at every site, Selonda's included." },
          { filas: [["Version", "Cooke Hellas grading standard v3"], ["Process owner", "Head of farm operations"], ["Approved", "October 2026"], ["Replaces", "The former Selonda grading procedure"]] },
          { archivo: "Grading procedure · Cooke Hellas standard" },
          { fuente: "Source: farm operations folder in the brain, approved by management" },
        ],
      },
      {
        pestana: "Weekly brief",
        pregunta: "Put together this week's brief for management.",
        respuesta: [
          { texto: "Done. Sales, logistics and IT is in week 9. Progress on each front:" },
          { barras: [{ etiqueta: "Listening", valor: 100, lobulo: 0 }, { etiqueta: "Method", valor: 85, lobulo: 0 }, { etiqueta: "Redesign", valor: 60, lobulo: 0 }, { etiqueta: "Quick win", valor: 30, lobulo: 0 }] },
          { texto: "Two decisions wait for management: the export checklist for two new destinations, and when farms and hatcheries open." },
          { archivo: "Weekly brief · Management" },
          { fuente: "Source: control dashboard, the area's brain and AI Central active users" },
        ],
      },
      {
        pestana: "Repetitive work",
        pregunta: "Which tasks repeat most in logistics?",
        respuesta: [
          { texto: "These are the top tasks, with their monthly volume and the hours they take:" },
          { filas: [["Shipping document checks", "620 a month · 150 hours · an agent, with approval"], ["Customer shipment updates", "900 a month · 110 hours · an agent, with approval"], ["Booking with logistics partners", "240 a month · 60 hours · a rule covers most cases"]] },
          { texto: "Document checks are the highest-volume circuit. Should I set them up as the quick win, with the baseline to measure before and after?" },
          { acciones: { si: "Set up the quick win", no: "Later", hecho: "Quick win proposed, ready for the next review with the program sponsor.", descartado: "Saved for later." } },
          { fuente: "Source: listening interviews, shipping records and the logistics inbox" },
        ],
      },
    ],
  },

  procesos: {
    eyebrow: "Decisions",
    titulo: "What one person knows today,\n*all of Cooke Hellas knows.*",
    bajada: "We listen to the area, management approves, the criteria are written, and what repeats runs on its own. What falls outside the rule reaches the person who decides, with the background. Each decision written and approved adds to the written method indicator on the dashboard.",
    rotuloHoy: "Today",
    rotuloCon: "With AI Central",
    items: [
      { titulo: "Which procedure applies at each site", hoy: "It depends on which legacy company the site came from, and on who you ask.", con: "One Cooke Hellas standard per area, written once, and every answer comes with the current version." },
      { titulo: "Whether a shipment is ready to leave", hoy: "Each team checks documents its own way, in emails and spreadsheets.", con: "The checklist per destination is written and the agent verifies it. Only the exceptions reach a person." },
      { titulo: "Where an area can free up capacity", hoy: "An opinion, without volume or time measured.", con: "The repetitive work is measured and the target structure is proposed with data, for management to decide." },
      { titulo: "Whether to refill an open position", hoy: "The position is refilled as it was.", con: "Before refilling it, the process shows which part of the work agents can take." },
    ],
  },

  etapas: {
    eyebrow: "Area by area",
    titulo: "One year, area by area.\n*Management sets the pace.*",
    rotuloResultado: "Result:",
    fases: [
      { rotulo: "Method Map", titulo: "First, the map", texto: "A diagnosis of the area before it opens: how it works, what repeats and where to start. Included in every setup.", resultado: "the scope and the acceptance criteria, agreed before the work starts." },
      { rotulo: "Area 1", titulo: "Sales, logistics and IT", texto: "Proposed as the first area, and chosen by management: management amplified from week one, the whole area listened to, the method written and approved, the redesign feedback and a quick win.", resultado: "the area working in AI Central, measured before and after." },
      { rotulo: "Area 2", titulo: "Farms and hatcheries, site by site", texto: "A very large area, opened in several teams. Each site joins with the standard the others already wrote.", resultado: "one standard for every site, with its own quick win." },
      { rotulo: "Following areas", titulo: "In the order management decides", texto: "Fish health, quality and certification, processing, people and finance: one at a time, or several in parallel.", resultado: "the whole of Cooke Hellas in one brain, on one dashboard." },
    ],
    nota: "The goal: a consistent change across Cooke Hellas within a year, with management setting the pace. Three months per area, and at each close management decides: continue, reorder or pause.",
  },

  control: {
    eyebrow: "Governance built in",
    titulo: "AI Central proposes.\n*Management decides.*",
    items: [
      { titulo: "Management runs the program", texto: "It opens each area, assigns the roles, reviews progress every two weeks and approves what is published." },
      { titulo: "A person confirms", texto: "Anything that reaches a customer, a partner or an authority is approved by a person. Always." },
      { titulo: "Everyone sees their own", texto: "Permissions by area, site and role, with corporate sign-in only, the same on the platform and in each person's assistant." },
      { titulo: "Data opened piece by piece", texto: "AI Central connects to the data warehouse only for each agreed purpose, never to all of it at once." },
      { titulo: "Every answer, with its source", texto: "AI Central shows where each figure comes from. If the data is missing, it says so." },
      { titulo: "Yours, and only yours", texto: "Everything is logged. The brain, the data and the procedures belong to Cooke Hellas, stay in a closed environment and never train models." },
    ],
  },

  cierre: {
    frase: "Four companies came together.\nNow they share *one brain.*",
    bajada: "Let's agree on Area 1 and set the first review with the program sponsor.",
    cta: { texto: "Let's talk", href: "mailto:marcos@innov.as" },
  },
}
