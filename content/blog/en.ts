import type { Vertical } from "@/lib/blog-schema"

export const indice = {
  titulo: "Blog",
  bajada: "Where artificial intelligence pays off in each industry, written from the operation and not from theory.",
  todos: "All",
  vacio: "We are preparing the first posts. Check back soon.",
}

export const verticales: Record<Vertical, { rotulo: string; intro: string }> = {
  "agroindustria-granos": {
    rotulo: "Agribusiness and grains",
    intro:
      "The opportunity sits in the tasks that live today in spreadsheets, messages and phone calls: quotes, harvest logistics, traceability and grower support. A digital assistant takes them on without changing the systems that already work.",
  },
  "industria-manufacturera": {
    rotulo: "Manufacturing",
    intro:
      "The plant, purchasing and quality generate information that rarely reaches decision makers on time. AI organizes that data and automates follow-up on orders, suppliers and nonconformities.",
  },
  "servicios-profesionales": {
    rotulo: "Professional services",
    intro:
      "A firm's knowledge is spread across documents, emails and each person's memory. A digital brain brings it together and keeps it available to answer questions, prepare proposals and deliver faster.",
  },
  seguros: {
    rotulo: "Insurance",
    intro:
      "Quoting, issuing, renewing and handling claims involve a lot of document reading and a lot of coordination. Digital assistants take over those repetitive tasks and leave judgment and the client relationship to the team.",
  },
  "distribucion-mayorista": {
    rotulo: "Wholesale distribution",
    intro:
      "Orders over WhatsApp, changing price lists and scattered collections demand constant attention. A sales and administration bot handles those flows with up-to-date business information.",
  },
  "retail-alimenticio": {
    rotulo: "Food retail",
    intro:
      "Restocking, promotions, customer inquiries and store oversight repeat every day. AI turns them into measurable processes and frees store teams to serve customers better.",
  },
  transversal: {
    rotulo: "Cross-industry",
    intro:
      "Pieces that cut across industries: how a company organizes its knowledge, how a digital assistant gets implemented and what changes in daily work once a team has one.",
  },
}

export const articulo = {
  volver: "Back to the blog",
  publicado: "Published on",
  ctaTitulo: "Want to see this in your operation?",
  ctaTexto: "Tell us about your case and we will show you how a digital assistant with your company's knowledge would handle it.",
  ctaBoton: "Let's talk",
}
