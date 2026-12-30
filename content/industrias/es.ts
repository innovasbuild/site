import type { ContenidoIndustrias } from "./types.ts"

export const industrias: ContenidoIndustrias = {
  ui: {
    indice: {
      eyebrow: "Industrias",
      titulo: "Industrias",
      seccion: "Elige tu rubro",
      bajada:
        "Cada rubro tiene sus propias decisiones repetidas y su propio criterio. Elige el tuyo y mira cómo lo convertimos en trabajo que se hace solo, con una persona que aprueba.",
    },
    breadcrumbInicio: "Inicio",
    ctaDiagnostico: "Haz el diagnóstico gratis",
    ctaReunion: "Agenda una conversación de 30 minutos",
    verArticulos: "Artículos del blog sobre este rubro",
    verIndustria: "Cómo trabajamos con este rubro",
  },
  lista: [
    {
      clave: "agroindustria",
      blog: "agroindustria-granos",
      nombre: "Agroindustria de granos",
      resumen: "Acopios, molinos, aceiteras y plantas de balanceados: el criterio de compra, calidad y venta, escrito y aplicado todos los días.",
      meta: {
        titulo: "IA para la agroindustria: acopios, molinos y granos | INNOV.AS",
        descripcion: "IA para acopios, molinos y plantas de balanceados: el criterio de compra, calidad y venta queda escrito y el trabajo repetido se hace solo, con aprobación."
      },
      h1: "IA para la agroindustria",
      respuesta: "En una empresa que compra, acopia, transforma y vende granos, INNOV.AS escribe el criterio de compra, calidad y condiciones comerciales que hoy vive en dos o tres personas, y lo carga en Central IA. Sobre ese brain trabajan skills que concilian los documentos de cada camión, arman la propuesta de compra y el informe de la mesa, y dejan cada cosa lista para que una persona la apruebe. El equipo deja de rearmar planillas y la empresa deja de depender de quien sabe.",
      dolores: {
        titulo: "Dónde se va el tiempo en la agroindustria de granos",
        items: [
          {
            titulo: "El criterio de compra vive en una persona",
            texto: "Suele pasar que cuánto comprar, a quién y a qué precio lo decide una sola persona, con un tablero que armó ella. Cuando esa persona se toma vacaciones, la compra se frena o se hace a ciegas."
          },
          {
            titulo: "Los cuatro documentos de cada camión",
            texto: "Carta de porte, ticket de balanza, análisis de calidad y liquidación tienen que coincidir. Cuando no coinciden, la diferencia con el productor se discute a mano, camión por camión, en plena cosecha."
          },
          {
            titulo: "Una planilla de laboratorio por planta",
            texto: "Cada planta registra humedad, proteína y materias extrañas en su propia planilla, con nombres distintos para lo mismo. Juntar la calidad de un lote o de una campaña lleva días."
          },
          {
            titulo: "El informe de la mesa, armado a mano cada mañana",
            texto: "Posición, precios, stock por silo y compromisos de venta se copian de varios archivos antes de que abra el mercado. Lo arma la misma persona que después tiene que decidir."
          },
          {
            titulo: "El resultado llega cuando ya no sirve",
            texto: "El resultado por canal aparece semanas después del cierre. Para entonces el costo del grano ya se movió y la lista de precios todavía no lo acompañó."
          },
          {
            titulo: "Canje, cobranzas y fletes en planillas paralelas",
            texto: "El canje de granos por insumos se liquida en una planilla aparte de la cuenta corriente, las cobranzas de exportación se concilian desde el mail y las facturas de flete se controlan por muestreo."
          }
        ]
      },
      procesos: {
        titulo: "Qué procesos se pueden automatizar en una empresa de granos",
        bajada: "Cada área tiene tareas que se repiten todos los días. Una skill las hace con el criterio escrito de tu empresa y deja lo que sale hacia afuera listo para que una persona lo apruebe.",
        areas: [
          {
            nombre: "Originación y compras",
            tareas: [
              "Posición diaria por grano y por planta",
              "Stock por silo con la calidad de lo descargado",
              "Propuesta de compra con origen, volumen y condición",
              "Seguimiento de contratos a fijar y fijaciones pendientes"
            ],
            skill: "La skill de compras junta posición, stock y compromisos de venta, aplica el criterio de compra escrito y arma la propuesta de la semana. La aprueba el responsable de originación antes de salir a ofertar."
          },
          {
            nombre: "Recepción y calidad",
            tareas: [
              "Conciliación de carta de porte, balanza, análisis y liquidación",
              "Mermas por humedad, secada y zarandeo según las tolerancias escritas",
              "Bonificaciones y rebajas según el estándar de cada grano",
              "Un solo estándar de nombres para los laboratorios de todas las plantas"
            ],
            skill: "Al cerrar cada descarga, la skill cruza los cuatro documentos y marca lo que queda fuera de tolerancia. Lo que coincide se cierra solo y las diferencias van al productor después de que alguien de calidad las revisa."
          },
          {
            nombre: "Mesa comercial y ventas",
            tareas: [
              "Informe diario de la mesa",
              "Carga de pedidos y control de crédito",
              "Asignación de lotes a destinos según su especificación",
              "Memoria de lo que se decidió en cada campaña"
            ],
            skill: "Cada mañana la skill deja armado el informe de la mesa y, cuando entra un pedido, lo compara con el límite de crédito del cliente. El comercial libera lo que está dentro de la regla y decide sobre lo demás."
          },
          {
            nombre: "Administración y finanzas",
            tareas: [
              "Liquidaciones al productor y su cuenta corriente",
              "Canje de granos por insumos dentro de la cuenta corriente",
              "Conciliación de cobranzas de exportación",
              "Control de facturas de flete contra viajes y tarifas",
              "Resultado por canal al cierre del mes"
            ],
            skill: "La skill lee los avisos del banco, encuentra la venta y propone la conciliación. También controla cada factura de flete contra el viaje y la tarifa acordada. Tesorería aprueba antes de imputar o de reclamar."
          },
          {
            nombre: "Planta, certificaciones y accesos",
            tareas: [
              "Registros de certificaciones y preparación de auditorías",
              "Altas y bajas de usuarios por planta",
              "Excepciones de permisos"
            ],
            skill: "La skill mantiene los registros al día y arma la carpeta de cada auditoría con lo que ya existe. Las altas y bajas siguen una regla escrita, y las excepciones las aprueba el responsable del área."
          }
        ]
      },
      consola: {
        eyebrow: "Skills en marcha",
        titulo: "El trabajo que se repite, lo hace una skill",
        rotulo: "Ejemplo ilustrativo · datos inventados",
        nota: "Y si alguien necesita algo puntual, como la calidad promedio de un productor en la última campaña, se lo pregunta a Central IA.",
        rotulos: {
          enMarcha: "En marcha",
          listo: "Listo",
          antes: "Antes",
          ahora: "Ahora"
        },
        skills: [
          {
            pestana: "Compras",
            nombre: "Propuesta de compra de la semana",
            disparador: "Corre los lunes a las 7:00",
            pasos: [
              "Lee la posición y el stock por silo",
              "Cruza la calidad de las últimas descargas",
              "Suma los compromisos de venta",
              "Aplica el criterio de compra escrito"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Faltante",
                    "4.200 t de trigo pan"
                  ],
                  [
                    "Origen sugerido",
                    "Productores de la zona norte"
                  ],
                  [
                    "Condición",
                    "Disponible, proteína mínima 10,5"
                  ]
                ]
              },
              {
                archivo: "Propuesta de compra · semana 49.xlsx"
              },
              {
                acciones: {
                  si: "Aprobar la propuesta",
                  no: "Revisar",
                  hecho: "Propuesta aprobada",
                  descartado: "Vuelve a originación"
                }
              },
              {
                fuente: "Criterio de compra, versión aprobada por la dirección"
              }
            ],
            antes: "24 horas por mes",
            ahora: "2 horas de revisión"
          },
          {
            pestana: "Camiones",
            nombre: "Conciliación de cada camión",
            disparador: "Cuando cierra una descarga",
            pasos: [
              "Lee la carta de porte y el ticket de balanza",
              "Trae el análisis de calidad",
              "Calcula mermas, bonificaciones y rebajas",
              "Compara con la liquidación al productor"
            ],
            resultado: [
              {
                barras: [
                  {
                    etiqueta: "Coinciden",
                    valor: 92
                  },
                  {
                    etiqueta: "Con diferencia",
                    valor: 8
                  }
                ]
              },
              {
                texto: "14 camiones fuera de tolerancia, con el detalle de cada uno."
              },
              {
                acciones: {
                  si: "Enviar las diferencias",
                  no: "Revisar",
                  hecho: "Enviadas a los productores",
                  descartado: "Quedan para revisar"
                }
              }
            ],
            antes: "150 horas por mes",
            ahora: "30 horas de revisión"
          },
          {
            pestana: "Mesa",
            nombre: "Informe diario de la mesa",
            disparador: "Todos los días a las 7:30",
            pasos: [
              "Junta los archivos de cada planta",
              "Actualiza posición y precios",
              "Compara con el cierre de ayer",
              "Arma el informe"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Posición soja",
                    "Corta en 1.800 t"
                  ],
                  [
                    "Trigo disponible",
                    "Sube USD 3/t"
                  ],
                  [
                    "Para decidir hoy",
                    "Fijar 2 contratos de maíz"
                  ]
                ]
              },
              {
                acciones: {
                  si: "Publicar",
                  no: "Editar",
                  hecho: "Publicado para la mesa",
                  descartado: "En edición"
                }
              }
            ],
            antes: "2 horas por día",
            ahora: "15 minutos de lectura"
          },
          {
            pestana: "Cobranzas",
            nombre: "Conciliación de cobranzas de exportación",
            disparador: "Cuando llega un aviso del banco",
            pasos: [
              "Lee el aviso del banco",
              "Busca la venta y el embarque",
              "Concilia importe, fecha y tipo de cambio",
              "Marca las diferencias"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Venta",
                    "Embarque 112, harina de soja"
                  ],
                  [
                    "Cobrado",
                    "USD 486.300"
                  ],
                  [
                    "Diferencia",
                    "USD 1.200 de gastos bancarios"
                  ]
                ]
              },
              {
                acciones: {
                  si: "Aprobar la conciliación",
                  no: "Revisar",
                  hecho: "Imputado",
                  descartado: "Queda para tesorería"
                }
              }
            ],
            antes: "30 horas por mes",
            ahora: "5 horas de revisión"
          }
        ]
      },
      decisiones: {
        titulo: "Decisiones que dejan de depender de una persona",
        bajada: "Se escucha a quien decide hoy, la dirección aprueba el criterio, queda escrito en el brain y desde ahí lo aplica cada skill.",
        rotuloHoy: "Hoy",
        rotuloCon: "Con Central IA",
        items: [
          {
            titulo: "Cuánto y a quién se compra esta semana",
            hoy: "Lo decide una persona con un tablero propio. Cuando no está, nadie sabe bien con qué criterio.",
            con: "El criterio de compra está escrito y aprobado. La propuesta llega armada y la persona decide sobre ella."
          },
          {
            titulo: "Qué lote va a qué destino",
            hoy: "Lo sabe quien conoce de memoria las mezclas y lo que pide cada cliente.",
            con: "Las especificaciones de cada destino están escritas y la skill propone el lote que las cumple."
          },
          {
            titulo: "Qué diferencia con el productor se acepta",
            hoy: "Se discute caso por caso, por teléfono, en plena cosecha.",
            con: "Las tolerancias están escritas. Lo que entra en ellas se cierra solo y lo demás llega con el detalle para decidir."
          },
          {
            titulo: "Qué pedido se libera",
            hoy: "El pedido llega en papel y el crédito se mira a mano.",
            con: "El límite de crédito es una regla. Lo que está dentro se libera solo y el resto lo decide el comercial."
          },
          {
            titulo: "Qué hacer cuando el mercado cambia de golpe",
            hoy: "Depende de la experiencia de los gerentes que vivieron la última crisis.",
            con: "Lo que se decidió en cada campaña queda escrito con su porqué, disponible para quien entra mañana."
          }
        ]
      },
      implementacion: {
        titulo: "Cómo se implementa",
        texto: "Primero escuchamos a las personas que tienen el criterio: quien compra, quien conoce las mezclas, quien define las condiciones comerciales. Ese criterio se escribe, lo aprueba la dirección y queda en el brain. En paralelo ordenamos los datos que ya existen, como la posición, las planillas de laboratorio y las liquidaciones, para que cada skill trabaje sobre una sola versión. Tus sistemas siguen en su lugar.",
        fases: [
          {
            titulo: "Radar",
            texto: "Tres o cuatro horas con la dirección y un informe con un plan a dos años: qué procesos conviene tomar primero y qué deja cada ola. Cuesta USD 1.500 y se bonifica al implementar la Ola 0."
          },
          {
            titulo: "Ola 0",
            texto: "Tres meses. El brain con el criterio de compra y de la mesa, los permisos por persona, área y planta, y un primer circuito funcionando, por ejemplo la propuesta de compra semanal o el informe de la mesa."
          },
          {
            titulo: "Ola 1",
            texto: "Tres meses más para el frente que marque el Radar, por ejemplo recepción y ventas: la conciliación de cada camión, el control de crédito de los pedidos y la conciliación de cobranzas."
          },
          {
            titulo: "Ola 2",
            texto: "Tres meses más para el siguiente frente, por ejemplo administración y planta: fletes, canje dentro de la cuenta corriente, altas y permisos, y la preparación de auditorías."
          }
        ]
      },
      faq: {
        titulo: "Preguntas frecuentes",
        items: [
          {
            pregunta: "¿Mis datos de compras, precios y productores están seguros?",
            respuesta: "Cada persona ve solo lo que le corresponde según su rol, su área y su planta, con los permisos que define la empresa. Cada respuesta muestra de dónde sale, todo lo que hace una skill queda registrado y nada sale hacia afuera sin que una persona lo apruebe."
          },
          {
            pregunta: "¿Con qué sistemas se conecta?",
            respuesta: "Con los que ya usa tu empresa: el sistema de gestión, el software de acopio, las planillas de laboratorio, el mail y los archivos compartidos, además de los documentos que ya emites, como cartas de porte y liquidaciones. Central IA trabaja sobre lo que existe, sin cambiar de sistema."
          },
          {
            pregunta: "¿Cuánto tarda en funcionar algo?",
            respuesta: "La Ola 0 dura tres meses y termina con un primer circuito funcionando, por ejemplo la propuesta de compra semanal o el informe de la mesa. Cada ola siguiente suma procesos en otros tres meses."
          },
          {
            pregunta: "¿Quién se queda con el criterio de la empresa?",
            respuesta: "La empresa. El criterio queda escrito en su propio brain, lo aprueba la dirección y se puede consultar, corregir y auditar. INNOV.AS lo escribe junto con tu equipo, y el criterio sigue siendo tuyo."
          },
          {
            pregunta: "¿Qué pasa si se va la persona que sabe comprar?",
            respuesta: "Es justo el riesgo que el método reduce. Lo que sabe esa persona se escribe mientras está, con ejemplos de decisiones reales, y queda disponible para quien la reemplace. La skill sigue proponiendo con el mismo criterio."
          },
          {
            pregunta: "¿Cuánto cuesta empezar?",
            respuesta: "El primer paso es el Radar: tres o cuatro horas con la dirección y un informe con el plan a dos años. Cuesta USD 1.500 y se bonifica si después implementas la Ola 0."
          },
          {
            pregunta: "¿Reemplaza al comprador o al equipo de calidad?",
            respuesta: "Las skills toman el trabajo repetido: juntar datos, conciliar documentos, armar propuestas. El comprador y el equipo de calidad se quedan con las decisiones y aprueban todo lo que sale de la empresa."
          },
          {
            pregunta: "¿Sirve para un acopio o solo para molinos e industrias?",
            respuesta: "Sirve para cualquier empresa que compra grano, lo guarda, lo transforma o lo vende: acopios, corredores, molinos, aceiteras y plantas de balanceados. Cambian las skills de cada una y el método es el mismo."
          }
        ]
      },
      cierre: {
        titulo: "Empieza por el diagnóstico de tu empresa",
        texto: "Responde unas preguntas y mira por dónde empezar con IA en tu operación de granos. Después, si quieres, armamos gratis el plan de tu empresa. Si prefieres conversarlo, agenda una reunión."
      }
    }
  ],
}
