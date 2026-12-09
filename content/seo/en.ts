import type { RouteKey } from "@/lib/i18n"
import type { SeoMeta } from "../types"

export const seo: Record<RouteKey, SeoMeta> = {
  "/": {
    title: "Implement AI across your company with control | AI Central",
    description:
      "We document how your people decide, connect it to your systems, and build the agents that take over repetitive work, on AI Central with permissions.",
  },
  "/central-ia": {
    title: "AI Central: AI governance for companies | INNOV.AS",
    description:
      "Your company's decision criteria, agents, and tools in one place, with permissions for each person. Use it from the platform or from Claude and ChatGPT.",
  },
  "/central-ia/presentacion": {
    title: "AI Central overview | INNOV.AS",
    description:
      "AI Central on one page: your company's decision criteria, agents, and tools under one permission model, plus the team that rolls it out wave by wave.",
  },
  "/servicios": {
    title: "How to implement AI in a company, in waves | INNOV.AS",
    description:
      "We write down with your team how it decides, organize the data, and build the agents, in three-month waves.",
  },
  "/precios": {
    title: "AI Central pricing: free for three months | INNOV.AS",
    description:
      "AI Central is free for three months, with up to 3 users and 5 skills. The Team plan costs USD 10 per user per month, and the Enterprise plan is custom-built with our team.",
  },
  "/proyectos": {
    title: "Custom projects: platforms, data, and software | INNOV.AS",
    description:
      "The same team that implements AI Central builds custom data platforms and software, from discovery through ongoing operations.",
  },
  "/blog": {
    title: "Blog: applied AI by industry | INNOV.AS",
    description:
      "Where artificial intelligence pays off in each industry: agribusiness, manufacturing, insurance, distribution and more, written from the operation.",
  },
  "/industrias": {
    title: "AI by industry: where it pays off in each sector | INNOV.AS",
    description:
      "Where artificial intelligence pays off in each industry: which processes are worth automating first and what judgment it takes to make it work in operations.",
  },
  "/nosotros": {
    title: "About | INNOV.AS",
    description:
      "25 years of transforming more than 150 organizations in 14 countries. AI Central, and the team that implements it, come out of that experience.",
  },
  "/contacto": {
    title: "Contact: let's start with a conversation | INNOV.AS",
    description:
      "Write to us or book a free 30-minute orientation call: what it's like to work with coordinated, governed AI, with examples from your own company.",
  },
  "/informe": {
    title: "AI opportunity report for your company | INNOV.AS",
    description:
      "A first take on where AI fits in your company: the typical pains in your industry, which tasks to automate and what it would look like with AI Central.",
  },
  "/informe/generar": {
    title: "Generating your opportunity report | INNOV.AS",
    description: "We're putting your opportunity report together. It also arrives by email.",
    noindex: true,
  },
  "/privacidad": {
    title: "Privacy Policy | INNOV.AS",
    description: "How INNOV.AS collects, uses, and protects the personal data of its clients and the users of its services.",
  },
  "/terminos": {
    title: "Terms and Conditions | INNOV.AS",
    description: "Terms and conditions for using INNOV.AS services: contracting terms, responsibilities, and the obligations of each party.",
  },
}
