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
    datosTitulo: "Cómo se usa la IA en tu industria",
    fuente: "Fuente",
    nuevaPestana: "se abre en otra pestaña",
    invitacion: {
      titulo: "Mira dónde está tu empresa",
      acento: "tu empresa",
      texto:
        "Responde unas preguntas y en unos minutos ves en qué punto está tu empresa con la IA y qué oportunidad conviene tomar primero. Después, si quieres, armamos gratis tu plan.",
      oportunidades: "Oportunidades que evaluamos en tu rubro",
    },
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
      datos: [
        {
          texto: "En Argentina, el 29,9% de las pymes de alimentos encuestadas usa al menos una tecnología de IA. En el total de la encuesta, que cubre industria y software, es el 41,6%. Respondieron 402 empresas de 10 a 249 personas a fines de 2025. Con menos empresas por sector, la cifra de alimentos es menos precisa que la del total.",
          fuente: "CEPE Di Tella y Fundar, Encuesta nacional sobre adopción de IA en Pequeñas y Medianas Empresas de la Argentina",
          url: "https://nadia.ar/extras/nadia_encuesta_pymesARG2026.pdf",
          anio: 2026,
          region: "Argentina",
          grafico: {
            tipo: "barras",
            dibujo: "silos",
            titulo: "Pymes encuestadas en Argentina que usan IA",
            items: [
              {
                etiqueta: "Alimentos",
                valor: 29.9
              },
              {
                etiqueta: "Total de la encuesta",
                valor: 41.6
              }
            ]
          }
        },
        {
          texto: "Del lado del campo, el 16% de los productores argentinos encuestados ya usa IA y otro 29% planea usarla. Son entrevistas de la Universidad Austral hechas en 2025, y el informe no detalla qué cuenta como uso de IA.",
          fuente: "Universidad Austral, Encuesta sobre las Necesidades del Productor Agropecuario (ENPA) 2025",
          url: "https://www.austral.edu.ar/wp-content/uploads/2026/11/Informe-y-presentaciones-ENPA-2025.pdf",
          anio: 2025,
          region: "Argentina",
          grafico: {
            tipo: "barras",
            dibujo: "espigas",
            titulo: "Productores encuestados en Argentina, según su uso de IA",
            items: [
              {
                etiqueta: "Ya la usa",
                valor: 16
              },
              {
                etiqueta: "Planea usarla",
                valor: 29
              }
            ]
          }
        },
        {
          texto: "En la Unión Europea, el 12,5% de las empresas que fabrican alimentos, bebidas y tabaco, con diez o más personas ocupadas, usaba IA en 2025. En el total de las empresas de ese tamaño fue el 20%.",
          fuente: "Eurostat, Inteligencia artificial por actividad económica (en inglés)",
          url: "https://ec.europa.eu/eurostat/databrowser/view/isoc_eb_ain2/default/table?lang=en",
          anio: 2025,
          region: "Unión Europea",
          grafico: {
            tipo: "barras",
            dibujo: "bolsas",
            titulo: "Empresas de la Unión Europea con diez o más personas ocupadas que usan IA",
            items: [
              {
                etiqueta: "Alimentos, bebidas y tabaco",
                valor: 12.5
              },
              {
                etiqueta: "Total de las empresas",
                valor: 20
              }
            ]
          }
        }
      ],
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
            texto: "Tres o cuatro horas con la dirección y un informe con un plan a dos años: qué procesos conviene tomar primero y qué deja cada ola."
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
            pregunta: "¿Cómo se empieza?",
            respuesta: "Con el diagnóstico en línea, que es gratis: respondes unas preguntas y ves en qué punto está tu empresa y por dónde conviene empezar. Para avanzar sigue el Radar, tres o cuatro horas con la dirección y un informe con el plan a dos años. Después se implementa por olas de tres meses. El Radar tiene precio fijo y cada ola se cotiza con alcance cerrado antes de empezar."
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
    },
    {
      clave: "salud",
      nombre: "Salud",
      resumen: "Clínicas, sanatorios, centros de diagnóstico, laboratorios, prepagas y obras sociales: el mismo criterio administrativo en todas las sedes.",
      meta: {
        titulo: "IA para clínicas, sanatorios y prepagas | INNOV.AS",
        descripcion: "IA para clínicas, sanatorios, laboratorios y prepagas: turnos, autorizaciones y facturación con un mismo criterio en cada sede, y una persona que decide."
      },
      h1: "IA para clínicas, sanatorios y prepagas",
      respuesta: "En una empresa de salud, INNOV.AS escribe el criterio administrativo que hoy cambia según la sede o la persona que atiende: cómo se da un turno, qué documentación lleva cada autorización y qué se controla antes de facturar. Ese criterio queda en Central IA, y sobre él trabajan skills que preparan respuestas, revisan pedidos y separan las diferencias para que una persona las resuelva. Todo lo clínico lo decide siempre un profesional de la salud.",
      datos: [
        {
          texto: "De 2.506 hospitales que respondieron una encuesta en 2025, el 58% usó IA en al menos una tarea de facturación o de pedidos de autorización. Lo más común fue simplificar o automatizar la facturación, con el 54%.",
          fuente: "KFF, con datos de la encuesta de la American Hospital Association",
          url: "https://www.kff.org/health-costs/about-six-in-ten-surveyed-hospitals-used-ai-for-billing-or-claims-purposes-in-2025/",
          anio: 2026,
          region: "Estados Unidos",
          grafico: {
            tipo: "proporcion",
            titulo: "En Estados Unidos, seis de cada diez hospitales encuestados usaron IA para facturar o pedir autorizaciones",
            figura: "hospital",
            cuenta: 6,
            de: 10
          }
        },
        {
          texto: "Más de 4.200 médicos de México, Colombia, Perú, Chile y Argentina respondieron una encuesta. Tres de cada diez usan IA con frecuencia como apoyo para investigar, enseñar o diagnosticar.",
          fuente: "FUNSALUD y Central Media, Médico Digital en Latinoamérica 2026, publicado por Saludiario",
          url: "https://www.saludiario.com/medico-digital-en-latinoamerica-2026-resultados-del-primer-estudio-regional-realizado-por-funsalud-y-central-media/",
          anio: 2026,
          region: "Latinoamérica",
          grafico: {
            tipo: "proporcion",
            titulo: "Tres de cada diez médicos encuestados usan IA con frecuencia",
            figura: "persona",
            cuenta: 3,
            de: 10
          }
        }
      ],
      dolores: {
        titulo: "Dónde se va el tiempo en una empresa de salud",
        items: [
          {
            titulo: "Los turnos dependen de quién atienda",
            texto: "Cada profesional tiene sus condiciones, y suelen estar en la memoria de quien lleva la agenda. Cuando se cancela un turno, alguien llama uno por uno para ocupar el lugar mientras el teléfono sigue sonando."
          },
          {
            titulo: "En la otra sede dijeron otra cosa",
            texto: "Los requisitos y las coberturas se actualizan por mail o por circular, y es común que cada sede se entere en un momento distinto. El paciente recibe dos respuestas para la misma pregunta y vuelve a preguntar."
          },
          {
            titulo: "La autorización vuelve porque falta un papel",
            texto: "Cada práctica y cada cobertura piden documentación distinta. Si el faltante aparece recién en la revisión, el pedido se devuelve, se arma otra vez y el paciente espera sin saber en qué estado está."
          },
          {
            titulo: "El error se descubre cuando llega el débito",
            texto: "Prestaciones, autorizaciones y valores de convenio se comparan a mano antes de presentar. Lo que se escapa vuelve como débito semanas después, cuando reconstruir el caso cuesta más."
          },
          {
            titulo: "El convenio lo conoce quien lo negoció",
            texto: "Las condiciones viven entre anexos, mails y carpetas compartidas. Ante una duda se le pregunta siempre a la misma persona, y quien recién ingresa aprende los circuitos de la misma manera."
          },
          {
            titulo: "Cada sede lleva sus indicadores a su modo",
            texto: "Ocupación, ausentismo y demoras se juntan de varios sistemas para cada reunión. Si cada sede los calcula distinto, la dirección discute el número antes que la decisión."
          }
        ]
      },
      procesos: {
        titulo: "Qué procesos administrativos se pueden automatizar en salud",
        bajada: "Quien atiende y quien financia comparten buena parte del trabajo administrativo. Una skill lo prepara con las reglas escritas de tu institución, y una persona aprueba lo que sale. Las consultas sobre salud pasan siempre a un profesional.",
        areas: [
          {
            nombre: "Turnos y admisión",
            tareas: [
              "Dar, confirmar y reprogramar turnos",
              "Ofrecer los lugares que se liberan",
              "Enviar indicaciones de preparación ya aprobadas",
              "Avisar qué documentación hay que llevar"
            ],
            skill: "La skill recibe el pedido, aplica las reglas de la especialidad y de la cobertura, y propone horarios. El equipo de turnos resuelve las excepciones. Un síntoma o una urgencia pasan de inmediato a una persona."
          },
          {
            nombre: "Atención a pacientes y afiliados",
            tareas: [
              "Consultas sobre trámites, requisitos y coberturas",
              "Estado de un pedido o de un reintegro",
              "Clasificación de reclamos y su responsable",
              "Una misma respuesta para todas las sedes y canales"
            ],
            skill: "La skill separa lo administrativo de lo que es sobre salud, busca la información vigente y prepara la respuesta con su fuente a la vista. Una persona de atención la revisa y la envía."
          },
          {
            nombre: "Autorizaciones y auditoría",
            tareas: [
              "Control de la documentación según práctica y cobertura",
              "Búsqueda de la norma vigente",
              "Resumen del pedido para quien decide",
              "Registro del motivo de cada decisión"
            ],
            skill: "Quien presenta el pedido sabe qué falta antes de enviarlo, y quien lo recibe lo ve completo y con la norma al lado. Autorizar o rechazar lo decide una persona autorizada, y los casos clínicos van a auditoría médica."
          },
          {
            nombre: "Facturación y convenios",
            tareas: [
              "Cruce de prestaciones, autorizaciones y códigos",
              "Control de valores según el convenio vigente",
              "Documentación que acompaña cada presentación",
              "Seguimiento de débitos y sus motivos"
            ],
            skill: "Antes de cada presentación, la skill compara prestación por prestación con las condiciones del convenio y separa las que tienen diferencias, con el motivo de cada una. Facturación corrige y aprueba lo que se presenta."
          },
          {
            nombre: "Dirección y sedes",
            tareas: [
              "Indicadores calculados igual en todas las sedes",
              "Resumen de desvíos para cada reunión",
              "Consulta de procedimientos y circulares vigentes",
              "Guía de circuitos para quien ingresa"
            ],
            skill: "La skill reúne los totales de cada sede, los calcula con una sola definición y prepara el resumen de lo que cambió. Trabaja con totales, sin datos de pacientes, y la dirección define qué se hace y quién responde."
          }
        ]
      },
      consola: {
        eyebrow: "Skills en marcha",
        titulo: "El trabajo administrativo llega preparado",
        rotulo: "Ejemplo ilustrativo · datos inventados",
        nota: "Y si alguien necesita algo puntual, como qué documentación pide un convenio para una práctica, se lo pregunta a Central IA.",
        rotulos: {
          enMarcha: "En marcha",
          listo: "Listo",
          antes: "Antes",
          ahora: "Ahora"
        },
        skills: [
          {
            pestana: "Facturación",
            nombre: "Control antes de presentar",
            disparador: "Tres días antes de cada presentación",
            pasos: [
              "Toma las prestaciones del período",
              "Las cruza con sus autorizaciones y códigos",
              "Compara los valores con el convenio",
              "Separa las que tienen diferencias"
            ],
            resultado: [
              {
                barras: [
                  {
                    etiqueta: "Listas para presentar",
                    valor: 94
                  },
                  {
                    etiqueta: "Con diferencia",
                    valor: 6
                  }
                ]
              },
              {
                texto: "72 prestaciones para corregir, con el motivo de cada una."
              },
              {
                acciones: {
                  si: "Enviar a facturación",
                  no: "Revisar",
                  hecho: "En manos de facturación",
                  descartado: "Quedan para revisar"
                }
              },
              {
                fuente: "Convenio vigente, condiciones aprobadas por la gerencia"
              }
            ],
            antes: "60 horas por mes",
            ahora: "12 horas de revisión"
          },
          {
            pestana: "Autorizaciones",
            nombre: "Pedido listo para decidir",
            disparador: "Cuando entra un pedido",
            pasos: [
              "Reconoce la práctica y la cobertura",
              "Controla la documentación",
              "Busca la norma vigente",
              "Prepara el resumen para quien decide"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Práctica",
                    "Resonancia de rodilla"
                  ],
                  [
                    "Documentación",
                    "3 de 4 requisitos"
                  ],
                  [
                    "Falta",
                    "Informe del estudio previo"
                  ]
                ]
              },
              {
                acciones: {
                  si: "Pedir lo que falta",
                  no: "Revisar",
                  hecho: "Pedido enviado",
                  descartado: "Pasa a una persona del equipo"
                }
              },
              {
                fuente: "Requisitos por práctica, versión aprobada por auditoría médica"
              }
            ],
            antes: "20 minutos por pedido",
            ahora: "5 minutos de revisión"
          },
          {
            pestana: "Turnos",
            nombre: "Lugares que se liberan",
            disparador: "Cuando se cancela un turno",
            pasos: [
              "Detecta el lugar libre",
              "Lee las reglas de la especialidad",
              "Busca en la lista de espera",
              "Prepara el mensaje aprobado"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Lugar libre",
                    "Jueves 10:30, cardiología"
                  ],
                  [
                    "En lista de espera",
                    "4 personas"
                  ],
                  [
                    "Orden",
                    "Por fecha de pedido"
                  ]
                ]
              },
              {
                acciones: {
                  si: "Ofrecer el lugar",
                  no: "Editar",
                  hecho: "Ofrecido a la primera persona",
                  descartado: "En edición"
                }
              }
            ],
            antes: "15 minutos de llamados",
            ahora: "1 minuto para aprobar"
          },
          {
            pestana: "Sedes",
            nombre: "Resumen semanal de sedes",
            disparador: "Los lunes a las 7:00",
            pasos: [
              "Reúne los totales de cada sede",
              "Controla que estén completos",
              "Calcula con la misma definición",
              "Señala lo que se apartó"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Sede Norte",
                    "Ausentismo 18%, sube 5 puntos"
                  ],
                  [
                    "Sede Centro",
                    "Dentro de lo esperado"
                  ],
                  [
                    "Para decidir",
                    "Recordatorios en Sede Norte"
                  ]
                ]
              },
              {
                archivo: "Resumen de sedes · semana 49.pdf"
              },
              {
                acciones: {
                  si: "Enviar a la dirección",
                  no: "Editar",
                  hecho: "Enviado",
                  descartado: "En edición"
                }
              }
            ],
            antes: "8 horas por semana",
            ahora: "30 minutos de lectura"
          }
        ]
      },
      decisiones: {
        titulo: "Decisiones que dejan de cambiar según la sede",
        bajada: "Escuchamos a quienes resuelven estos casos todos los días. La dirección aprueba el criterio, queda escrito con un responsable y todas las sedes parten de lo mismo.",
        rotuloHoy: "Hoy",
        rotuloCon: "Con Central IA",
        items: [
          {
            titulo: "Qué mensaje atiende una persona de inmediato",
            hoy: "Lo reconoce quien está en el teléfono, según su experiencia.",
            con: "La lista de casos que siempre van a una persona está escrita y la aprobó un profesional de la salud."
          },
          {
            titulo: "Cuándo un pedido de autorización está completo",
            hoy: "Cada persona controla lo que recuerda de esa cobertura.",
            con: "Los requisitos de cada práctica están a la vista. El faltante se pide al principio y la decisión queda en quien está autorizado."
          },
          {
            titulo: "Qué diferencia se corrige antes de facturar",
            hoy: "Depende del tiempo que haya antes del cierre y de quién revise.",
            con: "Los controles de cada convenio están escritos. Facturación recibe las diferencias explicadas y decide qué se presenta."
          },
          {
            titulo: "Qué condición vale para cada convenio",
            hoy: "Se busca el último mail o se le pregunta a quien lo negoció.",
            con: "Hay una versión vigente, con responsable y con permisos sobre quién ve los valores."
          },
          {
            titulo: "Qué desvío de una sede necesita una decisión",
            hoy: "Se nota en la reunión mensual, si los números de las sedes se pueden comparar.",
            con: "Cada indicador tiene una sola definición y un margen acordado. La dirección recibe lo que se salió de ese margen."
          }
        ]
      },
      implementacion: {
        titulo: "Cómo se implementa en una institución de salud",
        texto: "Empezamos por tareas que se pueden ordenar sin datos de pacientes: reglas de agenda, requisitos por práctica, convenios y procedimientos. Escuchamos a quienes trabajan en turnos, autorizaciones y facturación, y escribimos el criterio con ellos. La dirección aprueba lo administrativo y la dirección médica, lo que toca a la atención. Antes de conectar un sistema con datos de pacientes se definen los permisos con las áreas legal y de sistemas.",
        fases: [
          {
            titulo: "Radar",
            texto: "Tres o cuatro horas con la dirección y un informe con un plan a dos años: qué área y qué sede conviene tomar primero, y qué deja cada ola."
          },
          {
            titulo: "Ola 0",
            texto: "Tres meses. El brain con las reglas de un área, los permisos por persona, área y sede, y un primer circuito funcionando, por ejemplo la consulta de convenios o los turnos de una especialidad."
          },
          {
            titulo: "Ola 1",
            texto: "Tres meses más para el frente que marque el Radar, por ejemplo la documentación de las autorizaciones y el control previo de un convenio, con los débitos medidos mes a mes."
          },
          {
            titulo: "Ola 2",
            texto: "Tres meses más para llevar lo que funcionó a otras sedes y convenios, y sumar los indicadores comparables para la dirección."
          }
        ]
      },
      faq: {
        titulo: "Preguntas frecuentes",
        items: [
          {
            pregunta: "¿Qué pasa con los datos de los pacientes?",
            respuesta: "Los datos de salud son sensibles, y por eso el trabajo empieza por tareas que no los necesitan. Cuando un proceso los requiere, los permisos se definen antes con tus áreas legal y de sistemas. Cada persona ve solo lo que le corresponde por su rol, su área y su sede, y lo que hace cada skill queda registrado."
          },
          {
            pregunta: "¿La IA diagnostica o indica tratamientos?",
            respuesta: "Las skills se ocupan del trabajo administrativo: turnos, documentación, facturación, convenios e indicadores. El diagnóstico, el tratamiento y cualquier consulta sobre salud quedan siempre en manos de un profesional."
          },
          {
            pregunta: "¿Puede aprobar o rechazar una autorización?",
            respuesta: "La decisión la toma siempre una persona autorizada. La skill controla que el pedido esté completo, muestra la norma vigente y prepara un resumen. Los casos clínicos los ve un auditor médico, y el motivo de cada decisión queda escrito."
          },
          {
            pregunta: "¿Se conecta con nuestro sistema de turnos y la historia clínica?",
            respuesta: "Central IA trabaja con los sistemas que ya usas, como el de turnos, el de facturación, el mail y los archivos compartidos. En el Radar se revisa cuáles conviene conectar y con qué permisos. La historia clínica se conecta solo si el proceso la necesita y tu institución lo aprueba."
          },
          {
            pregunta: "¿Reemplaza a las personas de recepción o de turnos?",
            respuesta: "Las skills toman los pedidos que se resuelven con una regla, como reprogramar un turno o avisar qué documentación llevar. El equipo de recepción se dedica a las personas que necesitan ayuda y a los casos que salen de la regla."
          },
          {
            pregunta: "¿Sirve para una clínica y también para una prepaga?",
            respuesta: "Sí. Una clínica, un sanatorio o un laboratorio suele empezar por turnos o por el control antes de facturar. Una prepaga o una obra social, por las consultas de afiliados o las autorizaciones. El método es el mismo y las reglas son las de cada institución."
          },
          {
            pregunta: "¿Hay que empezar en todas las sedes a la vez?",
            respuesta: "Conviene empezar por un área, una sede o un convenio. La Ola 0 dura tres meses y termina con un primer circuito funcionando. Con ese resultado a la vista se decide a qué sede llevarlo después."
          },
          {
            pregunta: "¿Cómo se empieza?",
            respuesta: "Con el diagnóstico en línea, que es gratis: respondes unas preguntas y ves en qué punto está tu empresa y por dónde conviene empezar. Para avanzar sigue el Radar, tres o cuatro horas con la dirección y un informe con el plan a dos años. Después se implementa por olas de tres meses. El Radar tiene precio fijo y cada ola se cotiza con alcance cerrado antes de empezar."
          }
        ]
      },
      cierre: {
        titulo: "Empieza por el diagnóstico de tu institución",
        texto: "Responde unas preguntas, sin cargar datos de pacientes, y mira por dónde empezar con IA en la gestión de tu institución. Después, si quieres, armamos gratis tu plan. Si prefieres conversarlo, agenda una reunión."
      }
    },
    {
      clave: "manufactura",
      blog: "industria-manufacturera",
      nombre: "Industria manufacturera",
      resumen: "Fábricas que producen a pedido o a especificación: el criterio técnico y comercial, escrito y a mano de ventas, calidad y planta.",
      meta: {
        titulo: "IA para la industria manufacturera | INNOV.AS",
        descripcion: "IA para fábricas que producen a pedido: cotizaciones, homologaciones, auditorías y reclamos preparados con el criterio de tus técnicos, que siempre deciden."
      },
      h1: "IA para la industria manufacturera",
      respuesta: "Una fábrica que produce a pedido aprende algo con cada trabajo: qué material funcionó, a qué costo salió, qué exigió el cliente. INNOV.AS conversa con quienes guardan esa experiencia, la escribe y la carga en Central IA. Desde ahí, las skills preparan cotizaciones, completan cuestionarios de homologación y reúnen la historia de un lote. El área técnica aprueba lo que es técnico, y cada precio, respuesta o envío lo decide una persona.",
      datos: [
        {
          texto: "Sin contar a las empresas de software, el 36,4% de las pymes industriales encuestadas a fines de 2025 usa al menos una tecnología de IA. De las que la usan, el 55,9% la aplica en marketing y ventas, el 38,6% en administración y el 28,3% en producción y servicios.",
          fuente: "CEPE Di Tella y Fundar, Encuesta nacional sobre adopción de IA en Pequeñas y Medianas Empresas de la Argentina",
          url: "https://nadia.ar/extras/nadia_encuesta_pymesARG2026.pdf",
          anio: 2026,
          region: "Argentina",
          grafico: {
            tipo: "barras",
            titulo: "Entre las pymes que usan IA, ventas y administración van delante de la planta",
            items: [
              {
                etiqueta: "Marketing y ventas",
                valor: 55.9
              },
              {
                etiqueta: "Administración",
                valor: 38.6
              },
              {
                etiqueta: "Producción y servicios",
                valor: 28.3
              }
            ]
          }
        },
        {
          texto: "Una de cada tres empresas industriales encuestadas en 2025 invierte en IA, sobre todo en aplicaciones básicas. Ocho de cada diez planean invertir de manera regular en los próximos cinco años.",
          fuente: "Unión Industrial Argentina y Accenture, Reinventarse con Inteligencia: cómo construir la Fábrica 2030",
          url: "https://www.accenture.com/content/dam/accenture/final/accenture-com/document-fy26/q3/Reinventarse-Con-Inteligencia-Como-Construir-La-Fabrica-2030.pdf",
          anio: 2026,
          region: "Argentina",
          grafico: {
            tipo: "proporcion",
            titulo: "Una de cada tres empresas industriales encuestadas invierte en IA",
            figura: "fabrica",
            cuenta: 1,
            de: 3
          }
        },
        {
          texto: "En una encuesta a más de 140 empresas manufactureras, el área donde más se usa IA es calidad, con el 62%. Le siguen producción, con el 57%, y logística y cadena de suministro, con el 49%.",
          fuente: "Deloitte, AI in Manufacturing 2026",
          url: "https://www.deloitte.com/ch/en/Industries/industrial-construction/perspectives/ai-in-manufacturing.html",
          anio: 2026,
          region: "Varias regiones",
          grafico: {
            tipo: "barras",
            titulo: "En una encuesta internacional, calidad es el área con más uso",
            items: [
              {
                etiqueta: "Calidad",
                valor: 62
              },
              {
                etiqueta: "Producción",
                valor: 57
              },
              {
                etiqueta: "Logística y cadena de suministro",
                valor: 49
              }
            ]
          }
        }
      ],
      dolores: {
        titulo: "Dónde se va el tiempo en una fábrica que produce a pedido",
        items: [
          {
            titulo: "Qué producto va para cada uso lo saben dos personas",
            texto: "Ventas consulta, planta consulta y el cliente espera. La respuesta suele estar en la experiencia de alguien que ya vio ese caso, y rara vez queda anotada para el siguiente."
          },
          {
            titulo: "La cotización a medida empieza en una hoja en blanco",
            texto: "Es común haber fabricado algo muy parecido el año pasado y no encontrarlo. Se vuelven a pedir los costos, se vuelve a discutir el margen y el cliente recibe el precio cuando ya comparó otros."
          },
          {
            titulo: "Otro cliente, otro cuestionario de homologación",
            texto: "Piden certificados, políticas y datos de proceso que ya se le mandaron a otro cliente, en un formulario distinto. Alguien de calidad lo completa a mano entre sus otras tareas."
          },
          {
            titulo: "La auditoría se prepara a último momento",
            texto: "Los registros existen, repartidos entre carpetas, planillas y papel. En las semanas previas el área deja otras cosas para juntar firmas y evidencias."
          },
          {
            titulo: "Un reclamo obliga a rearmar el lote",
            texto: "Materia prima, máquina, turno, controles y despacho suelen estar en lugares distintos. Antes de buscar la causa hay que reconstruir qué pasó, y el cliente quiere una respuesta."
          },
          {
            titulo: "Se suma una línea y la oficina sigue igual",
            texto: "Cada producto nuevo trae más órdenes de compra, más fechas y más consultas sobre el estado de un pedido. Las atiende el mismo equipo administrativo, con las mismas planillas."
          }
        ]
      },
      procesos: {
        titulo: "Qué procesos de una fábrica se pueden automatizar con IA",
        bajada: "Hablamos del trabajo que rodea a la producción: el que pasa por mails, planillas, formularios y documentos. Ahí una skill puede leer, comparar y preparar, y el equipo recibe algo listo para revisar.",
        areas: [
          {
            nombre: "Cotizaciones y oficina técnica",
            tareas: [
              "Lectura del pedido, sus planos y sus especificaciones",
              "Preguntas al cliente por los datos que faltan",
              "Búsqueda de trabajos parecidos y su resultado",
              "Borrador de la cotización con costos y márgenes vigentes"
            ],
            skill: "La skill arma el borrador a partir de lo que ya fabricaste. El área técnica confirma que se puede hacer, ventas define el precio y recién entonces la cotización sale."
          },
          {
            nombre: "Homologaciones y auditorías",
            tareas: [
              "Respuestas a cuestionarios de clientes",
              "Certificados y sus vencimientos",
              "Evidencias por requisito de la norma",
              "Seguimiento de acciones pendientes"
            ],
            skill: "Cada respuesta aprobada queda guardada con el documento que la respalda y sirve para el próximo formulario. La skill avisa con tiempo qué está por vencer. Calidad revisa y firma."
          },
          {
            nombre: "Calidad y reclamos",
            tareas: [
              "Registro del reclamo y del lote",
              "Historia de materia prima, producción y despacho",
              "Otros lotes con el mismo origen",
              "Borrador del informe para el cliente"
            ],
            skill: "Cuando entra un reclamo, la skill reúne lo que se registró del lote y señala los huecos. La causa, la respuesta y la decisión de retener un producto son de calidad."
          },
          {
            nombre: "Pedidos y entregas",
            tareas: [
              "Órdenes de compra comparadas con lo cotizado",
              "Fechas prometidas contra materiales disponibles",
              "Lista de pedidos en riesgo",
              "Borrador de aviso al cliente"
            ],
            skill: "La skill encuentra las diferencias de precio, cantidad o fecha antes de que el pedido entre a producción. Planta y ventas acuerdan las prioridades mirando la misma lista."
          },
          {
            nombre: "Compras y proveedores",
            tareas: [
              "Pedidos de precio a proveedores",
              "Comparación de ofertas con las condiciones acordadas",
              "Seguimiento de entregas pendientes",
              "Reclamos por materia prima fuera de especificación"
            ],
            skill: "La skill ordena las ofertas con los criterios que compras definió y sigue lo que cada proveedor prometió. A quién comprarle lo decide la persona a cargo."
          }
        ]
      },
      consola: {
        eyebrow: "Skills en marcha",
        titulo: "Lo que tu fábrica ya sabe, aplicado al pedido de hoy",
        rotulo: "Ejemplo ilustrativo · datos inventados",
        nota: "Y si ventas necesita algo puntual, como qué material se recomendó para un uso parecido, se lo pregunta a Central IA.",
        rotulos: {
          enMarcha: "En marcha",
          listo: "Listo",
          antes: "Antes",
          ahora: "Ahora"
        },
        skills: [
          {
            pestana: "Cotizaciones",
            nombre: "Cotización a medida",
            disparador: "Cuando entra un pedido de precio",
            pasos: [
              "Lee el pedido y su plano",
              "Busca trabajos parecidos",
              "Toma los costos vigentes",
              "Aplica la regla de margen"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Pedido",
                    "Bandeja termoformada, 20.000 unidades"
                  ],
                  [
                    "Trabajos parecidos",
                    "3, el último en octubre"
                  ],
                  [
                    "Falta preguntar",
                    "Temperatura de uso"
                  ]
                ]
              },
              {
                archivo: "Cotización 1184 · borrador.docx"
              },
              {
                acciones: {
                  si: "Enviar al área técnica",
                  no: "Editar",
                  hecho: "En revisión técnica",
                  descartado: "En edición"
                }
              },
              {
                fuente: "Regla de margen por familia, aprobada por la dirección comercial"
              }
            ],
            antes: "2 días por cotización",
            ahora: "40 minutos de revisión"
          },
          {
            pestana: "Homologaciones",
            nombre: "Cuestionario de un cliente",
            disparador: "Cuando llega un formulario",
            pasos: [
              "Separa las preguntas",
              "Busca la respuesta aprobada",
              "Adjunta el respaldo vigente",
              "Marca lo que falta"
            ],
            resultado: [
              {
                barras: [
                  {
                    etiqueta: "Respondidas",
                    valor: 85
                  },
                  {
                    etiqueta: "Pendientes",
                    valor: 15
                  }
                ]
              },
              {
                texto: "9 de 60 preguntas para completar. Un certificado vence en 40 días."
              },
              {
                acciones: {
                  si: "Pasar a calidad",
                  no: "Revisar",
                  hecho: "En manos de calidad",
                  descartado: "Queda para revisar"
                }
              }
            ],
            antes: "12 horas por formulario",
            ahora: "2 horas de revisión"
          },
          {
            pestana: "Reclamos",
            nombre: "Historia del lote",
            disparador: "Cuando se registra un reclamo",
            pasos: [
              "Identifica el lote despachado",
              "Reúne materia prima y controles",
              "Busca lotes con el mismo origen",
              "Prepara el borrador del informe"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Lote",
                    "L-2291, turno tarde"
                  ],
                  [
                    "Dato que falta",
                    "Control de espesor de las 16:00"
                  ],
                  [
                    "Mismo origen",
                    "2 lotes, 1 en depósito"
                  ]
                ]
              },
              {
                acciones: {
                  si: "Avisar a calidad",
                  no: "Revisar",
                  hecho: "Calidad avisada",
                  descartado: "Queda para revisar"
                }
              },
              {
                fuente: "Procedimiento de reclamos, versión aprobada por calidad"
              }
            ],
            antes: "6 horas para reunir los datos",
            ahora: "30 minutos de lectura"
          },
          {
            pestana: "Entregas",
            nombre: "Pedidos en riesgo",
            disparador: "Todos los días a las 7:00",
            pasos: [
              "Lee los pedidos confirmados",
              "Revisa materiales y fechas",
              "Ordena según la prioridad acordada",
              "Prepara los avisos"
            ],
            resultado: [
              {
                filas: [
                  [
                    "En fecha",
                    "46 pedidos"
                  ],
                  [
                    "En riesgo",
                    "3, por materia prima"
                  ],
                  [
                    "Para decidir",
                    "Prioridad del pedido 5120"
                  ]
                ]
              },
              {
                archivo: "Pedidos en riesgo · 3 de diciembre.xlsx"
              },
              {
                acciones: {
                  si: "Llevar a la reunión",
                  no: "Editar",
                  hecho: "En la agenda de hoy",
                  descartado: "En edición"
                }
              }
            ],
            antes: "1 hora por día de llamados",
            ahora: "10 minutos de lectura"
          }
        ]
      },
      decisiones: {
        titulo: "Decisiones que tu fábrica ya tomó alguna vez",
        bajada: "Casi todas tienen un antecedente: otro cliente, otro lote, otro año. Recuperamos ese motivo con quienes estuvieron ahí y lo dejamos a la vista de quien tiene que decidir ahora.",
        rotuloHoy: "Hoy",
        rotuloCon: "Con Central IA",
        items: [
          {
            titulo: "Qué material o producto recomendar",
            hoy: "Se espera a que el técnico tenga un rato.",
            con: "Las recomendaciones por uso están escritas, con sus límites. El técnico ve los casos nuevos, y su respuesta suma a la guía."
          },
          {
            titulo: "Con qué margen cotizar",
            hoy: "Se toma la última cotización que alguien recuerda.",
            con: "La regla de cada familia está a la vista, junto a lo que se ganó y se perdió. La excepción la autoriza quien corresponde."
          },
          {
            titulo: "Qué se le puede afirmar a un cliente que audita",
            hoy: "Lo define quien completa el formulario ese día.",
            con: "Cada afirmación tiene un documento vigente detrás. Un compromiso nuevo pasa por la dirección."
          },
          {
            titulo: "Cuándo un reclamo alcanza a otros lotes",
            hoy: "Depende de lo que se recuerde de esa semana de producción.",
            con: "Los lotes con el mismo origen aparecen junto al reclamo. Calidad decide si retiene alguno."
          },
          {
            titulo: "Qué pedido va primero cuando no llegan todos",
            hoy: "Suele ganar el cliente que llamó último.",
            con: "La prioridad sigue una regla acordada entre ventas y planta, y el cambio queda registrado con su motivo."
          }
        ]
      },
      implementacion: {
        titulo: "Cómo se implementa en una fábrica",
        texto: "Elegimos una familia de productos y nos sentamos con quienes la conocen: el área técnica, ventas y calidad. Usamos cotizaciones, reclamos y cuestionarios reales para que cuenten cómo decidieron y por qué. Eso se escribe, lo aprueba cada responsable y se carga con sus permisos. Tu sistema de gestión sigue siendo el mismo.",
        fases: [
          {
            titulo: "Radar",
            texto: "Tres o cuatro horas con la dirección y un informe con un plan a dos años: qué familia de productos y qué proceso tomar primero, y qué deja cada ola."
          },
          {
            titulo: "Ola 0",
            texto: "Tres meses. El brain con el criterio técnico y comercial de una familia de productos, los permisos de cada área y una primera skill en uso, por ejemplo la cotización a medida."
          },
          {
            titulo: "Ola 1",
            texto: "Tres meses más para calidad: respuestas de homologación con su respaldo, evidencias de auditoría y la historia del lote cuando entra un reclamo."
          },
          {
            titulo: "Ola 2",
            texto: "Tres meses más para sumar otras familias o líneas, y conectar pedidos, compras y entregas en un mismo seguimiento."
          }
        ]
      },
      faq: {
        titulo: "Preguntas frecuentes",
        items: [
          {
            pregunta: "¿Hay que cambiar el ERP o el sistema de producción?",
            respuesta: "Tu sistema sigue siendo el lugar donde se registran pedidos, stock y producción. Central IA trabaja con lo que ya usas, incluidos el mail, las planillas y los archivos compartidos. En el Radar se revisa qué conviene conectar primero."
          },
          {
            pregunta: "¿La IA reemplaza a nuestros técnicos?",
            respuesta: "Su criterio es lo que hace útil a todo lo demás. Al quedar escrito y aprobado por ellos, el resto del equipo resuelve las consultas de siempre y los técnicos se dedican a los casos nuevos, los ensayos y los clientes difíciles."
          },
          {
            pregunta: "¿Sirve si cada pedido es distinto?",
            respuesta: "Sí. Aunque el pedido cambie, se repiten las preguntas, los materiales, los controles y las reglas de margen. La skill trae los trabajos parecidos y muestra qué tiene de nuevo este."
          },
          {
            pregunta: "¿Puede enviar una cotización sin que nadie la vea?",
            respuesta: "La skill deja el borrador listo y señala lo que se aparta de las reglas. El área técnica confirma la parte técnica, ventas define el precio y una persona aprueba el envío."
          },
          {
            pregunta: "¿Qué pasa con los planos, las fórmulas y los datos de nuestros clientes?",
            respuesta: "Antes de cargar un documento se define quién puede verlo. Los permisos se asignan por persona y por área, así que una fórmula puede quedar solo para el área técnica. Lo que hace cada skill queda registrado."
          },
          {
            pregunta: "¿Controla máquinas o hace mantenimiento predictivo?",
            respuesta: "Trabajamos sobre la oficina de la fábrica: cotizaciones, calidad, pedidos, compras y documentación. Las máquinas y sus controles siguen como están. Si tus sistemas de planta ya guardan datos de cada lote, se pueden usar para responder un reclamo."
          },
          {
            pregunta: "¿Y si nuestros registros están en papel o incompletos?",
            respuesta: "Se empieza con lo que hay. Reconstruir unos pocos reclamos o cotizaciones muestra qué registros faltan y cuáles vale la pena mejorar. El criterio de las personas se puede escribir desde el primer día."
          },
          {
            pregunta: "¿Cómo se empieza?",
            respuesta: "Con el diagnóstico en línea, que es gratis: respondes unas preguntas y ves en qué punto está tu empresa y por dónde conviene empezar. Para avanzar sigue el Radar, tres o cuatro horas con la dirección y un informe con el plan a dos años. Después se implementa por olas de tres meses. El Radar tiene precio fijo y cada ola se cotiza con alcance cerrado antes de empezar."
          }
        ]
      },
      cierre: {
        titulo: "Empieza por el diagnóstico de tu fábrica",
        texto: "Responde unas preguntas sobre cómo cotizan, controlan y entregan, y mira por dónde empezar con IA. Después, si quieres, armamos gratis tu plan. Si prefieres conversarlo, agenda una reunión."
      }
    },
    {
      clave: "seguros",
      blog: "seguros",
      nombre: "Seguros",
      resumen: "Aseguradoras y brokers: el criterio de siniestros y suscripción, escrito y aplicado a cada caso, con una persona que decide.",
      meta: {
        titulo: "IA para aseguradoras y brokers de seguros | INNOV.AS",
        descripcion: "IA para aseguradoras y brokers: siniestros, suscripción, renovaciones y consultas de productores preparados con el criterio de tu equipo, que siempre decide."
      },
      h1: "IA para aseguradoras y brokers de seguros",
      respuesta: "En una aseguradora, buena parte del resultado depende de cómo se analiza un riesgo y cómo se resuelve un siniestro. INNOV.AS conversa con tus suscriptores y liquidadores, escribe ese criterio y lo carga en Central IA. Desde ahí, las skills arman legajos, preparan cotizaciones, ordenan renovaciones y dejan lista la respuesta a cada productor. La cobertura, el precio y el pago los decide siempre una persona autorizada.",
      datos: [
        {
          texto: "De 72 ejecutivos del sector encuestados a comienzos de 2026, el 51% dice que su organización usa IA en casos específicos y el 11%, en usos avanzados. Entre las áreas donde la usan o la prueban, la atención al cliente es la más mencionada, con el 76%. Le siguen siniestros, con el 47%, prospección, con el 36%, y suscripción, con el 26%.",
          fuente: "EY Argentina y CIDeS, Radar estratégico del ecosistema asegurador 2026",
          url: "https://www.ey.com/content/dam/ey-unified-site/ey-com/es-ar/insights/insurance/documents/ey-radar-estrategico-ecosistema-asegurador-2026.pdf",
          anio: 2026,
          region: "Argentina",
          grafico: {
            tipo: "barras",
            titulo: "Atención al cliente, donde más se usa o se prueba la IA",
            items: [
              {
                etiqueta: "Atención al cliente",
                valor: 76
              },
              {
                etiqueta: "Siniestros",
                valor: 47
              },
              {
                etiqueta: "Prospección",
                valor: 36
              },
              {
                etiqueta: "Suscripción",
                valor: 26
              }
            ]
          }
        },
        {
          texto: "El 44% de las aseguradoras relevadas dice tener casos de éxito con IA en siniestros. Un año antes era el 13%. Más de la mitad menciona la falta de tiempo como limitación, y solo el 11%, la falta de presupuesto.",
          fuente: "AACS y CESSI, Índice de Maduración Digital 2026, según iProUP",
          url: "https://www.iproup.com/economia-digital/73255-seguros-de-auto-con-ia-pagos-mas-rapidos-y-ahorro-por-poliza-a-medida",
          anio: 2026,
          region: "Argentina",
          grafico: {
            tipo: "cambio",
            titulo: "Crece la proporción de aseguradoras que cuentan casos de éxito en siniestros",
            antes: {
              anio: 2025,
              valor: 13
            },
            ahora: {
              anio: 2026,
              valor: 44
            }
          }
        },
        {
          texto: "En una encuesta a 53 aseguradoras y reaseguradoras, seis de cada diez ya tienen agentes de IA en producción o los están extendiendo. Entre las que los adoptaron, el 71% no va más allá de un sistema que necesita la aprobación de una persona en puntos definidos.",
          fuente: "The Geneva Association, Navigating Agentic AI Adoption in Insurance",
          url: "https://www.genevaassociation.org/sites/default/files/2026-12/agentic_ai_summary.pdf",
          anio: 2026,
          region: "Varias regiones",
          grafico: {
            tipo: "proporcion",
            titulo: "Seis de cada diez aseguradoras encuestadas ya usan agentes de IA",
            figura: "escudo",
            cuenta: 6,
            de: 10
          }
        }
      ],
      dolores: {
        titulo: "Dónde se frena el trabajo en una aseguradora o un broker",
        items: [
          {
            titulo: "El siniestro espera papeles",
            texto: "La denuncia suele llegar incompleta. El analista pide un documento, después otro, y el asegurado siente que nadie se ocupa de su caso."
          },
          {
            titulo: "Los casos difíciles van siempre a la misma persona",
            texto: "Tiene años de oficio y sabe qué mirar. Cuando no está, el caso espera o se resuelve de otra manera, y ese criterio no queda escrito para nadie más."
          },
          {
            titulo: "El riesgo especial tarda y el productor busca otra compañía",
            texto: "Lo que se sale de la tarifa necesita la mirada de un suscriptor. Entre los datos que faltan y las consultas internas, la respuesta puede llegar tarde."
          },
          {
            titulo: "La misma consulta entra todo el día",
            texto: "Cómo va el siniestro, si se emitió la póliza, cuándo vence. Los productores preguntan por el canal que tienen a mano, y alguien deja su tarea para buscar el dato."
          },
          {
            titulo: "La renovación se trabaja cuando ya es tarde",
            texto: "Vencimientos y pagos pendientes se siguen en planillas que se miran cuando hay tiempo. A veces el cliente ya eligió otra compañía."
          },
          {
            titulo: "En el broker, comparar es copiar y pegar",
            texto: "Cada compañía tiene su portal y su formato. Se cargan los mismos datos varias veces, y las diferencias de cobertura quedan para explicar por teléfono."
          }
        ]
      },
      procesos: {
        titulo: "Qué procesos de seguros se pueden automatizar con IA",
        bajada: "Casi todo el trabajo de seguros pasa por leer, comparar y responder. Una skill puede hacer esa preparación con las reglas de tu compañía, y tu equipo recibe el caso listo para decidir.",
        areas: [
          {
            nombre: "Siniestros",
            tareas: [
              "Lectura de la denuncia y control de la póliza",
              "Legajo según el tipo de siniestro",
              "Pedido de la documentación que falta",
              "Antecedentes parecidos y señales para revisar"
            ],
            skill: "La skill arma el legajo y muestra qué criterio aplica. El analista ve primero lo que necesita atención. La cobertura, el monto y el pago los decide una persona autorizada."
          },
          {
            nombre: "Suscripción y cotizaciones",
            tareas: [
              "Resumen del riesgo y datos que faltan",
              "Riesgos parecidos y cómo resultaron",
              "Condiciones según las políticas de la compañía",
              "Borrador de la propuesta"
            ],
            skill: "Un riesgo fuera de tarifa llega al suscriptor con el análisis hecho. Él acepta, rechaza o cambia las condiciones, y su motivo queda guardado para el próximo."
          },
          {
            nombre: "Productores y asegurados",
            tareas: [
              "Estado de pólizas, cotizaciones y siniestros",
              "Condiciones y trámites",
              "Endosos y cambios de datos",
              "Reclamos, derivados al área responsable"
            ],
            skill: "La skill busca el dato, controla qué puede ver quien pregunta y prepara la respuesta. Una persona la envía. Tu productor sigue siendo quien atiende al cliente, con mejor información."
          },
          {
            nombre: "Renovaciones y cobranzas",
            tareas: [
              "Vencimientos ordenados por prioridad",
              "Propuesta de renovación para el productor",
              "Pagos pendientes y avisos",
              "Motivos por los que se va un cliente"
            ],
            skill: "Todos los días la skill revisa la cartera y prepara los casos que conviene atender. El equipo aprueba cada propuesta y decide las excepciones."
          },
          {
            nombre: "Brokers y sociedades de productores",
            tareas: [
              "Cotizaciones de varias compañías en un mismo formato",
              "Diferencias de cobertura, franquicia y exclusiones",
              "Propuesta para el cliente",
              "Seguimiento de la cartera"
            ],
            skill: "La comparación sale armada y con las diferencias explicadas. Quien atiende la cuenta elige qué recomendar y conversa con su cliente."
          }
        ]
      },
      consola: {
        eyebrow: "Skills en marcha",
        titulo: "El criterio de tus mejores analistas, en cada caso que entra",
        rotulo: "Ejemplo ilustrativo · datos inventados",
        nota: "Y si alguien necesita saber cómo se resolvió un caso parecido, se lo pregunta a Central IA y ve el antecedente.",
        rotulos: {
          enMarcha: "En marcha",
          listo: "Listo",
          antes: "Antes",
          ahora: "Ahora"
        },
        skills: [
          {
            pestana: "Siniestros",
            nombre: "Legajo de siniestro",
            disparador: "Cuando entra una denuncia",
            pasos: [
              "Lee la denuncia y las fotos",
              "Revisa vigencia y coberturas",
              "Arma el legajo del ramo",
              "Prepara el pedido de lo que falta"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Siniestro",
                    "4471, daño parcial de auto"
                  ],
                  [
                    "Póliza",
                    "Vigente, con franquicia"
                  ],
                  [
                    "Falta",
                    "Presupuesto del taller"
                  ]
                ]
              },
              {
                texto: "Hola, para avanzar con tu siniestro nos falta el presupuesto del taller. Puedes responder este mensaje con una foto."
              },
              {
                acciones: {
                  si: "Enviar pedido",
                  no: "Editar",
                  hecho: "Pedido enviado",
                  descartado: "En edición"
                }
              }
            ],
            antes: "50 minutos por denuncia",
            ahora: "8 minutos de revisión"
          },
          {
            pestana: "Suscripción",
            nombre: "Riesgo fuera de tarifa",
            disparador: "Cuando un productor pide una cotización especial",
            pasos: [
              "Resume el riesgo",
              "Busca casos parecidos",
              "Aplica las políticas de suscripción",
              "Prepara la propuesta"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Riesgo",
                    "Depósito de muebles, 1.800 m²"
                  ],
                  [
                    "Casos parecidos",
                    "4, uno con siniestro"
                  ],
                  [
                    "A definir",
                    "Exigir red de incendio"
                  ]
                ]
              },
              {
                archivo: "Propuesta depósito · borrador.docx"
              },
              {
                acciones: {
                  si: "Pasar al suscriptor",
                  no: "Revisar",
                  hecho: "En manos del suscriptor",
                  descartado: "Queda para revisar"
                }
              },
              {
                fuente: "Políticas de suscripción de incendio, aprobadas por la dirección técnica"
              }
            ],
            antes: "3 horas por análisis",
            ahora: "35 minutos de revisión"
          },
          {
            pestana: "Renovaciones",
            nombre: "Vencimientos de la semana",
            disparador: "Todos los lunes a las 8:00",
            pasos: [
              "Revisa los vencimientos",
              "Suma siniestros y pagos",
              "Ordena por prioridad",
              "Prepara la propuesta"
            ],
            resultado: [
              {
                barras: [
                  {
                    etiqueta: "Listas",
                    valor: 88
                  },
                  {
                    etiqueta: "A decidir",
                    valor: 12
                  }
                ]
              },
              {
                texto: "50 pólizas vencen en 30 días. 6 necesitan una decisión por siniestros del año."
              },
              {
                acciones: {
                  si: "Enviar a productores",
                  no: "Revisar",
                  hecho: "Propuestas enviadas",
                  descartado: "Quedan para revisar"
                }
              }
            ],
            antes: "7 horas por semana",
            ahora: "1 hora de revisión"
          },
          {
            pestana: "Comparación",
            nombre: "Comparar compañías",
            disparador: "Cuando llegan las cotizaciones",
            pasos: [
              "Reúne las cotizaciones",
              "Las pasa a un mismo formato",
              "Marca diferencias y exclusiones",
              "Arma la propuesta"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Compañías",
                    "4 cotizaciones"
                  ],
                  [
                    "Diferencia clave",
                    "Una excluye granizo"
                  ],
                  [
                    "Falta",
                    "Franquicia de una compañía"
                  ]
                ]
              },
              {
                archivo: "Comparación flota · 12 vehículos.xlsx"
              },
              {
                acciones: {
                  si: "Pasar al ejecutivo",
                  no: "Editar",
                  hecho: "En manos del ejecutivo",
                  descartado: "En edición"
                }
              }
            ],
            antes: "2 horas por comparación",
            ahora: "15 minutos de revisión"
          }
        ]
      },
      decisiones: {
        titulo: "Decisiones que hoy dependen de quién toma el caso",
        bajada: "Dos casos parecidos merecen la misma mirada. Escribimos cómo decide la compañía, con quienes mejor lo hacen, y ese criterio acompaña a todo el equipo.",
        rotuloHoy: "Hoy",
        rotuloCon: "Con Central IA",
        items: [
          {
            titulo: "Cuándo un siniestro necesita otra revisión",
            hoy: "Lo nota quien tiene experiencia, si el caso le llega.",
            con: "Las señales que miran tus liquidadores están escritas y se controlan en todos los casos. Una persona decide si hay que investigar."
          },
          {
            titulo: "Qué riesgo especial se acepta y con qué condiciones",
            hoy: "Se le pregunta al suscriptor de siempre.",
            con: "La política y los casos parecidos están a la vista. Lo que supera un límite pasa a quien puede autorizarlo."
          },
          {
            titulo: "Qué documentación se le pide al asegurado",
            hoy: "Cada analista tiene su lista.",
            con: "Hay una lista por tipo de siniestro, y se pide todo junto. Lo que sobra deja de pedirse."
          },
          {
            titulo: "A qué renovación dedicarle tiempo",
            hoy: "Se empieza por la que vence primero.",
            con: "La prioridad combina vencimiento, historia y valor del cliente, con la regla que definió la dirección comercial."
          },
          {
            titulo: "Qué se le responde a un productor",
            hoy: "Depende de quién atiende.",
            con: "La respuesta sale del estado real y de las condiciones vigentes. Lo sensible lo contesta el área responsable."
          }
        ]
      },
      implementacion: {
        titulo: "Cómo se implementa en una aseguradora o un broker",
        texto: "Elegimos un ramo y un proceso, y trabajamos con quienes deciden todos los días: liquidadores, suscriptores y ejecutivos de cuentas. Repasamos casos cerrados para escribir qué miraron y por qué. Cada responsable aprueba su parte, y con legales y sistemas se define quién ve cada dato. Tu sistema de emisión y siniestros sigue siendo el mismo.",
        fases: [
          {
            titulo: "Radar",
            texto: "Tres o cuatro horas con la dirección y un informe con un plan a dos años: por qué ramo empezar, qué proceso conviene y qué deja cada ola."
          },
          {
            titulo: "Ola 0",
            texto: "Tres meses. El brain con el criterio de un ramo, los permisos de cada área y una primera skill en uso, por ejemplo el legajo de siniestros."
          },
          {
            titulo: "Ola 1",
            texto: "Tres meses más para suscripción y atención a productores: riesgos especiales con el análisis preparado y consultas respondidas con el estado real."
          },
          {
            titulo: "Ola 2",
            texto: "Tres meses más para llevarlo a otros ramos o sucursales, y sumar renovaciones, cobranzas e informes de cierre."
          }
        ]
      },
      faq: {
        titulo: "Preguntas frecuentes",
        items: [
          {
            pregunta: "¿La IA decide si se paga un siniestro?",
            respuesta: "Esa decisión es siempre de una persona autorizada. La skill reúne la información, muestra qué criterio aplica y señala lo que falta o llama la atención. Quien decide deja escrito su motivo."
          },
          {
            pregunta: "¿Reemplaza a los productores?",
            respuesta: "El productor sigue siendo quien conoce y asesora al cliente. Recibe respuestas más rápido, vencimientos con tiempo y propuestas ya preparadas para conversar."
          },
          {
            pregunta: "¿Hay que cambiar el sistema de la compañía?",
            respuesta: "Las pólizas y los siniestros se siguen registrando donde siempre. Central IA trabaja con esa información y con los documentos, mails y planillas de cada área. En el Radar se define qué conectar primero."
          },
          {
            pregunta: "¿Qué pasa con los datos personales de los asegurados?",
            respuesta: "Se empieza por definir quién puede ver cada dato, junto con tus áreas legal y de sistemas. Los permisos son por persona y por área, y queda registro de lo que hace cada skill. La primera etapa puede evitar los datos de salud."
          },
          {
            pregunta: "¿Sirve para detectar fraude?",
            respuesta: "Ayuda a que todos los casos pasen por la misma revisión. Tus liquidadores definen qué señales importan, y la skill las busca y las muestra. Una señal abre una revisión a cargo de una persona, que es quien saca las conclusiones."
          },
          {
            pregunta: "¿Funciona para un broker o una sociedad de productores?",
            respuesta: "Sí. Ahí suele convenir empezar por la comparación entre compañías o por las renovaciones, que son las tareas que más tiempo le quitan a la atención del cliente."
          },
          {
            pregunta: "¿Es un chatbot para asegurados?",
            respuesta: "Es una herramienta para tu equipo. Prepara el trabajo, busca información y deja borradores para que una persona revise y envíe. Lo que se escribe con los analistas también mejora cualquier canal de atención que ya tengas."
          },
          {
            pregunta: "¿Cómo se empieza?",
            respuesta: "Con el diagnóstico en línea, que es gratis: respondes unas preguntas y ves en qué punto está tu empresa y por dónde conviene empezar. Para avanzar sigue el Radar, tres o cuatro horas con la dirección y un informe con el plan a dos años. Después se implementa por olas de tres meses. El Radar tiene precio fijo y cada ola se cotiza con alcance cerrado antes de empezar."
          }
        ]
      },
      cierre: {
        titulo: "Empieza por el diagnóstico de tu compañía",
        texto: "Responde unas preguntas sobre cómo trabajan los siniestros, las cotizaciones y la cartera, y mira por dónde empezar con IA. Después, si quieres, armamos gratis tu plan. Si prefieres conversarlo, agenda una reunión."
      }
    },
    {
      clave: "credito-fintech",
      nombre: "Crédito y fintech",
      resumen: "Financieras, cooperativas de crédito y fintech: el criterio para otorgar, cobrar y refinanciar, escrito y aplicado a cada caso, para que tu equipo decida con todo a la vista.",
      meta: {
        titulo: "IA para financieras y fintech de crédito | INNOV.AS",
        descripcion: "IA para financieras y fintech de crédito: solicitudes, casos dudosos, cobranzas y reclamos preparados con el criterio de tu equipo y listos para decidir."
      },
      h1: "IA para financieras y fintech de crédito",
      respuesta: "En una empresa de crédito, el resultado depende de a quién le prestas, en qué condiciones y cómo acompañas a quien se atrasa. INNOV.AS conversa con tus analistas y gestores de cobranza, escribe ese criterio y lo carga en Central IA. Desde ahí, las skills arman legajos, preparan casos para el comité, ordenan la cobranza y dejan lista la respuesta a cada cliente. Central IA no aprueba, rechaza ni refinancia: eso lo deciden las personas autorizadas o las reglas que ya usa tu empresa.",
      datos: [
        {
          texto: "De 112 empresas fintech relevadas en Argentina, el 79% ya usa IA y otro 19% planea hacerlo a corto plazo. El 68% describe sus implementaciones como puntuales o por área. La mayoría de los desafíos que mencionan son internos, como la falta de talento especializado y la gestión de los datos. Las actividades más frecuentes en la muestra son los servicios de pago y el software.",
          fuente: "Cámara Argentina Fintech, IA en la Industria Fintech",
          url: "https://camarafintech.org/wp-content/uploads/2026/01/Informe-CAF-l-IA-en-la-Industria-Fintech-1.pdf",
          anio: 2026,
          region: "Argentina",
          grafico: {
            tipo: "proporcion",
            titulo: "Ocho de cada diez fintech encuestadas ya usan IA",
            figura: "edificio",
            cuenta: 8,
            de: 10
          }
        },
        {
          texto: "En una encuesta mundial a 352 fintech y entidades financieras, el 79% usa, prueba o desarrolla IA para automatizar procesos y el 73%, para atención al cliente. En detección de fraude es el 57% y en riesgo crediticio, el 54%.",
          fuente: "Cambridge Centre for Alternative Finance, The 2026 Global AI in Financial Services Report",
          url: "https://www.jbs.cam.ac.uk/wp-content/uploads/2026/05/ccaf-2026-04-28-global-ai-in-financial-services-report-2.pdf",
          anio: 2026,
          region: "Varias regiones",
          grafico: {
            tipo: "barras",
            titulo: "Algunos usos de la IA en las empresas financieras encuestadas",
            items: [
              {
                etiqueta: "Automatizar procesos",
                valor: 79
              },
              {
                etiqueta: "Atención al cliente",
                valor: 73
              },
              {
                etiqueta: "Detección de fraude",
                valor: 57
              },
              {
                etiqueta: "Riesgo crediticio",
                valor: 54
              }
            ]
          }
        },
        {
          texto: "De las fintech relevadas en México, el 77% usa IA. Un año antes era el 60%. El 45% ya la integra en sus procesos centrales y en sus productos.",
          fuente: "Finnovista, Fintech Radar México 2026",
          url: "https://www.finnosummit.com/wp-content/uploads/2026/02/Finnovista_Fintech_Radar_Mexico_2026.pdf",
          anio: 2026,
          region: "México",
          grafico: {
            tipo: "cambio",
            titulo: "Crece el uso de IA entre las fintech relevadas en México",
            antes: {
              anio: 2025,
              valor: 60
            },
            ahora: {
              anio: 2026,
              valor: 77
            }
          }
        }
      ],
      dolores: {
        titulo: "Dónde se frena el trabajo en una empresa de crédito",
        items: [
          {
            titulo: "La solicitud vuelve por un documento",
            texto: "Falta un comprobante o un dato no coincide. Se pide, se espera, se vuelve a pedir, y el cliente consigue el dinero en otro lado."
          },
          {
            titulo: "Los casos dudosos van siempre a la misma persona",
            texto: "El puntaje resuelve lo claro. Lo que queda en el medio lo mira quien tiene más oficio, y ese criterio no está escrito para nadie más."
          },
          {
            titulo: "Se cobra igual a quien se olvidó y a quien no puede pagar",
            texto: "La lista se ordena por días de atraso y el mensaje es el mismo. El que necesitaba otra conversación deja de contestar."
          },
          {
            titulo: "Cada gestor ofrece un plan distinto",
            texto: "Ante un pedido de refinanciación, uno consulta, otro improvisa y otro dice que no. Dos clientes en la misma situación reciben respuestas diferentes."
          },
          {
            titulo: "La misma pregunta entra todo el día",
            texto: "Cuánto debo, cómo cancelo antes, por qué me cobraron esto. Para responder hay que mirar el sistema, el contrato y a veces preguntarle a otra área."
          },
          {
            titulo: "El comité discute los números en vez de decidir",
            texto: "El informe de cartera se arma a mano y llega sobre la hora. Buena parte de la reunión se va en entender por qué cambió un indicador."
          }
        ]
      },
      procesos: {
        titulo: "Qué procesos de crédito y cobranza se pueden automatizar con IA",
        bajada: "Entre el puntaje y la decisión hay mucho trabajo de leer, comparar y escribir. Una skill puede hacer esa preparación con las reglas de tu empresa, y tu equipo recibe el caso listo para resolver.",
        areas: [
          {
            nombre: "Solicitudes y análisis",
            tareas: [
              "Lectura de la solicitud y los documentos",
              "Datos que faltan o no coinciden",
              "Casos parecidos y cómo resultaron",
              "Resumen para el analista o el comité"
            ],
            skill: "La skill arma el legajo y muestra qué criterio aplica. El analista aprueba, rechaza o pide algo más, y su motivo queda guardado para el próximo caso."
          },
          {
            nombre: "Cobranzas",
            tareas: [
              "Casos del día ordenados por prioridad",
              "Historia de pagos y promesas",
              "Mensaje según la situación",
              "Opciones de plan de pago"
            ],
            skill: "Cada gestor recibe sus casos con la historia a la vista y un mensaje preparado. Una persona aprueba el contacto y decide qué se ofrece."
          },
          {
            nombre: "Atención y reclamos",
            tareas: [
              "Saldos, cuotas y cancelación anticipada",
              "Explicación de un cargo",
              "Consultas y reclamos con su plazo a la vista",
              "Derivación al área responsable"
            ],
            skill: "La skill busca el dato, controla qué puede ver quien pregunta y prepara la respuesta en palabras simples. Una persona la revisa y la envía."
          },
          {
            nombre: "Cumplimiento y prevención",
            tareas: [
              "Documentos vencidos en los legajos",
              "Operaciones que piden una revisión",
              "Antecedentes para el analista",
              "Registro de lo que se revisó"
            ],
            skill: "La skill prepara el caso con las señales que definió tu equipo. La persona a cargo de cumplimiento analiza, decide e informa cuando corresponde."
          },
          {
            nombre: "Cartera e informes",
            tareas: [
              "Datos de varios sistemas en un solo informe",
              "Control de totales y diferencias",
              "Cambios por producto y por cosecha",
              "Material para el comité y los inversores"
            ],
            skill: "El informe llega con los controles hechos y los cambios señalados. Riesgos completa la explicación, y la reunión se usa para decidir."
          }
        ]
      },
      consola: {
        eyebrow: "Skills en marcha",
        titulo: "El criterio de tus mejores analistas, en cada caso que entra",
        rotulo: "Ejemplo ilustrativo · datos inventados",
        nota: "Y quien tiene permiso puede preguntarle a Central IA cómo se resolvió un caso parecido.",
        rotulos: {
          enMarcha: "En marcha",
          listo: "Listo",
          antes: "Antes",
          ahora: "Ahora"
        },
        skills: [
          {
            pestana: "Solicitudes",
            nombre: "Legajo de crédito",
            disparador: "Cuando entra una solicitud",
            pasos: [
              "Lee la solicitud y los documentos",
              "Compara los datos entre sí",
              "Arma el legajo del producto",
              "Prepara el pedido de lo que falta"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Solicitud",
                    "2086, capital de trabajo"
                  ],
                  [
                    "Datos",
                    "Coinciden, salvo el domicilio"
                  ],
                  [
                    "Falta",
                    "Extracto bancario de noviembre"
                  ]
                ]
              },
              {
                texto: "Hola, para avanzar con tu solicitud nos falta el extracto bancario de noviembre. Confirma también tu domicilio actual, por favor."
              },
              {
                acciones: {
                  si: "Enviar pedido",
                  no: "Editar",
                  hecho: "Pedido enviado",
                  descartado: "En edición"
                }
              }
            ],
            antes: "40 minutos por solicitud",
            ahora: "7 minutos de revisión"
          },
          {
            pestana: "Análisis",
            nombre: "Caso para el comité",
            disparador: "Cuando un caso queda en zona gris",
            pasos: [
              "Resume la situación del cliente",
              "Busca casos parecidos",
              "Aplica la política de créditos",
              "Prepara el resumen"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Cliente",
                    "Distribuidora, 6 años de actividad"
                  ],
                  [
                    "Casos parecidos",
                    "5, uno con atrasos"
                  ],
                  [
                    "A definir",
                    "Pedir garantía o bajar el monto"
                  ]
                ]
              },
              {
                archivo: "Resumen comité · borrador.docx"
              },
              {
                acciones: {
                  si: "Pasar al analista",
                  no: "Revisar",
                  hecho: "Con el analista",
                  descartado: "En revisión"
                }
              },
              {
                fuente: "Política de créditos a empresas, aprobada por la gerencia de riesgos"
              }
            ],
            antes: "2 horas por caso",
            ahora: "25 minutos de revisión"
          },
          {
            pestana: "Cobranzas",
            nombre: "Casos del día",
            disparador: "Cada día hábil a las 8:00",
            pasos: [
              "Revisa pagos y promesas",
              "Ordena por prioridad",
              "Resume cada historia",
              "Prepara los mensajes"
            ],
            resultado: [
              {
                barras: [
                  {
                    etiqueta: "Listos",
                    valor: 85
                  },
                  {
                    etiqueta: "A decidir",
                    valor: 15
                  }
                ]
              },
              {
                texto: "40 clientes para contactar hoy. 6 pidieron un plan de pago y necesitan una decisión."
              },
              {
                acciones: {
                  si: "Pasar al equipo",
                  no: "Revisar",
                  hecho: "Con el equipo",
                  descartado: "En revisión"
                }
              }
            ],
            antes: "2 horas por día",
            ahora: "20 minutos de revisión"
          },
          {
            pestana: "Reclamos",
            nombre: "Reclamo por un cargo",
            disparador: "Cuando entra un reclamo",
            pasos: [
              "Identifica el crédito y el cargo",
              "Revisa los movimientos",
              "Busca la condición que aplica",
              "Prepara la respuesta"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Reclamo",
                    "Cuota debitada dos veces"
                  ],
                  [
                    "Movimientos",
                    "2 débitos el 5 de diciembre"
                  ],
                  [
                    "Propuesta",
                    "Devolver un débito"
                  ]
                ]
              },
              {
                texto: "Hola, revisamos tu reclamo y tienes razón: la cuota de diciembre se debitó dos veces. Vamos a devolverte uno de los débitos."
              },
              {
                acciones: {
                  si: "Enviar respuesta",
                  no: "Editar",
                  hecho: "Respuesta enviada",
                  descartado: "En edición"
                }
              }
            ],
            antes: "35 minutos por reclamo",
            ahora: "5 minutos de revisión"
          }
        ]
      },
      decisiones: {
        titulo: "Decisiones que hoy dependen de quién toma el caso",
        bajada: "Dos clientes en la misma situación merecen la misma mirada. Escribimos cómo decide tu empresa, con quienes mejor lo hacen, y ese criterio acompaña a todo el equipo.",
        rotuloHoy: "Hoy",
        rotuloCon: "Con Central IA",
        items: [
          {
            titulo: "Qué se hace con un caso en zona gris",
            hoy: "Se le pregunta al analista de siempre.",
            con: "La política y los casos parecidos están a la vista, con su resultado. Lo que supera un límite pasa a quien puede autorizarlo."
          },
          {
            titulo: "Qué documento alcanza y cuál no",
            hoy: "Cada analista acepta lo que le parece razonable.",
            con: "Hay una lista por producto, con las alternativas aceptadas. Lo que falta se pide todo junto."
          },
          {
            titulo: "A quién se contacta primero en la cobranza",
            hoy: "Se empieza por el atraso más largo o el saldo más alto.",
            con: "La prioridad combina atraso, historia y lo último que dijo el cliente, con la regla que definió cobranzas."
          },
          {
            titulo: "Qué plan de pago se ofrece",
            hoy: "Depende del gestor que atiende.",
            con: "Las opciones salen de la política y de los acuerdos que funcionaron. Las excepciones las autoriza riesgos."
          },
          {
            titulo: "Cuándo una consulta es un reclamo",
            hoy: "Lo nota quien atiende, si tiene experiencia.",
            con: "Las señales están escritas. El caso llega al área responsable con el plazo a la vista."
          }
        ]
      },
      implementacion: {
        titulo: "Cómo se implementa en una empresa de crédito",
        texto: "Elegimos un producto y un proceso, y trabajamos con quienes deciden todos los días: analistas, gestores de cobranza y atención al cliente. Repasamos casos cerrados para escribir qué miraron y por qué. Riesgos aprueba los criterios, y con legales, cumplimiento y sistemas se define quién ve cada dato. Tu sistema de préstamos y tu modelo de scoring siguen siendo los mismos.",
        fases: [
          {
            titulo: "Radar",
            texto: "Tres o cuatro horas con la dirección y un informe con un plan a dos años: por qué producto empezar, qué proceso conviene y qué deja cada ola."
          },
          {
            titulo: "Ola 0",
            texto: "Tres meses. El brain con el criterio de un producto, los permisos de cada área y una primera skill en uso, por ejemplo el legajo de crédito."
          },
          {
            titulo: "Ola 1",
            texto: "Tres meses más para cobranzas y planes de pago: casos ordenados cada mañana, mensajes preparados y opciones que siguen tu política."
          },
          {
            titulo: "Ola 2",
            texto: "Tres meses más para llevarlo a otros productos o sucursales, y sumar reclamos, cumplimiento e informes de cartera."
          }
        ]
      },
      faq: {
        titulo: "Preguntas frecuentes",
        items: [
          {
            pregunta: "¿La IA aprueba o rechaza créditos?",
            respuesta: "Esa decisión sigue siendo de las personas autorizadas o de las reglas que ya tienes en tu sistema. La skill reúne la información, muestra qué criterio aplica y señala lo que falta. Quien decide deja escrito su motivo."
          },
          {
            pregunta: "¿Reemplaza nuestro modelo de scoring?",
            respuesta: "Tu modelo sigue haciendo lo suyo. Central IA trabaja con lo que viene antes y después: que la solicitud esté completa, que un caso dudoso se analice con el mismo criterio y que el motivo quede escrito."
          },
          {
            pregunta: "¿Contacta sola a los clientes con atraso?",
            respuesta: "La skill ordena los casos y prepara los mensajes, y una persona aprueba lo que se envía. Tu equipo define los horarios, los canales y el trato. Los casos delicados los atiende siempre una persona."
          },
          {
            pregunta: "¿Hay que cambiar el sistema de préstamos?",
            respuesta: "Los créditos y los pagos se siguen registrando donde siempre. Central IA trabaja con esa información y con los documentos, mails y planillas de cada área. En el Radar se define qué conectar primero."
          },
          {
            pregunta: "¿Qué pasa con los datos personales y financieros de los clientes?",
            respuesta: "Se empieza por definir quién puede ver cada dato, junto con tus áreas de legales, cumplimiento y sistemas. Los permisos son por persona y por área, y queda registro de lo que hace cada skill."
          },
          {
            pregunta: "¿Ayuda a explicar una decisión ante un cliente o un regulador?",
            respuesta: "Queda registrado qué información se miró, qué criterio se aplicó y quién decidió. Con eso, tu equipo puede reconstruir un caso. Tus áreas de legales y cumplimiento definen qué hay que informar, y junto con riesgos, qué datos no pueden influir en una decisión."
          },
          {
            pregunta: "¿Sirve para una cooperativa o una mutual?",
            respuesta: "Sí. Ahí suele convenir empezar por las solicitudes o por la cobranza, donde un equipo chico atiende a muchos asociados y cada persona conoce una parte de la historia."
          },
          {
            pregunta: "¿Cómo se empieza?",
            respuesta: "Con el diagnóstico en línea, que es gratis: respondes unas preguntas y ves en qué punto está tu empresa y por dónde conviene empezar. Para avanzar sigue el Radar, tres o cuatro horas con la dirección y un informe con el plan a dos años. Después se implementa por olas de tres meses. El Radar tiene precio fijo y cada ola se cotiza con alcance cerrado antes de empezar."
          }
        ]
      },
      cierre: {
        titulo: "Empieza por el diagnóstico de tu empresa",
        texto: "Responde unas preguntas sobre cómo trabajan las solicitudes, la cobranza y los reclamos, y mira por dónde empezar con IA. Después, si quieres, armamos gratis tu plan. Si prefieres conversarlo, agenda una reunión."
      }
    },
    {
      clave: "logistica",
      nombre: "Logística y transporte",
      resumen: "Transportistas, operadores logísticos y agencias de carga: el criterio para cotizar, avisar y resolver imprevistos, escrito y a mano en cada turno.",
      meta: {
        titulo: "IA para empresas de logística y transporte | INNOV.AS",
        descripcion: "IA para empresas de logística y transporte: cotizaciones, documentos, avisos a clientes y reclamos preparados con el criterio de tu equipo, listos para revisar."
      },
      h1: "IA para empresas de logística y transporte",
      respuesta: "En logística, el margen y la confianza del cliente dependen de decisiones rápidas: qué precio pasar, qué hacer con un imprevisto, a quién avisar y cuándo. INNOV.AS conversa con tu gente de tráfico, comercial, almacén y comercio exterior, escribe ese criterio y lo carga en Central IA. Desde ahí, las skills preparan cotizaciones, controlan documentos, redactan avisos y arman reclamos. El precio, la asignación de un viaje y la firma de un documento siguen en manos de las personas responsables.",
      datos: [
        {
          texto: "En una encuesta con 378 respuestas de empresas vinculadas al transporte terrestre de cargas en Argentina, el 56,6% no usa IA de ninguna forma y el 29,4% la explora sin usarla en la operación. El 9,8% le da un uso básico, como un chatbot, y el 4,2% la tiene integrada a su día a día. Los porcentajes se calculan sobre quienes respondieron esa pregunta.",
          fuente: "Avancargo, Índice de Digitalización del Transporte 2026",
          url: "https://reportes.avancargo.com/idt-2026",
          anio: 2026,
          region: "Argentina",
          grafico: {
            tipo: "barras",
            dibujo: "carga",
            titulo: "Uso de IA en las empresas encuestadas, vinculadas al transporte de cargas",
            items: [
              {
                etiqueta: "No la usa",
                valor: 56.6
              },
              {
                etiqueta: "La explora",
                valor: 29.4
              },
              {
                etiqueta: "Uso básico",
                valor: 9.8
              },
              {
                etiqueta: "Integrada",
                valor: 4.2
              }
            ]
          }
        },
        {
          texto: "En otra encuesta, a 100 ejecutivos de logística de Argentina, el 6% dice que su empresa usa IA en procesos críticos, el 29% en áreas específicas y el 18% hace pruebas piloto. En total, el 53%. Respondieron ejecutivos convocados por la asociación de logística empresaria: es una muestra distinta de la que reúne a empresas vinculadas al transporte, y sus resultados no se comparan.",
          fuente: "ARLOG, Barómetro ARLOG 2026",
          url: "https://arlog.org/el-82-de-las-empresas-logisticas-preve-invertir-en-2027-pese-a-las-dificultades-para-incorporar-talento/",
          anio: 2026,
          region: "Argentina",
          grafico: {
            tipo: "proporcion",
            titulo: "Cinco de cada diez ejecutivos encuestados dicen que su empresa ya usa o prueba IA",
            figura: "camion",
            cuenta: 5,
            de: 10
          }
        },
        {
          texto: "En España, el 14,7% de las empresas de transporte y almacenamiento con diez o más empleados usaba IA en 2025. En el total de actividades que mide la encuesta, sin el sector financiero, fue el 20,3%.",
          fuente: "Eurostat, Inteligencia artificial por actividad económica (isoc_eb_ain2)",
          url: "https://ec.europa.eu/eurostat/databrowser/view/isoc_eb_ain2/default/table?lang=en",
          anio: 2025,
          region: "España",
          grafico: {
            tipo: "barras",
            dibujo: "contenedores",
            titulo: "Empresas de España con diez o más empleados que usan IA",
            items: [
              {
                etiqueta: "Transporte y almacenamiento",
                valor: 14.7
              },
              {
                etiqueta: "Total de actividades",
                valor: 20.3
              }
            ]
          }
        }
      ],
      dolores: {
        titulo: "Dónde se frena el trabajo en una empresa de logística",
        items: [
          {
            titulo: "La cotización sale cuando el cliente ya eligió",
            texto: "El pedido llega sin peso, medidas u horarios. Entre preguntar, buscar la tarifa y consultar a un proveedor, otro contestó primero."
          },
          {
            titulo: "Todo el día preguntan dónde está la carga",
            texto: "El equipo mira el sistema, llama al conductor y responde de a uno. La demora que había que avisar se escapa en el medio."
          },
          {
            titulo: "El error en un papel aparece en la frontera",
            texto: "Una cantidad que no coincide entre la factura y la lista de empaque frena la carga, y corregirla ahí cuesta mucho más."
          },
          {
            titulo: "De noche se llama siempre a la misma persona",
            texto: "Se rompe un camión o el cliente no recibe. Hay alguien que sabe qué hacer, y ese criterio no está escrito para quien está de turno."
          },
          {
            titulo: "El reclamo se pierde por falta de pruebas",
            texto: "Las fotos están en un teléfono, el comprobante en un mail y el plazo ya corre. Cuando se junta todo, puede ser tarde."
          },
          {
            titulo: "Se sabe cuánto se facturó, no cuánto dejó cada viaje",
            texto: "Las esperas, los regresos vacíos y los adicionales sin cobrar están repartidos. La cuenta aparece cuando el mes ya cerró."
          }
        ]
      },
      procesos: {
        titulo: "Qué procesos de logística se pueden automatizar con IA",
        bajada: "Tus sistemas registran los viajes, el stock y las posiciones. Alrededor queda mucho trabajo de leer, comparar, preguntar y escribir. Una skill hace esa parte con las reglas de tu empresa, y tu equipo revisa y decide.",
        areas: [
          {
            nombre: "Comercial y cotizaciones",
            tareas: [
              "Datos que faltan en el pedido",
              "Tarifa vigente y adicionales",
              "Cotización con tu formato y tus condiciones",
              "Seguimiento de lo que quedó sin respuesta"
            ],
            skill: "La skill deja la cotización armada y explica de dónde sale cada número. Una persona revisa el precio, decide si lo mejora y la envía."
          },
          {
            nombre: "Tráfico y operación",
            tareas: [
              "Envíos que se apartan de lo previsto",
              "Opciones de vehículo o proveedor para cada viaje",
              "Pasos acordados ante un imprevisto",
              "Resumen para el cambio de turno"
            ],
            skill: "Quien está de turno ve qué pasó, qué se hizo en casos parecidos y a quién avisar. La asignación y cualquier decisión de seguridad son de una persona."
          },
          {
            nombre: "Documentos y comercio exterior",
            tareas: [
              "Factura, lista de empaque y documento de transporte",
              "Diferencias de peso, cantidad o descripción",
              "Permisos que pide cada mercadería",
              "Pedidos de corrección"
            ],
            skill: "La skill compara los papeles antes de la salida y señala lo que no coincide. El agente de aduanas o la persona habilitada revisa, declara y firma."
          },
          {
            nombre: "Almacén y atención al cliente",
            tareas: [
              "Diferencias entre lo pedido y lo preparado",
              "Turnos de carga y descarga",
              "Avisos de demora con la nueva fecha",
              "Reclamos por faltantes y daños"
            ],
            skill: "Cada consulta llega con el último dato confirmado y una respuesta preparada. Cada reclamo se arma con sus pruebas y su plazo a la vista."
          },
          {
            nombre: "Administración y resultados",
            tareas: [
              "Costos e ingresos por viaje",
              "Adicionales que faltó cobrar",
              "Control de facturas de proveedores",
              "Cambios por ruta y por cliente"
            ],
            skill: "El resumen llega con las diferencias señaladas. Finanzas las revisa, y la dirección decide qué tarifa conversar."
          }
        ]
      },
      consola: {
        eyebrow: "Skills en marcha",
        titulo: "La experiencia de tu mejor gente de operaciones, en cada turno",
        rotulo: "Ejemplo ilustrativo · datos inventados",
        nota: "Y quien tiene permiso puede preguntarle a Central IA cómo se resolvió un caso parecido.",
        rotulos: {
          enMarcha: "En marcha",
          listo: "Listo",
          antes: "Antes",
          ahora: "Ahora"
        },
        skills: [
          {
            pestana: "Cotizaciones",
            nombre: "Cotización de flete",
            disparador: "Cuando entra un pedido por mail",
            pasos: [
              "Lee el pedido",
              "Pide lo que falta",
              "Busca la tarifa y los adicionales",
              "Arma la cotización"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Ruta",
                    "Rosario a Santiago de Chile"
                  ],
                  [
                    "Carga",
                    "18 pallets, 9 toneladas"
                  ],
                  [
                    "A confirmar",
                    "Horario de descarga"
                  ]
                ]
              },
              {
                archivo: "Cotización 1184 · borrador.pdf"
              },
              {
                acciones: {
                  si: "Enviar cotización",
                  no: "Editar",
                  hecho: "Cotización enviada",
                  descartado: "En edición"
                }
              },
              {
                fuente: "Tarifario y condiciones vigentes, aprobados por el área comercial"
              }
            ],
            antes: "50 minutos por cotización",
            ahora: "8 minutos de revisión"
          },
          {
            pestana: "Documentos",
            nombre: "Control de documentos",
            disparador: "Cuando se completa la carpeta de una carga",
            pasos: [
              "Reúne los documentos",
              "Compara cantidades y pesos",
              "Revisa los permisos",
              "Prepara la corrección"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Factura",
                    "240 bultos"
                  ],
                  [
                    "Lista de empaque",
                    "236 bultos"
                  ],
                  [
                    "Peso",
                    "Coincide"
                  ]
                ]
              },
              {
                texto: "Hola, en la factura figuran 240 bultos y en la lista de empaque, 236. Necesitamos el documento corregido antes de la salida del jueves."
              },
              {
                acciones: {
                  si: "Pedir corrección",
                  no: "Editar",
                  hecho: "Corrección pedida",
                  descartado: "En edición"
                }
              }
            ],
            antes: "45 minutos por carpeta",
            ahora: "8 minutos de revisión"
          },
          {
            pestana: "Seguimiento",
            nombre: "Avisos del día",
            disparador: "Cada día a las 7:00",
            pasos: [
              "Revisa los envíos en curso",
              "Detecta las demoras",
              "Busca el último dato",
              "Prepara los avisos"
            ],
            resultado: [
              {
                barras: [
                  {
                    etiqueta: "En horario",
                    valor: 87
                  },
                  {
                    etiqueta: "Con demora",
                    valor: 13
                  }
                ]
              },
              {
                texto: "62 envíos en curso y 8 con demora. Hay 8 avisos preparados, y 2 conviene hacerlos por teléfono."
              },
              {
                acciones: {
                  si: "Pasar al equipo",
                  no: "Revisar",
                  hecho: "Con el equipo",
                  descartado: "En revisión"
                }
              }
            ],
            antes: "2 horas por día",
            ahora: "20 minutos de revisión"
          },
          {
            pestana: "Reclamos",
            nombre: "Reclamo por faltante",
            disparador: "Cuando una entrega llega con diferencias",
            pasos: [
              "Abre el caso",
              "Reúne las pruebas",
              "Controla el plazo",
              "Prepara el reclamo"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Entrega",
                    "22 de 24 bultos"
                  ],
                  [
                    "Pruebas",
                    "Comprobante firmado y 3 fotos"
                  ],
                  [
                    "Falta",
                    "Factura de la mercadería"
                  ]
                ]
              },
              {
                texto: "Hola, registramos el faltante de 2 bultos en la entrega de hoy. Para presentar el reclamo necesitamos la factura de la mercadería."
              },
              {
                acciones: {
                  si: "Enviar pedido",
                  no: "Editar",
                  hecho: "Pedido enviado",
                  descartado: "En edición"
                }
              }
            ],
            antes: "3 horas por reclamo",
            ahora: "20 minutos de revisión"
          }
        ]
      },
      decisiones: {
        titulo: "Decisiones que hoy dependen de quién está de turno",
        bajada: "La carga es la misma a las diez de la mañana que a las tres de la madrugada. Escribimos cómo decide tu gente con más oficio, y ese criterio acompaña a todos los turnos.",
        rotuloHoy: "Hoy",
        rotuloCon: "Con Central IA",
        items: [
          {
            titulo: "Qué precio se le pasa a un cliente",
            hoy: "Depende de quién cotiza y de lo que recuerda de la ruta.",
            con: "La tarifa, los adicionales y el margen que se cuida están a la vista. El descuento lo autoriza quien corresponde."
          },
          {
            titulo: "Qué viaje va con cada vehículo o proveedor",
            hoy: "Lo resuelve de memoria la persona de tráfico.",
            con: "Las opciones llegan con las reglas de la empresa: tipo de carga, historial, costo y regreso. Tráfico elige."
          },
          {
            titulo: "Qué demora se le avisa al cliente",
            hoy: "Se avisa cuando el cliente pregunta.",
            con: "Cada cuenta tiene su regla: desde cuánta demora, a quién y por qué canal."
          },
          {
            titulo: "Qué diferencia en un documento frena la salida",
            hoy: "Cada uno lo ve a su manera, y a veces la carga sale igual.",
            con: "Está escrito qué se aclara después y qué se corrige antes, por tipo de carga y destino."
          },
          {
            titulo: "Cuándo se paga un reclamo y cuándo se discute",
            hoy: "Se decide caso por caso, según el apuro.",
            con: "Los antecedentes, las pruebas y el plazo están juntos. Decide la persona autorizada, y queda el motivo."
          }
        ]
      },
      implementacion: {
        titulo: "Cómo se implementa en una empresa de logística",
        texto: "Elegimos un servicio, una ruta o un grupo de clientes, y trabajamos con quienes resuelven todos los días: tráfico, comercial, almacén, comercio exterior y administración. Las conversaciones son cortas y se acomodan a los turnos. Repasamos casos reales para escribir qué miran y por qué, y cada responsable aprueba los criterios de su área. Tu sistema de transporte, el de almacén y el GPS siguen siendo los mismos.",
        fases: [
          {
            titulo: "Radar",
            texto: "Tres o cuatro horas con la dirección y un informe con un plan a dos años: por qué servicio empezar, qué proceso conviene y qué deja cada ola."
          },
          {
            titulo: "Ola 0",
            texto: "Tres meses. El brain con el criterio de un servicio, los permisos de cada área y una primera skill en uso, por ejemplo la cotización."
          },
          {
            titulo: "Ola 1",
            texto: "Tres meses más para el día a día de la operación: avisos a clientes, control de documentos y pasos ante un imprevisto."
          },
          {
            titulo: "Ola 2",
            texto: "Tres meses más para llevarlo a otras rutas, almacenes o sucursales, y sumar reclamos y resultados por viaje."
          }
        ]
      },
      faq: {
        titulo: "Preguntas frecuentes",
        items: [
          {
            pregunta: "¿Hay que cambiar el sistema de transporte o el de almacén?",
            respuesta: "Los viajes y el stock se siguen registrando donde siempre. Central IA trabaja con esa información y con los mails, planillas y documentos de cada área. En el Radar se define qué conectar primero."
          },
          {
            pregunta: "¿Sirve si trabajamos con planillas y chats?",
            respuesta: "Sí. Se empieza con lo que existe: los pedidos, las planillas y los mensajes que tu equipo ya usa. De ahí sale el criterio, y también qué dato conviene empezar a guardar mejor."
          },
          {
            pregunta: "¿La IA asigna los viajes?",
            respuesta: "La skill muestra opciones con las reglas de tu empresa y los datos disponibles. La persona de tráfico elige. Los descansos, la seguridad del conductor y el estado del vehículo los controla siempre una persona."
          },
          {
            pregunta: "¿Les escribe sola a los clientes?",
            respuesta: "La skill prepara el aviso o la respuesta con el último dato confirmado, y una persona lo revisa antes de enviarlo. Tu equipo define qué se avisa, a quién y por qué canal."
          },
          {
            pregunta: "¿Puede hacer las declaraciones de aduana?",
            respuesta: "Central IA prepara y compara los documentos, y señala lo que falta. La clasificación, la declaración y la firma son del agente de aduanas o del profesional habilitado."
          },
          {
            pregunta: "¿Sirve para una agencia de carga o un operador de almacén?",
            respuesta: "Sí. En una agencia de carga suele convenir empezar por las cotizaciones o los documentos. En un almacén, por las diferencias de preparación, los turnos y los reclamos."
          },
          {
            pregunta: "¿Qué pasa con las tarifas y los datos de los clientes?",
            respuesta: "Se empieza por definir quién puede ver cada dato. Los permisos son por persona y por área: una tarifa de proveedor o un margen quedan solo para quien los necesita. Lo que hace cada skill queda registrado."
          },
          {
            pregunta: "¿Cómo se empieza?",
            respuesta: "Con el diagnóstico en línea, que es gratis: respondes unas preguntas y ves en qué punto está tu empresa y por dónde conviene empezar. Para avanzar sigue el Radar, tres o cuatro horas con la dirección y un informe con el plan a dos años. Después se implementa por olas de tres meses. El Radar tiene precio fijo y cada ola se cotiza con alcance cerrado antes de empezar."
          }
        ]
      },
      cierre: {
        titulo: "Empieza por el diagnóstico de tu empresa",
        texto: "Responde unas preguntas sobre cómo trabajan las cotizaciones, los documentos y los avisos a clientes, y mira por dónde empezar con IA. Después, si quieres, armamos gratis tu plan. Si prefieres conversarlo, agenda una reunión."
      }
    },
    {
      clave: "construccion",
      nombre: "Construcción",
      resumen: "Constructoras, contratistas y desarrolladoras: el criterio para cotizar, comprar y resolver en obra, escrito y disponible en todos los proyectos.",
      meta: {
        titulo: "IA para empresas constructoras | INNOV.AS",
        descripcion: "IA para empresas constructoras: presupuestos, compras, certificados e informes de obra preparados con el criterio de tu equipo, listos para revisar y enviar."
      },
      h1: "IA para empresas constructoras",
      respuesta: "En una constructora, el resultado se juega en decisiones que se toman mucho antes del cierre: qué obra cotizar, qué riesgo cobrar, a quién comprarle y cómo resolver lo que el plano no previó. INNOV.AS conversa con tu gente de presupuestos, compras, obra y administración, escribe ese criterio y lo carga en Central IA. Desde ahí, las skills preparan ofertas, comparan cotizaciones, arman certificados y ordenan los informes. El precio, las definiciones técnicas y la seguridad siguen en manos de las personas responsables.",
      datos: [
        {
          texto: "En Colombia, la encuesta de IA de la cámara de la construcción encontró que el 23% de las constructoras no empezó a usarla, el 36% la explora o la planifica, el 37% hace pruebas piloto y el 4% la tiene incorporada a sus procesos. Hubo 184 respuestas, 103 de ellas de constructoras. El informe no aclara sobre cuál de los dos grupos se calcularon los porcentajes.",
          fuente: "CAMACOL y Universidad de los Andes, Hoja de ruta de IA para el sector constructor",
          url: "https://camacol.co/sites/default/files/2026-07/FINAL_IACAMACOL_21JUL_LOQ2.pdf",
          anio: 2026,
          region: "Colombia",
          grafico: {
            tipo: "barras",
            dibujo: "muro",
            titulo: "En qué etapa están con la IA las constructoras, según una encuesta en Colombia",
            items: [
              {
                etiqueta: "Sin uso",
                valor: 23
              },
              {
                etiqueta: "Explora o planifica",
                valor: 36
              },
              {
                etiqueta: "Prueba piloto",
                valor: 37
              },
              {
                etiqueta: "Incorporada",
                valor: 4
              }
            ]
          }
        },
        {
          texto: "En una encuesta internacional de la asociación profesional RICS, el 19% de quienes respondieron por el sector de la construcción informa un uso regular de IA, el 39% tiene pruebas piloto iniciales y el 29% no la usa. La nota que publicó la asociación no detalla cuántas respuestas son de construcción ni de qué países.",
          fuente: "RICS, revista Modus, sobre su informe de IA",
          url: "https://ww3.rics.org/uk/en/modus/technology-and-data/harnessing-data/ai-in-the-built-environment.html",
          anio: 2026,
          region: "Internacional",
          grafico: {
            tipo: "proporcion",
            titulo: "Dos de cada diez respuestas del sector de la construcción informan un uso regular de IA",
            figura: "casco",
            cuenta: 2,
            de: 10
          }
        },
        {
          texto: "En España, el 11,3% de las empresas de construcción con diez o más empleados usaba IA en 2025. En el total de actividades que mide la encuesta, sin el sector financiero, fue el 20,3%.",
          fuente: "Eurostat, Inteligencia artificial por actividad económica (isoc_eb_ain2)",
          url: "https://ec.europa.eu/eurostat/databrowser/view/isoc_eb_ain2/default/table?lang=en",
          anio: 2025,
          region: "España",
          grafico: {
            tipo: "barras",
            dibujo: "torres",
            titulo: "Empresas de España con diez o más empleados que usan IA",
            items: [
              {
                etiqueta: "Construcción",
                valor: 11.3
              },
              {
                etiqueta: "Total de actividades",
                valor: 20.3
              }
            ]
          }
        }
      ],
      dolores: {
        titulo: "Dónde se frena el trabajo en una constructora",
        items: [
          {
            titulo: "Cada oferta empieza casi de cero",
            texto: "La obra parecida está en una carpeta vieja, y lo que costó de verdad lo recuerda una persona. El pliego, mientras tanto, tiene fecha límite."
          },
          {
            titulo: "Tres cotizaciones que no se pueden comparar",
            texto: "Una incluye el transporte, otra deja afuera el montaje y otra cambia la marca. Compras las pasa a mano a una planilla para entender qué está eligiendo."
          },
          {
            titulo: "El adicional se hizo, y nadie lo presentó",
            texto: "El cliente pidió el cambio por mensaje o de palabra. La obra lo resolvió. Cuando llega el momento de cobrarlo, falta la aprobación."
          },
          {
            titulo: "Todas las obras llaman a la misma persona",
            texto: "Hay alguien que ya vio ese problema y sabe cómo se resuelve. Atiende varios frentes, y su respuesta queda en una llamada."
          },
          {
            titulo: "El informe de avance se escribe de noche",
            texto: "Las fotos, los audios y los partes están. Falta el tiempo para ordenarlos, y el cliente vuelve a preguntar."
          },
          {
            titulo: "El desvío se descubre al cerrar la obra",
            texto: "Facturas, horas y compras pendientes viven en lugares distintos. Cuando alguien junta todo, ya queda poco por decidir."
          }
        ]
      },
      procesos: {
        titulo: "Qué procesos de una constructora se pueden automatizar con IA",
        bajada: "El trabajo físico está en la obra. Alrededor hay mucho para leer, comparar, medir y escribir. Una skill hace esa parte con las reglas de tu empresa, y tu equipo revisa y decide.",
        areas: [
          {
            nombre: "Presupuestos y licitaciones",
            tareas: [
              "Resumen del pliego y sus condiciones",
              "Obras parecidas y lo que costaron",
              "Antecedentes y certificados de la empresa",
              "Supuestos y exclusiones de la oferta"
            ],
            skill: "La skill deja el borrador de la oferta y muestra de dónde sale cada costo. Quien presupuesta controla las cantidades, y la gerencia define el precio."
          },
          {
            nombre: "Compras y subcontratos",
            tareas: [
              "Pedidos de cotización completos",
              "Comparación por partida",
              "Preguntas a cada proveedor",
              "Vencimiento de seguros y documentos de contratistas"
            ],
            skill: "Las ofertas llegan ordenadas, con lo que falta y lo que cambia. Compras elige, y un cambio de material lo aprueba el profesional responsable."
          },
          {
            nombre: "Obra y oficina técnica",
            tareas: [
              "Partes diarios desde audios y fotos",
              "Consultas sobre planos y especificaciones",
              "Registros de calidad con el mismo formato",
              "Lecciones de obras anteriores"
            ],
            skill: "La skill busca en los documentos vigentes y muestra qué dice cada uno. Las definiciones técnicas las toma el profesional habilitado, y las de seguridad, las personas responsables."
          },
          {
            nombre: "Certificados y relación con el cliente",
            tareas: [
              "Respaldo de cada medición",
              "Cambios pedidos y su aprobación",
              "Informe de avance para cada destinatario",
              "Decisiones que esperan respuesta"
            ],
            skill: "El certificado y el informe se preparan con lo que la obra ya registró. El responsable los controla antes de que salgan."
          },
          {
            nombre: "Administración y resultados",
            tareas: [
              "Gasto y compromiso por obra",
              "Desvíos por partida",
              "Estimación de lo que falta",
              "Certificados pendientes de cobro"
            ],
            skill: "El resumen llega cada semana con las diferencias señaladas. Administración las revisa, y la gerencia decide con la obra en marcha."
          }
        ]
      },
      consola: {
        eyebrow: "Skills en marcha",
        titulo: "La experiencia de tu mejor gente, en todas las obras",
        rotulo: "Ejemplo ilustrativo · datos inventados",
        nota: "Y quien tiene permiso puede preguntarle a Central IA cómo se resolvió algo parecido en otra obra.",
        rotulos: {
          enMarcha: "En marcha",
          listo: "Listo",
          antes: "Antes",
          ahora: "Ahora"
        },
        skills: [
          {
            pestana: "Ofertas",
            nombre: "Lectura de un pliego",
            disparador: "Cuando llega una invitación a cotizar",
            pasos: [
              "Lee el pliego",
              "Señala las condiciones",
              "Busca obras parecidas",
              "Prepara el borrador"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Obra",
                    "Nave industrial, 3.200 m²"
                  ],
                  [
                    "Presentación",
                    "14 de abril, 12:00"
                  ],
                  [
                    "A revisar",
                    "Multa por atraso y anticipo del 10%"
                  ]
                ]
              },
              {
                archivo: "Oferta nave industrial · borrador.xlsx"
              },
              {
                acciones: {
                  si: "Pasar a presupuestos",
                  no: "Editar",
                  hecho: "En presupuestos",
                  descartado: "En edición"
                }
              },
              {
                fuente: "Costos de 3 obras terminadas y criterios aprobados por presupuestos"
              }
            ],
            antes: "2 días para leer y ordenar",
            ahora: "2 horas de revisión"
          },
          {
            pestana: "Compras",
            nombre: "Comparación de cotizaciones",
            disparador: "Cuando llega la última oferta",
            pasos: [
              "Lee las cotizaciones",
              "Las ordena por partida",
              "Señala lo que falta",
              "Prepara las preguntas"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Proveedor A",
                    "Completa, entrega en 20 días"
                  ],
                  [
                    "Proveedor B",
                    "Faltan el montaje y el plazo"
                  ],
                  [
                    "Proveedor C",
                    "Cambia la marca de la membrana"
                  ]
                ]
              },
              {
                texto: "Hola, para comparar tu oferta necesitamos el precio del montaje y el plazo de entrega. Con eso la incluimos en la revisión del jueves."
              },
              {
                acciones: {
                  si: "Enviar pregunta",
                  no: "Editar",
                  hecho: "Pregunta enviada",
                  descartado: "En edición"
                }
              }
            ],
            antes: "4 horas por comparativa",
            ahora: "25 minutos de revisión"
          },
          {
            pestana: "Certificados",
            nombre: "Certificado del mes",
            disparador: "El día 25 de cada mes",
            pasos: [
              "Reúne partes y mediciones",
              "Los compara con el contrato",
              "Busca cambios sin presentar",
              "Arma el certificado"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Avance del mes",
                    "8%"
                  ],
                  [
                    "Avance total",
                    "46%"
                  ],
                  [
                    "Cambios sin presentar",
                    "2"
                  ]
                ]
              },
              {
                archivo: "Certificado 6 · borrador.pdf"
              },
              {
                acciones: {
                  si: "Pasar a control",
                  no: "Revisar",
                  hecho: "En control",
                  descartado: "En revisión"
                }
              }
            ],
            antes: "2 días por certificado",
            ahora: "1 hora de revisión"
          },
          {
            pestana: "Costos",
            nombre: "Control semanal de obra",
            disparador: "Cada lunes a las 7:00",
            pasos: [
              "Reúne gastos y compras",
              "Los compara con el presupuesto",
              "Busca el origen del desvío",
              "Prepara el resumen"
            ],
            resultado: [
              {
                barras: [
                  {
                    etiqueta: "Gastado",
                    valor: 48
                  },
                  {
                    etiqueta: "Comprometido",
                    valor: 21
                  },
                  {
                    etiqueta: "Disponible",
                    valor: 31
                  }
                ]
              },
              {
                texto: "Hormigón está 6% arriba de lo previsto por dos entregas fuera de contrato. El resto de las partidas sigue dentro del presupuesto."
              },
              {
                acciones: {
                  si: "Enviar a gerencia",
                  no: "Revisar",
                  hecho: "Enviado",
                  descartado: "En revisión"
                }
              }
            ],
            antes: "1 día por obra",
            ahora: "30 minutos de revisión"
          }
        ]
      },
      decisiones: {
        titulo: "Decisiones que hoy dependen de quién lleva la obra",
        bajada: "Dos responsables con el mismo plano pueden decidir distinto. Escribimos cómo decide tu gente con más obras encima, y ese criterio acompaña a todos los equipos.",
        rotuloHoy: "Hoy",
        rotuloCon: "Con Central IA",
        items: [
          {
            titulo: "Qué obra conviene cotizar",
            hoy: "Se cotiza casi todo, según el tiempo que haya.",
            con: "Cada invitación llega comparada con las reglas de la empresa: tipo de obra, cliente, plazo y condiciones. La gerencia elige."
          },
          {
            titulo: "Qué riesgo se suma al precio",
            hoy: "Lo calcula quien presupuesta, con lo que recuerda.",
            con: "Los riesgos del pliego y lo que pasó en obras parecidas están a la vista. El margen lo define la gerencia."
          },
          {
            titulo: "Cuándo un cambio es un adicional",
            hoy: "Depende de la relación con el cliente y del apuro.",
            con: "Está escrito qué se avisa antes de ejecutar, con qué respaldo y quién lo aprueba."
          },
          {
            titulo: "Qué se resuelve en obra y qué se consulta",
            hoy: "Cada responsable tiene su límite.",
            con: "El equipo sabe qué puede definir. Lo técnico le llega al profesional habilitado, con el plano y el antecedente."
          },
          {
            titulo: "Qué desvío llega a la gerencia",
            hoy: "Se avisa cuando ya es grande.",
            con: "Cada partida tiene su límite y su responsable. El aviso llega con la causa y con opciones para decidir."
          }
        ]
      },
      implementacion: {
        titulo: "Cómo se implementa en una constructora",
        texto: "Elegimos una obra o un tipo de obra y trabajamos con quienes la llevan todos los días: presupuestos, compras, obra, oficina técnica y administración. Las conversaciones son cortas y pueden ser en la obra. Repasamos casos reales para escribir qué miran y por qué, y cada responsable aprueba los criterios de su área. El programa de planos, el de presupuestos y el sistema de gestión siguen siendo los mismos.",
        fases: [
          {
            titulo: "Radar",
            texto: "Tres o cuatro horas con la gerencia y un informe con un plan a dos años: con qué obra empezar, qué proceso conviene y qué deja cada ola."
          },
          {
            titulo: "Ola 0",
            texto: "Tres meses. El brain con el criterio de un área, los permisos de cada equipo y una primera skill en uso, por ejemplo la lectura de pliegos."
          },
          {
            titulo: "Ola 1",
            texto: "Tres meses más para el día a día: comparación de cotizaciones, certificados y adicionales, e informes de avance."
          },
          {
            titulo: "Ola 2",
            texto: "Tres meses más para llevarlo al resto de las obras y sumar el control de costos y las lecciones de cada cierre."
          }
        ]
      },
      faq: {
        titulo: "Preguntas frecuentes",
        items: [
          {
            pregunta: "¿Hay que cambiar el programa de presupuestos o el sistema de gestión?",
            respuesta: "Se siguen usando los mismos. Central IA trabaja con esa información y con los planos, planillas, mails y mensajes de cada área. En el Radar se define qué conectar primero."
          },
          {
            pregunta: "¿Sirve si cada obra es distinta?",
            respuesta: "Sí. Cambian el terreno, el cliente y el diseño. La forma de leer un pliego, comparar una oferta o respaldar un adicional se repite, y ese es el criterio que se escribe."
          },
          {
            pregunta: "¿El equipo de obra tiene que cargar más datos?",
            respuesta: "Se empieza con lo que ya se registra: partes, fotos, audios y mensajes. La skill ordena ese material, y el responsable confirma. Si falta un dato importante, se acuerda la forma más simple de registrarlo."
          },
          {
            pregunta: "¿La IA puede hacer cálculos estructurales o aprobar un cambio técnico?",
            respuesta: "El cálculo, el proyecto y cualquier cambio técnico son del profesional habilitado. Central IA busca antecedentes, compara documentos y prepara la consulta para que decida con todo a la vista."
          },
          {
            pregunta: "¿Ayuda con la seguridad en obra?",
            respuesta: "Puede ordenar registros, avisar vencimientos y tener a mano los procedimientos aprobados. La evaluación de riesgos y la decisión de frenar una tarea son de las personas responsables."
          },
          {
            pregunta: "¿Sirve para una desarrolladora o un contratista especializado?",
            respuesta: "Sí. Una desarrolladora suele empezar por el control de costos y los informes a socios y compradores. Un contratista, por las ofertas, los certificados y los adicionales."
          },
          {
            pregunta: "¿Quién puede ver los costos y los márgenes?",
            respuesta: "Se define al empezar. Los permisos son por persona y por área: un margen o el precio de un proveedor quedan solo para quien los necesita. Lo que hace cada skill queda registrado."
          },
          {
            pregunta: "¿Cómo se empieza?",
            respuesta: "Con el diagnóstico en línea, que es gratis: respondes unas preguntas y ves en qué punto está tu empresa y por dónde conviene empezar. Para avanzar sigue el Radar, tres o cuatro horas con la gerencia y un informe con el plan a dos años. Después se implementa por olas de tres meses. El Radar tiene precio fijo y cada ola se cotiza con alcance cerrado antes de empezar."
          }
        ]
      },
      cierre: {
        titulo: "Empieza por el diagnóstico de tu empresa",
        texto: "Responde unas preguntas sobre cómo se manejan los presupuestos, las compras y los certificados, y mira por dónde empezar con IA. Después, si quieres, armamos gratis tu plan. Si prefieres conversarlo, agenda una reunión."
      }
    },
    {
      clave: "servicios-profesionales",
      blog: "servicios-profesionales",
      nombre: "Servicios profesionales",
      resumen: "Estudios contables y jurídicos, consultoras y agencias: el criterio de los socios, escrito y al alcance de todo el equipo.",
      meta: {
        titulo: "IA para estudios y consultoras | INNOV.AS",
        descripcion: "IA para estudios contables y jurídicos, consultoras y agencias: informes, consultas y propuestas preparados con el criterio de tus socios, listos para revisar."
      },
      h1: "IA para estudios, consultoras y agencias",
      respuesta: "Un estudio vende criterio: saber qué mirar en un balance, qué cláusula discutir o qué recomendarle a un cliente. Ese criterio se forma con años de casos y suele quedar en los socios. INNOV.AS los entrevista, escribe cómo deciden y lo carga en Central IA. Desde ahí, las skills preparan informes, respuestas y propuestas para que un profesional los revise. El consejo, la firma y la relación con el cliente siguen siendo de tu gente.",
      datos: [
        {
          texto: "De 561 contadores que respondieron una encuesta, el 36% usa IA en alguna tarea del estudio. En los estudios con más de 10 empleados la usa el 54%, y en los más pequeños o independientes, el 34%.",
          fuente: "Thomson Reuters, Inteligencia Artificial en los estudios contables en Argentina 2025",
          url: "https://www.thomsonreuters.com.ar/content/dam/ewp-m/documents/argentina/es/pdf/white-papers/informe-inteligencia-artificial-en-la-contabilidad-en-argentina-2025.pdf",
          anio: 2025,
          region: "Argentina",
          grafico: {
            tipo: "barras",
            titulo: "Contadores encuestados que usan IA, según el tamaño del estudio",
            items: [
              {
                etiqueta: "Más de 10 empleados",
                valor: 54
              },
              {
                etiqueta: "Más pequeños o independientes",
                valor: 34
              }
            ]
          }
        },
        {
          texto: "Entre 72 estudios de abogados que respondieron, el 68,1% usa IA de manera habitual, sobre todo para revisar contratos, buscar jurisprudencia y redactar borradores. La mitad tiene políticas formales para regular ese uso.",
          fuente: "Universidad del Desarrollo, Inteligencia Artificial en los Estudios de Abogados de Chile 2026",
          url: "https://www.udd.cl/noticias/2026/12/22/estudio-del-cdre-udd-revelo-que-casi-siete-de-cada-diez-estudios-de-abogados-utilizan-ia/",
          anio: 2026,
          region: "Chile",
          grafico: {
            tipo: "proporcion",
            titulo: "Siete de cada diez estudios de abogados encuestados usan IA de manera habitual",
            figura: "edificio",
            cuenta: 7,
            de: 10
          }
        },
        {
          texto: "En España, el 58,7% de las empresas de actividades profesionales, científicas y técnicas con 10 o más empleados y conexión a internet usaba IA en el primer trimestre de 2026. En el total de las empresas de ese tamaño con conexión a internet fue el 33,6%.",
          fuente: "Instituto Nacional de Estadística (INE), encuesta sobre el uso de TIC en las empresas",
          url: "https://www.ine.es/jaxi/Tabla.htm?L=0&tpx=83040",
          anio: 2026,
          region: "España",
          grafico: {
            tipo: "barras",
            titulo: "Empresas de España con 10 o más empleados que usan IA",
            items: [
              {
                etiqueta: "Servicios profesionales",
                valor: 58.7
              },
              {
                etiqueta: "Todas las empresas",
                valor: 33.6
              }
            ]
          }
        }
      ],
      dolores: {
        titulo: "Dónde se va el tiempo en un estudio o una consultora",
        items: [
          {
            titulo: "Todo termina en el escritorio de un socio",
            texto: "El equipo avanza hasta que aparece una duda. La respuesta lleva dos minutos, pero hay que esperar a que esa persona salga de la reunión."
          },
          {
            titulo: "El informe se copia del último parecido",
            texto: "Alguien recuerda un trabajo similar, lo abre y cambia los datos. Lo que se corrigió aquella vez no siempre está en la versión que encontró."
          },
          {
            titulo: "El cliente le escribió a una sola persona",
            texto: "El pedido llegó por mensaje a un teléfono. Si esa persona está de viaje, nadie más sabe que hay algo por contestar."
          },
          {
            titulo: "La historia del cliente se va con quien lo atendía",
            texto: "Los acuerdos, las excepciones y los temas delicados están en su memoria y en su correo. Quien toma la cuenta empieza preguntando."
          },
          {
            titulo: "Las horas se cargan el viernes, de memoria",
            texto: "Con ese registro se decide qué cobrar y a quién sumar. Un cliente que pide cada vez más se nota recién al renovar el abono."
          },
          {
            titulo: "La propuesta espera a que el socio tenga una tarde libre",
            texto: "La reunión salió bien y el cliente está interesado. Definir el alcance y las horas lleva días, y el entusiasmo baja."
          }
        ]
      },
      procesos: {
        titulo: "Qué tareas de un estudio o una consultora se pueden automatizar con IA",
        bajada: "El trabajo profesional tiene una parte de criterio y otra de preparación: juntar datos, buscar antecedentes, ordenar y redactar. Las skills hacen la segunda con las reglas de tu equipo.",
        areas: [
          {
            nombre: "Informes y entregables",
            tareas: [
              "Borradores con la estructura de la casa",
              "Datos del cliente reunidos en un solo lugar",
              "Lista de control antes de la entrega",
              "Resumen en palabras simples para el cliente"
            ],
            skill: "El borrador llega con lo que falta señalado y con la fuente de cada dato. El profesional lo corrige, decide y firma."
          },
          {
            nombre: "Atención a clientes",
            tareas: [
              "Pedidos de todos los canales en una lista",
              "Responsable y fecha para cada uno",
              "Respuestas basadas en lo que el equipo ya contestó",
              "Recordatorios de documentación pendiente"
            ],
            skill: "La skill prepara la respuesta y muestra en qué se apoyó. La envía quien atiende a ese cliente, y los temas delicados pasan por un socio."
          },
          {
            nombre: "Conocimiento del equipo",
            tareas: [
              "Dudas frecuentes con la respuesta de la casa",
              "Casos parecidos y cómo se resolvieron",
              "Ficha de cada cliente antes de una reunión",
              "Traspaso de una cuenta a otra persona"
            ],
            skill: "El equipo pregunta y recibe el criterio escrito, con su origen. Cuando no hay uno que alcance, la consulta le llega al socio con el caso ya ordenado."
          },
          {
            nombre: "Propuestas y contratación",
            tareas: [
              "Alcance a partir de las notas de la reunión",
              "Trabajos parecidos y las horas que llevaron",
              "Lo que queda afuera, por escrito",
              "Seguimiento de las propuestas enviadas"
            ],
            skill: "La propuesta sale con el formato y las condiciones de la casa. El precio lo pone un socio."
          },
          {
            nombre: "Gestión del estudio",
            tareas: [
              "Carga de horas sugerida desde la agenda",
              "Resultado de cada cliente",
              "Vencimientos y entregas de la semana",
              "Reparto del trabajo entre el equipo"
            ],
            skill: "Cada persona confirma sus horas. Los socios ven qué cliente se aparta de lo previsto mientras todavía pueden hablarlo."
          }
        ]
      },
      consola: {
        eyebrow: "Skills en marcha",
        titulo: "El criterio de los socios, en el trabajo de todos",
        rotulo: "Ejemplo ilustrativo · datos inventados",
        nota: "Y quien tiene permiso puede preguntarle a Central IA cómo resolvió el equipo un caso parecido.",
        rotulos: {
          enMarcha: "En marcha",
          listo: "Listo",
          antes: "Antes",
          ahora: "Ahora"
        },
        skills: [
          {
            pestana: "Informes",
            nombre: "Informe mensual para un cliente",
            disparador: "El tercer día hábil de cada mes",
            pasos: [
              "Reúne los números del mes",
              "Los compara con el anterior",
              "Escribe el borrador",
              "Pasa la lista de control"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Ventas",
                    "Suben 6% contra el mes anterior"
                  ],
                  [
                    "Gastos",
                    "Suben 11%, por honorarios"
                  ],
                  [
                    "A confirmar",
                    "Dos facturas sin clasificar"
                  ]
                ]
              },
              {
                archivo: "Informe de marzo · borrador.docx"
              },
              {
                acciones: {
                  si: "Pasar a revisión",
                  no: "Editar",
                  hecho: "En revisión",
                  descartado: "En edición"
                }
              },
              {
                fuente: "Modelo de informe y lista de control aprobados por los socios"
              }
            ],
            antes: "5 horas por cliente",
            ahora: "40 minutos de revisión"
          },
          {
            pestana: "Consultas",
            nombre: "Respuesta a un cliente",
            disparador: "Cuando entra un pedido",
            pasos: [
              "Reconoce al cliente y el tema",
              "Busca el criterio de la casa",
              "Propone un responsable",
              "Prepara la respuesta"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Tema",
                    "Contratar a una persona en otra provincia"
                  ],
                  [
                    "Responsable",
                    "Equipo laboral"
                  ],
                  [
                    "Para contestar",
                    "Hoy, antes de las 17:00"
                  ]
                ]
              },
              {
                texto: "Hola, sí se puede. Antes de firmar necesitamos confirmar el domicilio de trabajo y la fecha de ingreso. Con eso te pasamos los pasos y los plazos."
              },
              {
                acciones: {
                  si: "Enviar respuesta",
                  no: "Editar",
                  hecho: "Respuesta enviada",
                  descartado: "En edición"
                }
              }
            ],
            antes: "1 día de espera",
            ahora: "10 minutos de revisión"
          },
          {
            pestana: "Propuestas",
            nombre: "Propuesta después de una reunión",
            disparador: "Cuando se cargan las notas",
            pasos: [
              "Resume lo que pidió el cliente",
              "Busca trabajos parecidos",
              "Define el alcance",
              "Arma la propuesta"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Trabajo",
                    "Diagnóstico de procesos, 2 sedes"
                  ],
                  [
                    "Trabajos parecidos",
                    "3, entre 90 y 130 horas"
                  ],
                  [
                    "Queda afuera",
                    "Capacitación e implementación"
                  ]
                ]
              },
              {
                archivo: "Propuesta diagnóstico · borrador.pdf"
              },
              {
                acciones: {
                  si: "Pasar al socio",
                  no: "Editar",
                  hecho: "Con el socio",
                  descartado: "En edición"
                }
              }
            ],
            antes: "4 días hasta el envío",
            ahora: "1 día, con el precio del socio"
          },
          {
            pestana: "Clientes",
            nombre: "Resultado por cliente",
            disparador: "Cada lunes a las 8:00",
            pasos: [
              "Reúne las horas confirmadas",
              "Las compara con el abono",
              "Busca el motivo del desvío",
              "Prepara el resumen"
            ],
            resultado: [
              {
                barras: [
                  {
                    etiqueta: "Mes transcurrido",
                    valor: 60
                  },
                  {
                    etiqueta: "Horas del abono usadas",
                    valor: 84
                  }
                ]
              },
              {
                texto: "Este cliente pidió tres informes que no estaban en el alcance. Conviene hablarlo antes de la renovación de mayo."
              },
              {
                acciones: {
                  si: "Enviar al socio",
                  no: "Revisar",
                  hecho: "Enviado",
                  descartado: "En revisión"
                }
              }
            ],
            antes: "Una vez por año",
            ahora: "Todas las semanas"
          }
        ]
      },
      decisiones: {
        titulo: "Decisiones que hoy pasan por un socio",
        bajada: "Algunas tienen que seguir pasando por ahí. Otras se repiten cada semana y se pueden escribir, para que el equipo las resuelva igual que ellos.",
        rotuloHoy: "Hoy",
        rotuloCon: "Con Central IA",
        items: [
          {
            titulo: "Qué caso necesita a un socio",
            hoy: "Ante la duda, se consulta casi todo.",
            con: "Está escrito qué resuelve el equipo y qué sube. El socio recibe menos consultas, y con el contexto armado."
          },
          {
            titulo: "Cuándo un informe está listo",
            hoy: "Cada revisor mira cosas distintas.",
            con: "La misma lista de control para todos, con los errores que el equipo ya corrigió alguna vez."
          },
          {
            titulo: "Qué trabajo conviene tomar",
            hoy: "Depende de la agenda y de quién lo trajo.",
            con: "El pedido se compara con las reglas de la casa: tipo de cliente, alcance, plazo y posibles conflictos de interés. Los socios eligen."
          },
          {
            titulo: "Cuándo un pedido está fuera del alcance",
            hoy: "Se hace igual, para no incomodar al cliente.",
            con: "El pedido se compara con lo acordado, y quien atiende la cuenta sabe cómo plantearlo."
          },
          {
            titulo: "Qué se le puede contar a cada cliente",
            hoy: "Lo sabe quien lo atiende desde siempre.",
            con: "La ficha del cliente dice qué es reservado, qué se consulta antes y cómo prefiere que le hablen."
          }
        ]
      },
      implementacion: {
        titulo: "Cómo se implementa en un estudio o una consultora",
        texto: "Empezamos por una especialidad o un tipo de trabajo, con uno o dos socios y quienes lo hacen todos los días. Las conversaciones son cortas, sobre casos reales, y dejan escrito qué miran y por qué. Cada socio aprueba el criterio de su área. Antes de cargar un documento se define qué información de clientes se usa y quién puede verla. El sistema contable, el de gestión de casos y el correo siguen siendo los mismos.",
        fases: [
          {
            titulo: "Radar",
            texto: "Tres o cuatro horas con los socios y un informe con un plan a dos años: con qué área empezar, qué tarea conviene y qué deja cada ola."
          },
          {
            titulo: "Ola 0",
            texto: "Tres meses. El brain con el criterio de una especialidad, los permisos por cliente y una primera skill en uso, por ejemplo el borrador de un informe."
          },
          {
            titulo: "Ola 1",
            texto: "Tres meses más para el día a día: respuestas a clientes, fichas de cada cuenta y propuestas."
          },
          {
            titulo: "Ola 2",
            texto: "Tres meses más para sumar otras especialidades y el seguimiento de horas y resultados por cliente."
          }
        ]
      },
      faq: {
        titulo: "Preguntas frecuentes",
        items: [
          {
            pregunta: "¿Qué pasa con la información confidencial de los clientes?",
            respuesta: "Antes de cargar nada se define qué información se usa, con qué autorización y quién puede verla. Los permisos son por persona y por cliente, y queda registro de lo que hace cada skill. El secreto profesional y lo que firmaste con cada cliente marcan el límite."
          },
          {
            pregunta: "¿La IA puede firmar o dar una opinión profesional?",
            respuesta: "La opinión y la firma son del profesional. Central IA prepara el borrador, muestra de dónde sale cada dato y señala lo que no pudo confirmar."
          },
          {
            pregunta: "¿Cómo se evita que invente una norma o un fallo?",
            respuesta: "Cada borrador muestra sus fuentes, y una cita sin fuente queda marcada para revisar. Aun así puede haber errores: por eso un profesional controla cada cita antes de que el documento salga."
          },
          {
            pregunta: "¿Hay que cambiar el sistema contable o el de gestión?",
            respuesta: "Se siguen usando los mismos. Central IA trabaja con esa información y con los documentos, mails y planillas del equipo. En el Radar se define qué conectar primero."
          },
          {
            pregunta: "¿Sirve para un estudio pequeño?",
            respuesta: "Sí. Cuando los socios atienden clientes, escribir su criterio les saca de encima las consultas que se repiten. Se empieza con una sola tarea, la que más se repite."
          },
          {
            pregunta: "¿Y si cada cliente es distinto?",
            respuesta: "Cambian el caso y los datos. La forma de analizarlo, lo que se controla y cómo se presenta se repiten, y eso es lo que se escribe."
          },
          {
            pregunta: "¿Qué pasa con quienes recién empiezan?",
            respuesta: "Siguen aprendiendo con casos reales. Tienen a mano el criterio de los socios y el porqué de cada corrección, y el socio dedica su tiempo a enseñar lo que no está escrito."
          },
          {
            pregunta: "¿Cómo se empieza?",
            respuesta: "Con el diagnóstico en línea, que es gratis: respondes unas preguntas y ves en qué punto está tu empresa y por dónde conviene empezar. Para avanzar sigue el Radar, tres o cuatro horas con los socios y un informe con el plan a dos años. Después se implementa por olas de tres meses. El Radar tiene precio fijo y cada ola se cotiza con alcance cerrado antes de empezar."
          }
        ]
      },
      cierre: {
        titulo: "Empieza por el diagnóstico de tu estudio",
        texto: "Responde unas preguntas sobre cómo trabaja tu equipo con los documentos, los clientes y las propuestas, y mira por dónde empezar con IA. Después, si quieres, armamos gratis tu plan. Si prefieres conversarlo, agenda una reunión."
      }
    },
    {
      clave: "distribucion-mayorista",
      blog: "distribucion-mayorista",
      nombre: "Distribución mayorista",
      resumen: "Distribuidoras y mayoristas: el criterio para tomar pedidos, cuidar clientes, cobrar y armar el reparto, escrito y al alcance de todo el equipo.",
      meta: {
        titulo: "IA para distribuidoras y mayoristas | INNOV.AS",
        descripcion: "IA para distribuidoras y mayoristas: pedidos, clientes que compran menos, cobranzas, stock y reparto, preparados con el criterio de tu equipo para revisar."
      },
      h1: "IA para distribuidoras y mayoristas",
      respuesta: "Una distribuidora atiende a muchos clientes que compran poco y seguido. El resultado depende de detalles que conoce la gente con más años: cómo pide cada uno, a quién esperar con un pago, qué entrega va primero. INNOV.AS conversa con ventas, depósito, compras y cobranzas, escribe ese criterio y lo carga en Central IA. Desde ahí, las skills arman pedidos, avisan qué cliente compra menos y preparan el reparto. El precio, el crédito y la salida de cada camión los decide una persona.",
      datos: [
        {
          texto: "En una encuesta a empresas distribuidoras, hecha por una publicación de la asociación de mayoristas de Estados Unidos, el 25% informa pilotos o usos de IA en atención al cliente, el 24% en precios y márgenes, el 22% en stock y demanda, el 19% en ventas y el 13% en logística y entregas. Hubo 426 respuestas, y entre 349 y 412 según el área. La patrocinaron empresas de tecnología, y el informe no detalla de qué países son las respuestas.",
          fuente: "MDM y NAW, En qué áreas invierten en IA más de 400 distribuidoras (en inglés)",
          url: "https://www.descartes.com/sites/default/files/media/documents/2026-05/MDM-NAW-Research-Paper-In-Pursuit-of-Value-Where-400-Distributors-are-Investing-in-AI-Today-April-2026.pdf",
          anio: 2026,
          region: "Estados Unidos",
          grafico: {
            tipo: "barras",
            dibujo: "pallets",
            titulo: "Distribuidoras encuestadas que informan pilotos o usos de IA, por área",
            items: [
              {
                etiqueta: "Atención al cliente",
                valor: 25
              },
              {
                etiqueta: "Precios y márgenes",
                valor: 24
              },
              {
                etiqueta: "Stock y demanda",
                valor: 22
              },
              {
                etiqueta: "Ventas",
                valor: 19
              },
              {
                etiqueta: "Logística y entregas",
                valor: 13
              }
            ]
          }
        },
        {
          texto: "En Brasil, el 16,6% de las empresas de comercio mayorista con diez o más personas ocupadas usaba IA en 2025. En el total de las empresas de ese tamaño fue el 17,5%. La pregunta se hizo solo a las que tienen especialistas o área de tecnología, y el porcentaje se calcula sobre todas.",
          fuente: "OCDE, Acceso y uso de TIC en las empresas, con datos de Cetic.br",
          url: "https://data-explorer.oecd.org/vis?df%5Bds%5D=dsDisseminateFinalDMZ&df%5Bid%5D=DSD_ICT_B%40DF_BUSINESSES&df%5Bag%5D=OECD.STI.DEP&dq=BRA.A.G14_B.PT_ENT.G46%2B_T.S_GE10&pd=2025%2C2025&to%5BTIME_PERIOD%5D=false",
          anio: 2025,
          region: "Brasil",
          grafico: {
            tipo: "barras",
            dibujo: "camiones",
            titulo: "Empresas de Brasil con diez o más personas ocupadas que usan IA",
            items: [
              {
                etiqueta: "Comercio mayorista",
                valor: 16.6
              },
              {
                etiqueta: "Total de las empresas",
                valor: 17.5
              }
            ]
          }
        },
        {
          texto: "En España, el 37,8% de las empresas de comercio mayorista con diez o más empleados y conexión a internet usaba IA en el primer trimestre de 2026. En el total de las empresas de ese tamaño con conexión a internet fue el 33,6%.",
          fuente: "INE, Encuesta sobre el uso de TIC y del comercio electrónico en las empresas",
          url: "https://www.ine.es/jaxi/Tabla.htm?L=0&tpx=83040",
          anio: 2026,
          region: "España",
          grafico: {
            tipo: "barras",
            dibujo: "cajas",
            titulo: "Empresas de España con diez o más empleados y conexión a internet que usan IA",
            items: [
              {
                etiqueta: "Comercio mayorista",
                valor: 37.8
              },
              {
                etiqueta: "Total de las empresas",
                valor: 33.6
              }
            ]
          }
        }
      ],
      dolores: {
        titulo: "Dónde se va el tiempo en una distribuidora",
        items: [
          {
            titulo: "El pedido se escribe dos veces",
            texto: "El cliente lo manda en un audio y alguien lo vuelve a cargar en el sistema. Si dice lo de siempre, hay que encontrar a quien sepa qué es lo de siempre."
          },
          {
            titulo: "El cliente deja de comprar y nadie lo nota",
            texto: "El total del mes cierra bien. Adentro hay un comercio que pidió la mitad y otro que ya le compra a la competencia."
          },
          {
            titulo: "El informe para la marca sale a último momento",
            texto: "Cada una lo quiere con su formato. Se llega a la reunión con la planilla recién terminada y sin tiempo de leerla."
          },
          {
            titulo: "El reparto está en la cabeza de una persona",
            texto: "Sabe quién recibe temprano, dónde no entra el camión y qué se carga último. El día que falta, las entregas vuelven."
          },
          {
            titulo: "Se le cobra a quien uno se acuerda",
            texto: "Hay cientos de cuentas chicas con saldo. A quién esperar y a quién no depende de con quién se hable."
          },
          {
            titulo: "El producto quieto aparece cuando está por vencer",
            texto: "Todos miran lo que falta. Lo que sobra espera en un estante hasta el próximo recuento."
          }
        ]
      },
      procesos: {
        titulo: "Qué procesos de una distribuidora se pueden automatizar con IA",
        bajada: "El sistema de gestión guarda los datos. Alrededor queda el trabajo de leer mensajes, comparar listas, avisar y preguntar. Las skills preparan esa parte con las reglas de tu empresa.",
        areas: [
          {
            nombre: "Toma de pedidos",
            tareas: [
              "Mensajes, audios y fotos convertidos en un pedido",
              "Productos con el nombre que usa cada cliente",
              "Faltantes y reemplazos posibles",
              "Cantidades fuera de lo habitual"
            ],
            skill: "El pedido llega armado, con las dudas marcadas y la pregunta al cliente ya redactada. Quien toma pedidos lo confirma antes de cargarlo."
          },
          {
            nombre: "Ventas y clientes",
            tareas: [
              "Clientes que bajan su ritmo de compra",
              "Líneas que un cliente dejó de llevar",
              "Resumen antes de cada visita",
              "Motivos de las bajas, anotados por el vendedor"
            ],
            skill: "Cada vendedor empieza la semana con una lista corta y un motivo por cliente. A quién visitar y qué ofrecer lo decide él, dentro de lo que fijó la gerencia."
          },
          {
            nombre: "Compras y marcas",
            tareas: [
              "Informe de ventas con el formato de cada marca",
              "Productos que se frenan",
              "Vencimientos próximos y condiciones de devolución",
              "Temas para la próxima negociación"
            ],
            skill: "La skill ordena los números y señala lo que no cierra. Compras controla, elige qué compartir y decide qué se vuelve a pedir."
          },
          {
            nombre: "Depósito y reparto",
            tareas: [
              "Pedidos agrupados por zona y por vehículo",
              "Horarios y condiciones de cada cliente",
              "Entregas que ya fallaron antes",
              "Cambios cuando un camión no sale"
            ],
            skill: "La propuesta de reparto aplica las reglas que escribió quien lo arma hoy. Esa persona la ajusta y da la salida."
          },
          {
            nombre: "Cobranzas y administración",
            tareas: [
              "Cuentas ordenadas por prioridad",
              "Promesas de pago sin cumplir",
              "Reclamos que frenan un cobro",
              "Mensajes con el tono que pide cada cliente"
            ],
            skill: "Cobranzas abre el día con la lista y los mensajes preparados. Dar más plazo o frenar una entrega es una decisión de la persona autorizada."
          }
        ]
      },
      consola: {
        eyebrow: "Skills en marcha",
        titulo: "Lo que sabe tu gente con más años, en cada pedido y en cada reparto",
        rotulo: "Ejemplo ilustrativo · datos inventados",
        nota: "Y quien tiene permiso puede preguntarle a Central IA qué se acordó con un cliente o con una marca.",
        rotulos: {
          enMarcha: "En marcha",
          listo: "Listo",
          antes: "Antes",
          ahora: "Ahora"
        },
        skills: [
          {
            pestana: "Pedidos",
            nombre: "Pedido desde un audio",
            disparador: "Cuando un cliente manda un mensaje",
            pasos: [
              "Escucha el audio",
              "Reconoce los productos",
              "Revisa el stock",
              "Arma el pedido"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Cliente",
                    "Almacén de la esquina"
                  ],
                  [
                    "Pedido",
                    "6 productos, 14 cajas"
                  ],
                  [
                    "A confirmar",
                    "Agua de 2 litros sin stock"
                  ]
                ]
              },
              {
                texto: "Hola, ya tenemos tu pedido para mañana. No queda agua de 2 litros. Te podemos mandar la de 1,5 litros, como la última vez. Avísanos si te sirve."
              },
              {
                acciones: {
                  si: "Enviar pregunta",
                  no: "Editar",
                  hecho: "Pregunta enviada",
                  descartado: "En edición"
                }
              },
              {
                fuente: "Lista de reemplazos aprobada por ventas"
              }
            ],
            antes: "12 minutos por pedido",
            ahora: "2 minutos de revisión"
          },
          {
            pestana: "Clientes",
            nombre: "Clientes que compran menos",
            disparador: "Cada lunes a las 7:30",
            pasos: [
              "Compara con el ritmo de cada cliente",
              "Descarta lo estacional",
              "Busca el motivo",
              "Arma la lista por vendedor"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Autoservicio Norte",
                    "Sin pedidos hace 3 semanas"
                  ],
                  [
                    "Kiosco Plaza",
                    "Dejó de llevar galletas"
                  ],
                  [
                    "Bar del Puerto",
                    "Reclamo sin respuesta"
                  ]
                ]
              },
              {
                texto: "Conviene empezar por Bar del Puerto: la compra bajó después de un reclamo por dos cajas rotas que sigue abierto."
              },
              {
                acciones: {
                  si: "Pasar al vendedor",
                  no: "Revisar",
                  hecho: "Con el vendedor",
                  descartado: "En revisión"
                }
              }
            ],
            antes: "A fin de mes, si alguien miraba",
            ahora: "Todos los lunes"
          },
          {
            pestana: "Reparto",
            nombre: "Reparto de mañana",
            disparador: "Cada día a las 17:00, con los pedidos cerrados",
            pasos: [
              "Toma los pedidos confirmados",
              "Aplica horarios y condiciones",
              "Reparte la carga",
              "Señala lo que no entra"
            ],
            resultado: [
              {
                barras: [
                  {
                    etiqueta: "Camión 1, carga ocupada",
                    valor: 92
                  },
                  {
                    etiqueta: "Camión 2, carga ocupada",
                    valor: 78
                  }
                ]
              },
              {
                filas: [
                  [
                    "Recibe antes de las 9:00",
                    "Panadería Sol, va primera"
                  ],
                  [
                    "No entra",
                    "1 pedido sin urgencia"
                  ]
                ]
              },
              {
                acciones: {
                  si: "Pasar a depósito",
                  no: "Ajustar",
                  hecho: "En depósito",
                  descartado: "En ajuste"
                }
              }
            ],
            antes: "2 horas por tarde",
            ahora: "25 minutos de revisión"
          },
          {
            pestana: "Cobranzas",
            nombre: "Cobranzas del día",
            disparador: "Cada día a las 8:00",
            pasos: [
              "Reúne saldos y promesas",
              "Revisa los reclamos",
              "Ordena por prioridad",
              "Prepara los mensajes"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Para escribir",
                    "18 cuentas"
                  ],
                  [
                    "Para llamar",
                    "4 cuentas"
                  ],
                  [
                    "En espera",
                    "2, con un reclamo abierto"
                  ]
                ]
              },
              {
                texto: "Hola, te escribimos por la factura que venció el martes. Si ya hiciste el pago, mándanos el comprobante y lo registramos hoy."
              },
              {
                acciones: {
                  si: "Enviar mensajes",
                  no: "Editar",
                  hecho: "Mensajes enviados",
                  descartado: "En edición"
                }
              }
            ],
            antes: "Media mañana para armar la lista",
            ahora: "15 minutos de revisión"
          }
        ]
      },
      decisiones: {
        titulo: "Decisiones que hoy dependen de quién esté",
        bajada: "El sistema muestra el saldo, el stock y el pedido. Qué hacer con eso lo sabe la gente, y cada uno lo resuelve a su manera hasta que se escribe.",
        rotuloHoy: "Hoy",
        rotuloCon: "Con Central IA",
        items: [
          {
            titulo: "Con qué reemplazar un faltante",
            hoy: "Se manda algo parecido y a veces vuelve.",
            con: "Está escrito qué acepta cada cliente y cuándo hay que preguntarle antes."
          },
          {
            titulo: "A qué cliente visitar primero",
            hoy: "Se sigue el recorrido de siempre.",
            con: "El vendedor ve quién cambió su forma de comprar y por qué podría ser, y arma su recorrido."
          },
          {
            titulo: "Cuándo se le entrega a quien debe",
            hoy: "Ventas dice que sí y cobranzas dice que no.",
            con: "Las dos áreas ven la misma regla y la misma cuenta. La excepción la aprueba quien corresponde y queda anotada."
          },
          {
            titulo: "Qué pedido puede esperar a mañana",
            hoy: "Lo resuelve quien carga el camión.",
            con: "La propuesta ya distingue lo urgente de lo que puede esperar, con el motivo a la vista."
          },
          {
            titulo: "Cuándo dejar de comprar un producto",
            hoy: "Se vuelve a pedir porque siempre se pidió.",
            con: "Compras ve el movimiento, los clientes que lo llevan y lo que acepta la marca antes de decidir."
          }
        ]
      },
      implementacion: {
        titulo: "Cómo se implementa en una distribuidora",
        texto: "Empezamos por una zona, una línea de productos o un grupo de clientes, con las personas que los atienden todos los días. Las conversaciones son cortas y sobre casos reales: un pedido confuso, una entrega que volvió, una cuenta difícil. Cada área aprueba sus reglas antes de usarlas. Tus clientes siguen pidiendo como hoy, y el sistema de gestión sigue siendo el mismo.",
        fases: [
          {
            titulo: "Radar",
            texto: "Tres o cuatro horas con la dirección y un informe con un plan a dos años: qué tarea conviene primero, qué datos hacen falta y qué deja cada ola."
          },
          {
            titulo: "Ola 0",
            texto: "Tres meses. El brain con el criterio de un área, los permisos de cada puesto y una primera skill en uso, por ejemplo el armado de pedidos."
          },
          {
            titulo: "Ola 1",
            texto: "Tres meses más para sumar ventas y cobranzas: clientes que compran menos, prioridades y mensajes."
          },
          {
            titulo: "Ola 2",
            texto: "Tres meses más para el reparto, el stock y los informes para las marcas."
          }
        ]
      },
      faq: {
        titulo: "Preguntas frecuentes",
        items: [
          {
            pregunta: "¿Mis clientes tienen que cambiar la forma de pedir?",
            respuesta: "No. Pueden seguir con mensajes, llamadas o con su vendedor. Lo que cambia es lo que pasa después: el pedido llega armado para que tu equipo lo revise. En el Radar se define por qué canal empezar."
          },
          {
            pregunta: "¿Qué pasa si interpreta mal un pedido?",
            respuesta: "Puede pasar, y por eso una persona confirma antes de cargarlo. Lo dudoso aparece marcado, y cada corrección sirve para mejorar la lista de nombres y reemplazos."
          },
          {
            pregunta: "¿Hay que cambiar el sistema de gestión?",
            respuesta: "Se sigue usando el mismo. Central IA trabaja con esa información y con los mensajes, las planillas y los documentos del equipo. En el Radar se revisa qué conectar primero."
          },
          {
            pregunta: "¿Reemplaza a los vendedores?",
            respuesta: "El vendedor conoce al cliente, lo visita y negocia. Central IA le prepara la información y le saca trabajo de carga, para que llegue a cada visita sabiendo qué cambió."
          },
          {
            pregunta: "¿Quién decide los precios y el crédito?",
            respuesta: "Las personas que los deciden hoy. La skill muestra la regla y los datos, y una excepción necesita la aprobación de quien esté autorizado."
          },
          {
            pregunta: "¿Las marcas pueden ver los datos de mis clientes?",
            respuesta: "Solo lo que decidas compartir. Se escribe qué recibe cada marca y qué queda en la empresa, y una persona aprueba cada envío."
          },
          {
            pregunta: "¿Sirve si vendemos miles de productos?",
            respuesta: "Sí. Se empieza por una línea o por un grupo de clientes, se ordenan esos nombres y códigos, y se suma el resto cuando eso ya funciona."
          },
          {
            pregunta: "¿Cómo se empieza?",
            respuesta: "Con el diagnóstico en línea, que es gratis: respondes unas preguntas y ves en qué punto está tu empresa y por dónde conviene empezar. Para avanzar sigue el Radar, tres o cuatro horas con la dirección y un informe con el plan a dos años. Después se implementa por olas de tres meses. El Radar tiene precio fijo y cada ola se cotiza con alcance cerrado antes de empezar."
          }
        ]
      },
      cierre: {
        titulo: "Empieza por el diagnóstico de tu distribuidora",
        texto: "Responde unas preguntas sobre cómo trabaja tu equipo con los pedidos, los clientes y el reparto, y mira por dónde empezar con IA. Después, si quieres, armamos gratis tu plan. Si prefieres conversarlo, agenda una reunión."
      }
    }
  ],
}
