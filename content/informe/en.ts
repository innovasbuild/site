/**
 * Waiting page (/en/opportunity-report/generate): the system running analysis tasks until the plan opens. People who
 * had requested the opportunity report land here too: what it says has to hold for both.
 */
export const generar = {
  eyebrow: "// AI plan → in progress",
  title: "We're building your plan",
  subhead:
    "The system is running analysis tasks on your website, your industry, and what you told us. When it's done, your plan opens on this page.",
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
  listo: "Your plan is ready. Opening it...",
  avisoMail: "This is taking longer than usual. You can close this page: your plan will reach you by email as soon as it's ready.",
  errores: {
    sinLink: "Open the link from the email on this device and we'll build your plan.",
    // Since redemption is idempotent, this only shows up with an invalid or expired token.
    linkUsado: {
      texto: "This link is no longer valid. It may have expired: links last 72 hours.",
      link: "Take the AI assessment and request your plan",
    },
    noDisponible: "We couldn't start your plan. Try again in a few seconds.",
    // The platform sends no email in this case: we invite them to get in touch.
    fallo: { texto: "We couldn't build your plan automatically.", link: "Write to us and we'll go through it together." },
  },
  reintentar: "Try again",
}
