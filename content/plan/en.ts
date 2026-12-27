/** Page metadata: it carries the company name and stays out of search engines. */
export const meta = (cuenta: string) => ({
  titulo: `AI plan for ${cuenta}`,
  descripcion: "Three AI opportunities, the first 90 days of the first one, and what you can do this week.",
})

export const nuevaPestana = "opens in a new tab"

export const portada = {
  eyebrow: "// your answers → a plan",
  titulo: "AI plan for",
  bajada: "We built it from your answers and public information. It's yours to use with your team, whether or not you work with us.",
  nivel: "Where your company is today",
  empieza: "Where to start",
  verPrimera: "See how it works",
}

/** The level describes the company from its own answers: it isn't a grade or a comparison. */
export const niveles = {
  por_empezar: { nombre: "Ready to start", texto: "The opportunity is in picking the right first use case." },
  uso_suelto: { nombre: "Scattered use", texto: "People are already trying things. What each one learns doesn't stay with the company yet." },
  en_orden: { nombre: "Solid ground", texto: "The base is there. What's missing is the link to everyday work." },
  listos_para_escalar: { nombre: "Ready to scale", texto: "Your criteria and your data let you add use cases quickly." },
}

export const industria = {
  titulo: "What's happening in your industry",
  acento: "your industry",
  sinNombre: { kicker: "AI adoption", titulo: "Where AI adoption stands", acento: "AI adoption" },
  hipotesis: "This is what usually happens at other companies. Yours may be different.",
  adopcion: "How companies are using AI",
  fuente: "Source",
  frenos: "What tends to get in the way",
}

export const empresa = {
  kicker: "your company",
  titulo: "Where your company stands",
  acento: "your company",
  intro: "What you told us on four topics, and why each one matters.",
  respondiste: "You answered",
  dimensiones: {
    uso_ia: {
      nombre: "AI use",
      importa: "It shows whether what one person learns helps everyone else too.",
      respuestas: ["We don't use it yet", "Some people, on their own", "With company licenses", "Connected to our systems"],
    },
    criterio: {
      nombre: "Decision criteria",
      importa: "Once they're written down, the whole team can follow them, and so can an assistant.",
      respuestas: [
        "Everyone handles it their own way",
        "We ask whoever knows the most",
        "Something is written down, but it's rarely used",
        "We follow written criteria that we keep up to date",
      ],
    },
    datos: {
      nombre: "Information",
      importa: "The closer at hand it is, the less time goes into finding it and copying it.",
      respuestas: ["On paper, in emails and in messages", "In spreadsheets", "In systems that don't talk to each other", "In connected systems"],
    },
    reglas: {
      nombre: "Rules",
      importa: "They make it clear what information can be used with AI and who answers for it.",
      respuestas: ["None", "We've talked about it, but nothing is written", "We have written rules", "We have rules, permissions and a log"],
    },
  },
}

export const oportunidades = {
  kicker: "opportunities",
  titulo: "Your three opportunities",
  acento: "three opportunities",
  intro: "Start with the first one. The other two can come later.",
  primera: "Start here",
  porque: "Why look at it",
  cambia: "What changes",
}

export const primera = {
  kicker: "the first one",
  titulo: "The first one, up close",
  acento: "up close",
  hoy: "Today",
  conCentral: "With AI Central",
  criterio: "The criteria you write down",
  criterioNota: "They live in the Brain, the part of AI Central that holds how your company decides.",
  pasos: "How it works, step by step",
  aprueba: "Who approves",
  apruebaNota: "AI prepares the work. A person makes the decision.",
  datos: "What information it needs",
}

export const reunion = {
  texto: "If you'd like to see how this would work with a real case from your company, let's talk.",
  boton: "Book a meeting",
}

export const meses = {
  kicker: "90 days",
  titulo: "The first 90 days",
  acento: "90 days",
  intro: "This is a starting point. The dates get adjusted with your team.",
  mes: "Month",
  queda: "What's up and running",
}

export const semana = {
  kicker: "this week",
  titulo: "What to do this week",
  acento: "this week",
  intro: "Three things you can do with your own team, without hiring anyone.",
}

export const cierre = {
  kicker: "what's missing",
  titulo: "What we don't know yet",
  acento: "don't know yet",
  intro: "This plan draws on your answers and public information. Four things can only be worked out with your team.",
  falta: [
    { titulo: "The order", texto: "What to do first once you look at every area together." },
    { titulo: "The impact", texto: "How much time or money each opportunity moves, using your company's numbers." },
    { titulo: "The effort", texto: "Which systems need to be connected and how much of your people's time it takes." },
    { titulo: "The two-year plan", texto: "What happens at each stage, and the points where you decide whether to continue." },
  ],
  frenoRotulo: "What has held your company back",
  frenos: {
    por_donde_empezar: {
      titulo: "Not knowing where to start",
      texto: "You now have a starting point: the first opportunity in this plan. In the meeting, we'll look at whether it's the right one for your company or another makes more sense.",
    },
    seguridad: {
      titulo: "Data security",
      texto: "Before any system is connected, you define who sees what and what each assistant can do. You start with the information you choose, and everything is logged.",
    },
    tiempo: {
      titulo: "Not enough time",
      texto: "You start with a single task and a small group. In the meeting, we'll look at how much of your people's time it would take, before you decide.",
    },
    costo: {
      titulo: "The cost",
      texto: "The first step has a fixed price, and each stage is quoted before it starts. At the end of each one, you decide whether to continue.",
    },
    ya_probamos: {
      titulo: "You tried it and it didn't work",
      texto: "Tell us what you tried and where it got stuck. From there we can see whether information, criteria or an owner was missing, and whether it's worth another try.",
    },
    dudas_equipo: {
      titulo: "Doubts within the team",
      texto: "Those doubts help you decide what should stay in a person's hands. The people who do the work write the criteria, and someone on the team approves what goes out.",
    },
  },
  radar: {
    rotulo: "Radar",
    titulo: "How we work out the rest",
    texto: "It takes three to four hours with your leadership team. You get a report with your opportunities in order and a two-year plan. The report is yours, whether or not you continue with us.",
    precio: "USD 1,500",
    precioNota: "Fixed price. Fully credited if you go on to implement the first stage.",
    invitacion: "Before that, a conversation: we'll go over this plan with you and see whether the Radar makes sense for your company.",
  },
}
