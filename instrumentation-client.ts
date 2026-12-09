import { initBotId } from "botid/client/core"

// BotID protege el envío del formulario del informe: la server action es un POST a la página que la llama.
initBotId({
  protect: [
    { path: "/informe", method: "POST" },
    { path: "/en/opportunity-report", method: "POST" },
  ],
})
