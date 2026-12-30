/**
 * Página de espera (/informe/generar): el sistema ejecutando tareas de análisis hasta abrir el plan. La abren también
 * quienes habían pedido el informe de oportunidades: lo que dice tiene que valer para los dos.
 */
export const generar = {
  eyebrow: "// plan de IA → en marcha",
  title: "Estamos armando tu plan",
  subhead:
    "El sistema está ejecutando tareas de análisis sobre tu web, tu rubro y lo que nos contaste. Cuando termine, el plan se abre solo en esta página.",
  pasos: {
    reading_site: "Leyendo tu web",
    identifying: "Identificando tu rubro",
    matching: "Cruzando con lo que vemos en empresas como la tuya",
    drafting: "Armando las oportunidades",
    validating: "Validando el informe",
  },
  estadoPaso: { hecho: "Listo", actual: "En curso", pendiente: "Pendiente" },
  /** Solo para lectores de pantalla: se anuncia cuando cambia el paso. */
  anuncioPaso: (n: number, total: number, paso: string) => `Paso ${n} de ${total}: ${paso}`,
  listo: "Tu plan está listo. Abriéndolo...",
  avisoMail: "Está tardando más de lo habitual. Puedes cerrar esta página: el plan te llega por mail apenas esté listo.",
  errores: {
    sinLink: "Abre el link del mail en este dispositivo y armamos tu plan.",
    // Desde que el canje es idempotente, solo aparece con un token inválido o vencido.
    linkUsado: {
      texto: "Este link ya no es válido. Puede haber vencido: los links duran 72 horas.",
      link: "Responde el diagnóstico y pide tu plan",
    },
    noDisponible: "No pudimos arrancar tu plan. Prueba de nuevo en unos segundos.",
    // En este caso la plataforma no manda mail: se invita a escribir por contacto.
    fallo: { texto: "No pudimos armar tu plan automáticamente.", link: "Escríbenos y lo vemos juntos." },
  },
  reintentar: "Reintentar",
}
