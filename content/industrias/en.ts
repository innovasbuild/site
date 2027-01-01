import type { ContenidoIndustrias } from "./types.ts"

export const industrias: ContenidoIndustrias = {
  ui: {
    indice: {
      eyebrow: "Industries",
      titulo: "Industries",
      seccion: "Pick your industry",
      bajada:
        "Every industry has its own repeated decisions and its own judgment. Pick yours and see how we turn it into work that gets done on its own, with a person who approves.",
    },
    breadcrumbInicio: "Home",
    ctaDiagnostico: "Take the free AI assessment",
    ctaReunion: "Book a 30-minute conversation",
    verArticulos: "Blog articles on this industry",
    verIndustria: "How we work with this industry",
    datosTitulo: "How your industry uses AI",
    fuente: "Source",
    nuevaPestana: "opens in a new tab",
    invitacion: {
      titulo: "See where your company stands",
      acento: "your company",
      texto:
        "Answer a few questions and, in a few minutes, see where your company stands with AI and which opportunity to take on first. Then, if you want it, we build your plan for free.",
      oportunidades: "Opportunities we look at in your industry",
    },
  },
  lista: [
    {
      clave: "agroindustria",
      blog: "agroindustria-granos",
      nombre: "Grain agribusiness",
      resumen: "Grain elevators, flour mills, crushers and feed plants: buying, quality and sales criteria written down and applied every day.",
      meta: {
        titulo: "AI for agribusiness: grain elevators and mills | INNOV.AS",
        descripcion: "AI for grain elevators, mills and feed plants: your buying, quality and sales criteria written down, and the repetitive work done for you, with approval."
      },
      h1: "AI for grain agribusiness",
      respuesta: "For companies that buy, store, process and sell grain, INNOV.AS writes down the buying, quality and commercial criteria that usually live in two or three people's heads, and loads them into AI Central. Skills built on that brain reconcile the paperwork for every truck, draft the weekly buying plan and the morning desk report, and leave each one ready for a person to approve. Your team stops rebuilding spreadsheets, and the business stops depending on whoever happens to know.",
      datos: [
        {
          texto: "In Argentina, 29.9% of the food SMEs surveyed use at least one AI technology. Across the whole survey, which covers manufacturing and software, it's 41.6%. It reached 402 companies with 10 to 249 people in late 2025. With fewer companies in each sector, the food figure is less precise than the total.",
          fuente: "CEPE Di Tella and Fundar, Encuesta nacional sobre adopción de IA en Pequeñas y Medianas Empresas de la Argentina",
          url: "https://nadia.ar/extras/nadia_encuesta_pymesARG2026.pdf",
          anio: 2026,
          region: "Argentina",
          grafico: {
            tipo: "barras",
            dibujo: "silos",
            titulo: "SMEs surveyed in Argentina that use AI",
            items: [
              {
                etiqueta: "Food",
                valor: 29.9
              },
              {
                etiqueta: "All SMEs surveyed",
                valor: 41.6
              }
            ]
          }
        },
        {
          texto: "On the farm side, 16% of the Argentine growers surveyed already use AI, and another 29% plan to. Universidad Austral conducted the interviews in 2025, and the report doesn't say what counts as using AI.",
          fuente: "Universidad Austral, Encuesta sobre las Necesidades del Productor Agropecuario (ENPA) 2025",
          url: "https://www.austral.edu.ar/wp-content/uploads/2026/11/Informe-y-presentaciones-ENPA-2025.pdf",
          anio: 2025,
          region: "Argentina",
          grafico: {
            tipo: "barras",
            dibujo: "espigas",
            titulo: "Growers surveyed in Argentina, by use of AI",
            items: [
              {
                etiqueta: "Already use it",
                valor: 16
              },
              {
                etiqueta: "Plan to use it",
                valor: 29
              }
            ]
          }
        },
        {
          texto: "In the European Union, 12.5% of food, beverage and tobacco manufacturers with ten or more people employed used AI in 2025. Across all companies of that size, it was 20%.",
          fuente: "Eurostat, Artificial intelligence by NACE Rev. 2 activity",
          url: "https://ec.europa.eu/eurostat/databrowser/view/isoc_eb_ain2/default/table?lang=en",
          anio: 2025,
          region: "European Union",
          grafico: {
            tipo: "barras",
            dibujo: "bolsas",
            titulo: "Companies in the European Union with ten or more people employed that use AI",
            items: [
              {
                etiqueta: "Food, beverages and tobacco",
                valor: 12.5
              },
              {
                etiqueta: "All companies",
                valor: 20
              }
            ]
          }
        }
      ],
      dolores: {
        titulo: "Where the time goes in a grain business",
        items: [
          {
            titulo: "Buying decisions live in one person",
            texto: "How much to buy, from whom and at what price is often decided by a single merchandiser working from a dashboard they built themselves. When that person is away, buying either stalls or happens blind."
          },
          {
            titulo: "Four documents per truck that have to agree",
            texto: "The waybill, the scale ticket, the grade analysis and the settlement all have to match. When they don't, the difference gets argued with the grower by hand, one truck at a time, in the middle of harvest."
          },
          {
            titulo: "Every lab keeps its own spreadsheet",
            texto: "Each plant logs moisture, protein and foreign material in its own file, with different names for the same thing. Pulling together the quality of a lot or a whole season takes days."
          },
          {
            titulo: "The desk report is rebuilt by hand every morning",
            texto: "Position, prices, bin inventory and sales commitments are copied from several files before the market opens, by the same person who then has to make the call."
          },
          {
            titulo: "Margins show up after they matter",
            texto: "Results by channel arrive weeks after month end. By then grain costs have moved and the price list is still catching up."
          },
          {
            titulo: "Barter, collections and freight on side spreadsheets",
            texto: "Grain-for-inputs barter is settled in a spreadsheet next to the grower account, export receipts are matched from email, and freight invoices are checked by sampling."
          }
        ]
      },
      procesos: {
        titulo: "Which grain processes can be automated",
        bajada: "Every area has work that repeats daily. A skill does it using your company's written criteria and leaves anything that goes outside ready for a person to approve.",
        areas: [
          {
            nombre: "Origination and buying",
            tareas: [
              "Daily position by grain and by plant",
              "Bin inventory with the quality of what was received",
              "Buying plan with origin, volume and terms",
              "Tracking unpriced contracts and pending pricings"
            ],
            skill: "The buying skill pulls together position, inventory and sales commitments, applies the written buying criteria and drafts the week's plan. The head of origination approves it before anyone goes out to bid."
          },
          {
            nombre: "Receiving and quality",
            tareas: [
              "Reconciling waybill, scale ticket, grade analysis and settlement",
              "Shrink for moisture, drying and cleaning within written tolerances",
              "Premiums and discounts by the grade standard for each grain",
              "One naming standard for every plant's lab"
            ],
            skill: "When a truck is unloaded, the skill cross-checks the four documents and flags anything out of tolerance. What matches closes on its own, and discrepancies go to the grower once someone in quality has reviewed them."
          },
          {
            nombre: "Trading desk and sales",
            tareas: [
              "Daily desk report",
              "Order entry and credit checks",
              "Matching lots to destinations by spec",
              "A record of what was decided each season"
            ],
            skill: "Every morning the skill has the desk report ready, and when an order comes in it checks the customer's credit limit. Sales releases what falls within the rule and decides on the rest."
          },
          {
            nombre: "Finance and administration",
            tareas: [
              "Grower settlements and account balances",
              "Grain-for-inputs barter inside the grower account",
              "Matching export receipts to sales",
              "Checking freight invoices against trips and rates",
              "Results by channel at month end"
            ],
            skill: "The skill reads payment notices, finds the matching sale and proposes the match. It also checks every freight invoice against the trip and the agreed rate. Treasury approves before anything is posted or disputed."
          },
          {
            nombre: "Plant, certifications and access",
            tareas: [
              "Certification records and audit prep",
              "User onboarding and offboarding by plant",
              "Permission exceptions"
            ],
            skill: "The skill keeps records current and assembles each audit file from what already exists. Onboarding and offboarding follow a written rule, and the area lead approves any exception."
          }
        ]
      },
      consola: {
        eyebrow: "Skills at work",
        titulo: "Repetitive work, handled by a skill",
        rotulo: "Illustrative example · made-up data",
        nota: "And when someone needs something specific, like a grower's average quality last season, they just ask AI Central.",
        rotulos: {
          enMarcha: "Running",
          listo: "Done",
          antes: "Before",
          ahora: "Now"
        },
        skills: [
          {
            pestana: "Buying",
            nombre: "Weekly buying plan",
            disparador: "Runs Mondays at 7:00 am",
            pasos: [
              "Reads position and bin inventory",
              "Checks the quality of recent deliveries",
              "Adds up sales commitments",
              "Applies the written buying criteria"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Short",
                    "4,200 t of bread wheat"
                  ],
                  [
                    "Suggested origin",
                    "Growers in the northern area"
                  ],
                  [
                    "Terms",
                    "Spot, minimum protein 10.5"
                  ]
                ]
              },
              {
                archivo: "Buying plan · week 49.xlsx"
              },
              {
                acciones: {
                  si: "Approve the plan",
                  no: "Review",
                  hecho: "Plan approved",
                  descartado: "Back to origination"
                }
              },
              {
                fuente: "Buying criteria, version approved by management"
              }
            ],
            antes: "24 hours a month",
            ahora: "2 hours of review"
          },
          {
            pestana: "Trucks",
            nombre: "Truck reconciliation",
            disparador: "When an unload closes",
            pasos: [
              "Reads the waybill and scale ticket",
              "Pulls the grade analysis",
              "Calculates shrink, premiums and discounts",
              "Compares against the grower settlement"
            ],
            resultado: [
              {
                barras: [
                  {
                    etiqueta: "Match",
                    valor: 92
                  },
                  {
                    etiqueta: "Discrepancy",
                    valor: 8
                  }
                ]
              },
              {
                texto: "14 trucks out of tolerance, with the detail for each one."
              },
              {
                acciones: {
                  si: "Send discrepancies",
                  no: "Review",
                  hecho: "Sent to growers",
                  descartado: "Held for review"
                }
              }
            ],
            antes: "150 hours a month",
            ahora: "30 hours of review"
          },
          {
            pestana: "Desk",
            nombre: "Morning desk report",
            disparador: "Every day at 7:30 am",
            pasos: [
              "Collects each plant's files",
              "Updates position and prices",
              "Compares with yesterday's close",
              "Builds the report"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Soybean position",
                    "Short 1,800 t"
                  ],
                  [
                    "Spot wheat",
                    "Up USD 3/t"
                  ],
                  [
                    "To decide today",
                    "Price 2 corn contracts"
                  ]
                ]
              },
              {
                acciones: {
                  si: "Publish",
                  no: "Edit",
                  hecho: "Published to the desk",
                  descartado: "Being edited"
                }
              }
            ],
            antes: "2 hours a day",
            ahora: "15 minutes of reading"
          },
          {
            pestana: "Collections",
            nombre: "Export receipt matching",
            disparador: "When a payment notice arrives",
            pasos: [
              "Reads the payment notice",
              "Finds the sale and the shipment",
              "Matches amount, date and exchange rate",
              "Flags differences"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Sale",
                    "Shipment 112, soybean meal"
                  ],
                  [
                    "Received",
                    "USD 486,300"
                  ],
                  [
                    "Difference",
                    "USD 1,200 in bank fees"
                  ]
                ]
              },
              {
                acciones: {
                  si: "Approve the match",
                  no: "Review",
                  hecho: "Posted",
                  descartado: "Left for treasury"
                }
              }
            ],
            antes: "30 hours a month",
            ahora: "5 hours of review"
          }
        ]
      },
      decisiones: {
        titulo: "Decisions that stop depending on one person",
        bajada: "We listen to whoever makes the call today, management approves the criteria, they are written into the brain, and every skill applies them from there.",
        rotuloHoy: "Today",
        rotuloCon: "With AI Central",
        items: [
          {
            titulo: "How much to buy this week, and from whom",
            hoy: "One person decides with a dashboard of their own. When they're out, nobody is quite sure what the rule is.",
            con: "The buying criteria are written and approved. The plan arrives drafted and the merchandiser decides on it."
          },
          {
            titulo: "Which lot goes to which destination",
            hoy: "Whoever knows the blends and each customer's specs by heart decides it.",
            con: "Every destination's specs are written down and the skill proposes the lot that meets them."
          },
          {
            titulo: "Which grower discrepancy to accept",
            hoy: "It is argued case by case, over the phone, at the height of harvest.",
            con: "Tolerances are written down. Anything inside them closes on its own, and the rest arrives with the detail needed to decide."
          },
          {
            titulo: "Which order gets released",
            hoy: "Orders arrive on paper and credit is checked by hand.",
            con: "The credit limit is a rule. Orders within it are released automatically and sales decides on the rest."
          },
          {
            titulo: "What to do when the market turns",
            hoy: "It rests on the experience of the managers who lived through the last crisis.",
            con: "What was decided each season is written down with the reasoning, ready for whoever joins tomorrow."
          }
        ]
      },
      implementacion: {
        titulo: "How it is implemented",
        texto: "We start by interviewing the people who hold the criteria: whoever buys, whoever knows the blends, whoever sets commercial terms. Those criteria are written down, approved by management and stored in the brain. In parallel we clean up the data you already have, such as position, lab spreadsheets and settlements, so every skill works from a single version. Your existing systems stay where they are.",
        fases: [
          {
            titulo: "Radar",
            texto: "Three to four hours with the leadership team and a report with a two-year plan: which processes to take on first and what each wave delivers."
          },
          {
            titulo: "Wave 0",
            texto: "Three months. The brain with your buying and desk criteria, permissions by person, area and plant, and a first business process running, such as the weekly buying plan or the desk report."
          },
          {
            titulo: "Wave 1",
            texto: "Three more months on the area the Radar points to, for example receiving and sales: truck reconciliation, order credit checks and export receipt matching."
          },
          {
            titulo: "Wave 2",
            texto: "Three more months on the next area, for example finance and plant: freight, barter inside the grower account, user access and audit prep."
          }
        ]
      },
      faq: {
        titulo: "Frequently asked questions",
        items: [
          {
            pregunta: "Is our buying, pricing and grower data secure?",
            respuesta: "Each person sees only what their role, area and plant allow, under permissions your company sets. Every answer shows its source, everything a skill does is logged, and nothing leaves the company until a person approves it."
          },
          {
            pregunta: "What systems does it connect to?",
            respuesta: "The ones you already use: your ERP or management system, your grain accounting software, lab spreadsheets, email and shared files, plus the documents you already issue, such as waybills and settlements. AI Central works on top of what exists, so there is no system to replace."
          },
          {
            pregunta: "How long until something is running?",
            respuesta: "Wave 0 takes three months and ends with a first process running, such as the weekly buying plan or the morning desk report. Each later wave adds processes over another three months."
          },
          {
            pregunta: "Who owns the company's criteria?",
            respuesta: "Your company does. The criteria are written into your own brain, approved by management, and can be read, corrected and audited at any time. INNOV.AS writes them down with your team, and they remain yours."
          },
          {
            pregunta: "What happens if our best merchandiser leaves?",
            respuesta: "That is exactly the risk this approach reduces. What that person knows is written down while they are still there, using real past decisions, and stays available to whoever takes over. The skill keeps proposing with the same criteria."
          },
          {
            pregunta: "How do we get started?",
            respuesta: "With the free online assessment: you answer a few questions and see where your company stands and where to start. The next step is the Radar, three to four hours with your leadership team and a report with a two-year plan. From there, we implement in three-month waves. The Radar has a fixed price, and each wave is quoted with a fixed scope before it starts."
          },
          {
            pregunta: "Does it replace our merchandisers or quality team?",
            respuesta: "Skills take on the repetitive work: gathering data, reconciling documents, drafting proposals. Merchandisers and quality staff keep the decisions and approve everything that leaves the company."
          },
          {
            pregunta: "Is it only for mills and processors, or for elevators too?",
            respuesta: "It fits any company that buys, stores, processes or sells grain: country elevators, brokers, flour mills, oilseed crushers and feed plants. The skills differ for each, and the method is the same."
          }
        ]
      },
      cierre: {
        titulo: "Start with an AI assessment of your company",
        texto: "Answer a few questions and see where to start with AI in your grain operation. Then, if you want it, we build your AI plan for free. If you would rather talk it through, book a meeting."
      }
    },
    {
      clave: "salud",
      nombre: "Healthcare",
      resumen: "Clinics, hospitals, imaging centers, labs and health plans: the same administrative criteria at every site.",
      meta: {
        titulo: "AI for clinics, hospitals and health plans | INNOV.AS",
        descripcion: "AI for clinics, hospitals, labs and health plans: scheduling, authorizations and billing run on the same criteria at every site, and a person always decides."
      },
      h1: "AI for clinics, hospitals and health plans",
      respuesta: "Healthcare organizations often run on administrative rules that change with the site or the person at the desk: how an appointment is booked, which documents an authorization needs, what gets checked before billing. INNOV.AS writes those rules down in AI Central, where skills use them to draft answers, check requests and set discrepancies aside for a person to resolve. Clinical decisions always stay with a healthcare professional.",
      datos: [
        {
          texto: "Of 2,506 hospitals that answered a 2025 survey, 58% used AI for at least one billing or claims task. The most common was simplifying or automating billing, at 54%.",
          fuente: "KFF, with data from the American Hospital Association survey",
          url: "https://www.kff.org/health-costs/about-six-in-ten-surveyed-hospitals-used-ai-for-billing-or-claims-purposes-in-2025/",
          anio: 2026,
          region: "United States",
          grafico: {
            tipo: "proporcion",
            titulo: "Six in ten US hospitals surveyed used AI for billing or claims",
            figura: "hospital",
            cuenta: 6,
            de: 10
          }
        },
        {
          texto: "More than 4,200 physicians in Mexico, Colombia, Peru, Chile and Argentina answered a survey. Three in ten frequently use AI to support research, teaching or diagnosis.",
          fuente: "FUNSALUD and Central Media, Médico Digital en Latinoamérica 2026, published by Saludiario",
          url: "https://www.saludiario.com/medico-digital-en-latinoamerica-2026-resultados-del-primer-estudio-regional-realizado-por-funsalud-y-central-media/",
          anio: 2026,
          region: "Latin America",
          grafico: {
            tipo: "proporcion",
            titulo: "Three in ten physicians surveyed use AI frequently",
            figura: "persona",
            cuenta: 3,
            de: 10
          }
        }
      ],
      dolores: {
        titulo: "Where the time goes in a healthcare organization",
        items: [
          {
            titulo: "Booking depends on who picks up",
            texto: "Every provider has their own scheduling conditions, and they tend to live in the memory of whoever runs the calendar. When an appointment is canceled, someone calls down a list to fill the slot while the phone keeps ringing."
          },
          {
            titulo: "\"The other site told me something else\"",
            texto: "Requirements and coverage changes go out by email or memo, and sites often catch up at different times. The patient gets two answers to the same question and has to ask again."
          },
          {
            titulo: "The authorization comes back over one missing document",
            texto: "Every procedure and every payer asks for different paperwork. When the gap only surfaces at review, the request is returned and rebuilt, and the patient waits without knowing where it stands."
          },
          {
            titulo: "Errors surface as denials",
            texto: "Services, authorizations and contract rates are often compared by hand before billing. Whatever slips through comes back weeks later, when piecing the case together takes even longer."
          },
          {
            titulo: "Whoever negotiated the contract is the one who knows it",
            texto: "Terms are spread across appendices, emails and shared folders. Questions keep going to the same person, and new hires learn how things work the same way."
          },
          {
            titulo: "Each site measures in its own way",
            texto: "Occupancy, no-shows and wait times are pulled from several systems for every meeting. If each site calculates them differently, leadership debates the number before it gets to the decision."
          }
        ]
      },
      procesos: {
        titulo: "Which healthcare administration processes can be automated",
        bajada: "Providers and payers share much of the same administrative work. A skill prepares it using your organization's written rules, and a person approves what goes out. Health questions always go to a professional.",
        areas: [
          {
            nombre: "Scheduling and front desk",
            tareas: [
              "Booking, confirming and rescheduling appointments",
              "Offering slots that open up",
              "Sending approved preparation instructions",
              "Telling patients which documents to bring"
            ],
            skill: "The skill takes the request, applies the rules for the specialty and the coverage, and suggests times. The scheduling team handles exceptions. Any mention of a symptom or an emergency goes to a person right away."
          },
          {
            nombre: "Patient and member services",
            tareas: [
              "Questions about procedures, requirements and coverage",
              "Status of a request or a reimbursement",
              "Sorting complaints and assigning an owner",
              "One answer across every site and channel"
            ],
            skill: "The skill separates administrative questions from health questions, finds the current information and drafts a reply with its source in view. Someone on the service team reviews it and sends it."
          },
          {
            nombre: "Authorizations and medical review",
            tareas: [
              "Checking documents by procedure and coverage",
              "Finding the rule currently in force",
              "Summarizing the request for the decision-maker",
              "Recording the reason for each decision"
            ],
            skill: "Whoever submits the request learns what is missing before sending it, and whoever receives it sees it complete, with the rule alongside. An authorized person approves or denies, and clinical cases go to a medical reviewer."
          },
          {
            nombre: "Billing and payer contracts",
            tareas: [
              "Matching services, authorizations and codes",
              "Checking rates against the current contract",
              "Gathering the documents each claim requires",
              "Tracking denials and their causes"
            ],
            skill: "Ahead of each submission, the skill compares every service with the contract terms and sets aside those that don't match, with the reason for each. The billing team corrects them and approves what gets submitted."
          },
          {
            nombre: "Leadership and sites",
            tareas: [
              "Indicators calculated the same way at every site",
              "A summary of deviations for each meeting",
              "Looking up current procedures and memos",
              "A guide to how things work for new hires"
            ],
            skill: "The skill gathers each site's totals, applies a single definition and summarizes what changed. It works with totals, without patient data, and leadership decides what to do and who owns it."
          }
        ]
      },
      consola: {
        eyebrow: "Skills at work",
        titulo: "Administrative work arrives ready to review",
        rotulo: "Illustrative example · made-up data",
        nota: "And when someone needs something specific, like which documents a contract requires for a procedure, they just ask AI Central.",
        rotulos: {
          enMarcha: "Running",
          listo: "Done",
          antes: "Before",
          ahora: "Now"
        },
        skills: [
          {
            pestana: "Billing",
            nombre: "Pre-submission check",
            disparador: "Three days before each submission",
            pasos: [
              "Takes the services for the period",
              "Matches them to authorizations and codes",
              "Compares rates with the contract",
              "Sets aside those with differences"
            ],
            resultado: [
              {
                barras: [
                  {
                    etiqueta: "Ready to submit",
                    valor: 94
                  },
                  {
                    etiqueta: "With differences",
                    valor: 6
                  }
                ]
              },
              {
                texto: "72 services to correct, with the reason for each one."
              },
              {
                acciones: {
                  si: "Send to billing",
                  no: "Review",
                  hecho: "With the billing team",
                  descartado: "Held for review"
                }
              },
              {
                fuente: "Current contract, terms approved by management"
              }
            ],
            antes: "60 hours a month",
            ahora: "12 hours of review"
          },
          {
            pestana: "Authorizations",
            nombre: "Request ready for a decision",
            disparador: "When a request comes in",
            pasos: [
              "Identifies the procedure and coverage",
              "Checks the documents",
              "Finds the rule in force",
              "Summarizes it for the decision-maker"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Procedure",
                    "Knee MRI"
                  ],
                  [
                    "Documents",
                    "3 of 4 requirements"
                  ],
                  [
                    "Missing",
                    "Report from the prior study"
                  ]
                ]
              },
              {
                acciones: {
                  si: "Request what's missing",
                  no: "Review",
                  hecho: "Request sent",
                  descartado: "Passed to a team member"
                }
              },
              {
                fuente: "Requirements by procedure, version approved by medical review"
              }
            ],
            antes: "20 minutes per request",
            ahora: "5 minutes of review"
          },
          {
            pestana: "Scheduling",
            nombre: "Slots that open up",
            disparador: "When an appointment is canceled",
            pasos: [
              "Spots the open slot",
              "Reads the specialty's rules",
              "Checks the waiting list",
              "Prepares the approved message"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Open slot",
                    "Thursday 10:30 am, cardiology"
                  ],
                  [
                    "On the waiting list",
                    "4 people"
                  ],
                  [
                    "Order",
                    "By request date"
                  ]
                ]
              },
              {
                acciones: {
                  si: "Offer the slot",
                  no: "Edit",
                  hecho: "Offered to the first person",
                  descartado: "Being edited"
                }
              }
            ],
            antes: "15 minutes of calls",
            ahora: "1 minute to approve"
          },
          {
            pestana: "Sites",
            nombre: "Weekly site summary",
            disparador: "Mondays at 7:00 am",
            pasos: [
              "Gathers each site's totals",
              "Checks that they are complete",
              "Applies the same definitions",
              "Flags what moved"
            ],
            resultado: [
              {
                filas: [
                  [
                    "North site",
                    "No-shows 18%, up 5 points"
                  ],
                  [
                    "Downtown site",
                    "Within expectations"
                  ],
                  [
                    "To decide",
                    "Reminders at the North site"
                  ]
                ]
              },
              {
                archivo: "Site summary · week 49.pdf"
              },
              {
                acciones: {
                  si: "Send to leadership",
                  no: "Edit",
                  hecho: "Sent",
                  descartado: "Being edited"
                }
              }
            ],
            antes: "8 hours a week",
            ahora: "30 minutes of reading"
          }
        ]
      },
      decisiones: {
        titulo: "Decisions that stop changing from site to site",
        bajada: "We listen to the people who handle these cases every day. Leadership approves the criteria, they are written down with an owner, and every site starts from the same place.",
        rotuloHoy: "Today",
        rotuloCon: "With AI Central",
        items: [
          {
            titulo: "Which messages go straight to a person",
            hoy: "Whoever is on the phone recognizes them, based on experience.",
            con: "The list of cases that always go to a person is written down and approved by a healthcare professional."
          },
          {
            titulo: "When an authorization request is complete",
            hoy: "Each person checks what they remember about that payer.",
            con: "The requirements for each procedure are in view. Missing documents are requested up front, and an authorized person decides."
          },
          {
            titulo: "Which differences to correct before billing",
            hoy: "It depends on how much time is left before the deadline and who is reviewing.",
            con: "The checks for each contract are written down. Billing gets every difference explained and decides what to submit."
          },
          {
            titulo: "Which terms apply to each contract",
            hoy: "People look for the latest email or ask whoever negotiated it.",
            con: "There is one current version, with an owner and permissions over who sees the rates."
          },
          {
            titulo: "Which change at a site needs a decision",
            hoy: "It comes up at the monthly meeting, if the sites' numbers can be compared at all.",
            con: "Each indicator has a single definition and an agreed range. Leadership hears about whatever falls outside it."
          }
        ]
      },
      implementacion: {
        titulo: "How it is implemented in a healthcare organization",
        texto: "We start with work that can be organized without patient data: scheduling rules, requirements by procedure, contracts and internal procedures. We interview the people who work in scheduling, authorizations and billing, and write the criteria with them. Management approves the administrative side, and the medical director approves anything that touches care. Permissions are settled with your legal and IT teams before any system holding patient data is connected.",
        fases: [
          {
            titulo: "Radar",
            texto: "Three to four hours with the leadership team and a report with a two-year plan: which department and site to take on first, and what each wave delivers."
          },
          {
            titulo: "Wave 0",
            texto: "Three months. The brain with one department's rules, permissions by person, department and site, and a first process running, such as contract lookups or scheduling for one specialty."
          },
          {
            titulo: "Wave 1",
            texto: "Three more months on the area the Radar points to, for example authorization paperwork and the pre-billing check for one contract, with denials tracked month by month."
          },
          {
            titulo: "Wave 2",
            texto: "Three more months to bring what worked to other sites and contracts, and to add comparable indicators for leadership."
          }
        ]
      },
      faq: {
        titulo: "Frequently asked questions",
        items: [
          {
            pregunta: "What happens with patient data?",
            respuesta: "Health data is sensitive, so the work starts with tasks that don't need it. When a process does require it, permissions are settled beforehand with your legal and IT teams. Each person sees only what their role, department and site allow, and everything a skill does is logged."
          },
          {
            pregunta: "Does the AI diagnose or recommend treatment?",
            respuesta: "The skills handle administrative work: scheduling, paperwork, billing, contracts and indicators. Diagnosis, treatment and any question about someone's health always stay with a professional."
          },
          {
            pregunta: "Can it approve or deny an authorization?",
            respuesta: "An authorized person always makes that decision. The skill checks that the request is complete, shows the rule in force and prepares a summary. A medical reviewer sees clinical cases, and the reason for each decision is recorded."
          },
          {
            pregunta: "Does it connect to our scheduling system and medical records?",
            respuesta: "AI Central works with the systems you already use, such as scheduling, billing, email and shared files. The Radar looks at which ones are worth connecting and with what permissions. Medical records are connected only if the process needs them and your organization approves it."
          },
          {
            pregunta: "Does it replace front desk or scheduling staff?",
            respuesta: "Skills take on requests that follow a rule, such as rescheduling an appointment or explaining which documents to bring. Front desk staff focus on people who need help and on cases that fall outside the rules."
          },
          {
            pregunta: "Does it work for both providers and health plans?",
            respuesta: "Yes. A clinic, hospital or lab often starts with scheduling or the pre-billing check. A health plan often starts with member questions or authorizations. The method is the same, and the rules are each organization's own."
          },
          {
            pregunta: "Do we have to start at every site at once?",
            respuesta: "It works best to start with one department, one site or one contract. Wave 0 takes three months and ends with a first process running. With that result in hand, you decide which site comes next."
          },
          {
            pregunta: "How do we get started?",
            respuesta: "With the free online assessment: you answer a few questions and see where your company stands and where to start. The next step is the Radar, three to four hours with your leadership team and a report with a two-year plan. From there, we implement in three-month waves. The Radar has a fixed price, and each wave is quoted with a fixed scope before it starts."
          }
        ]
      },
      cierre: {
        titulo: "Start with an AI assessment of your organization",
        texto: "Answer a few questions, no patient data needed, and see where to start with AI in your administrative work. Then, if you want it, we build your AI plan for free. If you would rather talk it through, book a meeting."
      }
    },
    {
      clave: "manufactura",
      blog: "industria-manufacturera",
      nombre: "Manufacturing",
      resumen: "Manufacturers that build to order or to spec: technical and commercial judgment, written down and within reach of sales, quality and the plant.",
      meta: {
        titulo: "AI for manufacturing companies | INNOV.AS",
        descripcion: "AI for made-to-order manufacturers: quotes, supplier questionnaires, audits and complaints prepared with your experts' judgment, and a person always decides."
      },
      h1: "AI for manufacturing companies",
      respuesta: "Every custom job teaches a manufacturer something: which material held up, what it really cost, what the customer insisted on. INNOV.AS interviews the people who carry that experience, writes it down and loads it into AI Central. From there, skills prepare quotes, fill in supplier questionnaires and pull together the history of a batch. Your technical team signs off on technical matters, and a person decides every price, reply and shipment.",
      datos: [
        {
          texto: "Leaving out software companies, 36.4% of the manufacturing SMEs surveyed in late 2025 use at least one AI technology. Of those that do, 55.9% apply it in marketing and sales, 38.6% in administration and 28.3% in production and services.",
          fuente: "CEPE Di Tella and Fundar, Encuesta nacional sobre adopción de IA en Pequeñas y Medianas Empresas de la Argentina",
          url: "https://nadia.ar/extras/nadia_encuesta_pymesARG2026.pdf",
          anio: 2026,
          region: "Argentina",
          grafico: {
            tipo: "barras",
            titulo: "Among SMEs that use AI, sales and administration are ahead of the plant",
            items: [
              {
                etiqueta: "Marketing and sales",
                valor: 55.9
              },
              {
                etiqueta: "Administration",
                valor: 38.6
              },
              {
                etiqueta: "Production and services",
                valor: 28.3
              }
            ]
          }
        },
        {
          texto: "One in three industrial companies surveyed in 2025 invests in AI, mostly in basic applications. Eight in ten plan to invest regularly over the next five years.",
          fuente: "Unión Industrial Argentina and Accenture, Reinventarse con Inteligencia: cómo construir la Fábrica 2030",
          url: "https://www.accenture.com/content/dam/accenture/final/accenture-com/document-fy26/q3/Reinventarse-Con-Inteligencia-Como-Construir-La-Fabrica-2030.pdf",
          anio: 2026,
          region: "Argentina",
          grafico: {
            tipo: "proporcion",
            titulo: "One in three industrial companies surveyed invests in AI",
            figura: "fabrica",
            cuenta: 1,
            de: 3
          }
        },
        {
          texto: "In a survey of more than 140 manufacturers, quality is the area where AI is used most, at 62%. Production follows at 57%, and logistics and supply chain at 49%.",
          fuente: "Deloitte, AI in Manufacturing 2026",
          url: "https://www.deloitte.com/ch/en/Industries/industrial-construction/perspectives/ai-in-manufacturing.html",
          anio: 2026,
          region: "Several regions",
          grafico: {
            tipo: "barras",
            titulo: "Quality leads in an international survey",
            items: [
              {
                etiqueta: "Quality",
                valor: 62
              },
              {
                etiqueta: "Production",
                valor: 57
              },
              {
                etiqueta: "Logistics and supply chain",
                valor: 49
              }
            ]
          }
        }
      ],
      dolores: {
        titulo: "Where the time goes in a made-to-order plant",
        items: [
          {
            titulo: "Two people know which product fits which use",
            texto: "Sales asks, the plant asks, and the customer waits. The answer often sits with someone who has seen that case before, and it rarely gets written down for the next one."
          },
          {
            titulo: "Every custom quote starts from a blank page",
            texto: "You may well have made something very similar last year, but nobody can find it. Costs get requested again, the margin gets debated again, and the price arrives after the customer has compared others."
          },
          {
            titulo: "New customer, new supplier questionnaire",
            texto: "They want certificates, policies and process data you already sent to someone else, in a different form. Someone in quality fills it in by hand between other tasks."
          },
          {
            titulo: "Audit prep happens at the last minute",
            texto: "The records exist, scattered across folders, spreadsheets and paper. In the weeks before the audit, the team drops other work to chase signatures and evidence."
          },
          {
            titulo: "One complaint means piecing the batch back together",
            texto: "Raw material, machine, shift, checks and shipping often live in different places. Before anyone can look for the cause, someone has to work out what happened, and the customer wants an answer."
          },
          {
            titulo: "A new line starts up and the office stays the same size",
            texto: "Each new product brings more purchase orders, more dates and more \"where's my order?\" calls. The same office team handles them, with the same spreadsheets."
          }
        ]
      },
      procesos: {
        titulo: "Which manufacturing processes can be automated with AI",
        bajada: "This is the work around production, the kind that runs on emails, spreadsheets, forms and documents. A skill can read, compare and prepare it, so your team gets something ready to review.",
        areas: [
          {
            nombre: "Quoting and engineering",
            tareas: [
              "Reading the request, its drawings and its specs",
              "Asking the customer for missing details",
              "Finding similar jobs and how they turned out",
              "Drafting the quote with current costs and margins"
            ],
            skill: "The skill builds the draft from work you've already done. Engineering confirms it can be made, sales sets the price, and only then does the quote go out."
          },
          {
            nombre: "Supplier approval and audits",
            tareas: [
              "Answers to customer questionnaires",
              "Certificates and their expiration dates",
              "Evidence for each requirement of the standard",
              "Follow-up on open actions"
            ],
            skill: "Each approved answer is stored with the document behind it, ready for the next form. The skill gives early notice of anything about to expire. The quality team reviews and signs."
          },
          {
            nombre: "Quality and complaints",
            tareas: [
              "Logging the complaint and the batch",
              "Raw material, production and shipping history",
              "Other batches from the same source",
              "A draft report for the customer"
            ],
            skill: "When a complaint comes in, the skill gathers what was recorded about the batch and points out the gaps. The cause, the reply and any decision to hold product belong to the quality team."
          },
          {
            nombre: "Orders and deliveries",
            tareas: [
              "Purchase orders compared with the quote",
              "Promised dates checked against available materials",
              "A list of orders at risk",
              "A draft update for the customer"
            ],
            skill: "The skill catches differences in price, quantity or date before an order reaches production. Sales and the plant agree on priorities from the same list."
          },
          {
            nombre: "Purchasing and suppliers",
            tareas: [
              "Price requests to suppliers",
              "Offers compared with agreed terms",
              "Follow-up on pending deliveries",
              "Claims over out-of-spec raw material"
            ],
            skill: "The skill ranks offers by the criteria your purchasing team set and keeps track of what each supplier promised. The buyer decides who gets the order."
          }
        ]
      },
      consola: {
        eyebrow: "Skills at work",
        titulo: "What your plant already knows, applied to today's order",
        rotulo: "Illustrative example · made-up data",
        nota: "And when sales needs something specific, like which material was recommended for a similar use, they just ask AI Central.",
        rotulos: {
          enMarcha: "Running",
          listo: "Done",
          antes: "Before",
          ahora: "Now"
        },
        skills: [
          {
            pestana: "Quotes",
            nombre: "Custom quote",
            disparador: "When a price request comes in",
            pasos: [
              "Reads the request and its drawing",
              "Finds similar jobs",
              "Pulls current costs",
              "Applies the margin rule"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Request",
                    "Thermoformed tray, 20,000 units"
                  ],
                  [
                    "Similar jobs",
                    "3, the latest in October"
                  ],
                  [
                    "Still to ask",
                    "Operating temperature"
                  ]
                ]
              },
              {
                archivo: "Quote 1184 · draft.docx"
              },
              {
                acciones: {
                  si: "Send to engineering",
                  no: "Edit",
                  hecho: "Under technical review",
                  descartado: "Being edited"
                }
              },
              {
                fuente: "Margin rule by product family, approved by the head of sales"
              }
            ],
            antes: "2 days per quote",
            ahora: "40 minutes of review"
          },
          {
            pestana: "Questionnaires",
            nombre: "Customer questionnaire",
            disparador: "When a form arrives",
            pasos: [
              "Splits it into questions",
              "Finds the approved answer",
              "Attaches current evidence",
              "Marks what's missing"
            ],
            resultado: [
              {
                barras: [
                  {
                    etiqueta: "Answered",
                    valor: 85
                  },
                  {
                    etiqueta: "Pending",
                    valor: 15
                  }
                ]
              },
              {
                texto: "9 of 60 questions to complete. One certificate expires in 40 days."
              },
              {
                acciones: {
                  si: "Hand to quality",
                  no: "Review",
                  hecho: "With the quality team",
                  descartado: "Held for review"
                }
              }
            ],
            antes: "12 hours per form",
            ahora: "2 hours of review"
          },
          {
            pestana: "Complaints",
            nombre: "Batch history",
            disparador: "When a complaint is logged",
            pasos: [
              "Identifies the shipped batch",
              "Gathers raw material and checks",
              "Finds batches from the same source",
              "Drafts the report"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Batch",
                    "L-2291, afternoon shift"
                  ],
                  [
                    "Missing record",
                    "4:00 pm thickness check"
                  ],
                  [
                    "Same source",
                    "2 batches, 1 in the warehouse"
                  ]
                ]
              },
              {
                acciones: {
                  si: "Notify quality",
                  no: "Review",
                  hecho: "Quality notified",
                  descartado: "Held for review"
                }
              },
              {
                fuente: "Complaints procedure, version approved by the quality team"
              }
            ],
            antes: "6 hours gathering data",
            ahora: "30 minutes of reading"
          },
          {
            pestana: "Deliveries",
            nombre: "Orders at risk",
            disparador: "Every day at 7:00 am",
            pasos: [
              "Reads confirmed orders",
              "Checks materials and dates",
              "Sorts by the agreed priority",
              "Prepares the updates"
            ],
            resultado: [
              {
                filas: [
                  [
                    "On time",
                    "46 orders"
                  ],
                  [
                    "At risk",
                    "3, waiting on raw material"
                  ],
                  [
                    "To decide",
                    "Priority of order 5120"
                  ]
                ]
              },
              {
                archivo: "Orders at risk · December 3.xlsx"
              },
              {
                acciones: {
                  si: "Take to the meeting",
                  no: "Edit",
                  hecho: "On today's agenda",
                  descartado: "Being edited"
                }
              }
            ],
            antes: "1 hour a day of calls",
            ahora: "10 minutes of reading"
          }
        ]
      },
      decisiones: {
        titulo: "Decisions your plant has already made before",
        bajada: "Almost all of them have a precedent: another customer, another batch, another year. We recover the reasoning with the people who were there and put it in front of whoever has to decide now.",
        rotuloHoy: "Today",
        rotuloCon: "With AI Central",
        items: [
          {
            titulo: "Which material or product to recommend",
            hoy: "Everyone waits until the expert has a moment.",
            con: "Recommendations by use are written down, with their limits. The expert sees the new cases, and each answer adds to the guide."
          },
          {
            titulo: "What margin to quote",
            hoy: "Someone goes by the last quote they remember.",
            con: "The rule for each product family is in view, next to what was won and lost. Exceptions are authorized by the right person."
          },
          {
            titulo: "What you can tell a customer who audits you",
            hoy: "It's up to whoever fills in the form that day.",
            con: "Every statement has a current document behind it. New commitments go through management."
          },
          {
            titulo: "When a complaint reaches other batches",
            hoy: "It depends on what people remember about that week's production.",
            con: "Batches from the same source show up next to the complaint. The quality team decides whether to hold any."
          },
          {
            titulo: "Which order goes first when they can't all make it",
            hoy: "It often goes to the last customer who called.",
            con: "Priority follows a rule agreed between sales and the plant, and any change is recorded with its reason."
          }
        ]
      },
      implementacion: {
        titulo: "How it is implemented in a manufacturing company",
        texto: "We pick one product family and sit down with the people who know it: engineering, sales and quality. We go through real quotes, complaints and questionnaires so they can explain what they decided and why. That gets written down, approved by each owner and loaded with the right permissions. Your ERP stays exactly where it is.",
        fases: [
          {
            titulo: "Radar",
            texto: "Three to four hours with the leadership team and a report with a two-year plan: which product family and process to take on first, and what each wave delivers."
          },
          {
            titulo: "Wave 0",
            texto: "Three months. The brain with the technical and commercial judgment behind one product family, permissions for each department and a first skill in use, such as custom quoting."
          },
          {
            titulo: "Wave 1",
            texto: "Three more months on quality: questionnaire answers with their evidence, audit files and the batch history whenever a complaint comes in."
          },
          {
            titulo: "Wave 2",
            texto: "Three more months to add other product families or lines, and to track orders, purchasing and deliveries together."
          }
        ]
      },
      faq: {
        titulo: "Frequently asked questions",
        items: [
          {
            pregunta: "Do we have to replace our ERP or production system?",
            respuesta: "Your system remains the place where orders, stock and production are recorded. AI Central works with what you already use, including email, spreadsheets and shared files. The Radar looks at what is worth connecting first."
          },
          {
            pregunta: "Does AI replace our technical experts?",
            respuesta: "Their judgment is what makes everything else useful. Once they have approved it in writing, the rest of the team can settle everyday questions, and the experts spend their time on new cases, testing and demanding customers."
          },
          {
            pregunta: "Does it work if every order is different?",
            respuesta: "Yes. Orders change, but the questions, materials, checks and margin rules repeat. The skill brings up similar jobs and shows what's new about this one."
          },
          {
            pregunta: "Can it send a quote without anyone seeing it?",
            respuesta: "The skill leaves the draft ready and points out anything outside the rules. Engineering confirms the technical side, sales sets the price and a person approves sending it."
          },
          {
            pregunta: "What happens with our drawings, formulas and customer data?",
            respuesta: "Before any document is loaded, you define who can see it. Permissions are set by person and by department, so a formula can stay with the technical team alone. Everything a skill does is logged."
          },
          {
            pregunta: "Does it control machines or do predictive maintenance?",
            respuesta: "Our work is in the plant's office: quoting, quality, orders, purchasing and documentation. Machines and their controls stay as they are. If your plant systems already store data for each batch, it can be used to answer a complaint."
          },
          {
            pregunta: "What if our records are on paper or incomplete?",
            respuesta: "We start with what you have. Tracing a handful of complaints or quotes shows which records are missing and which are worth improving. People's judgment can be written down from day one."
          },
          {
            pregunta: "How do we get started?",
            respuesta: "With the free online assessment: you answer a few questions and see where your company stands and where to start. The next step is the Radar, three to four hours with your leadership team and a report with a two-year plan. From there, we implement in three-month waves. The Radar has a fixed price, and each wave is quoted with a fixed scope before it starts."
          }
        ]
      },
      cierre: {
        titulo: "Start with an AI assessment of your plant",
        texto: "Answer a few questions about how you quote, check and deliver, and see where to start with AI. Then, if you want it, we build your AI plan for free. If you would rather talk it through, book a meeting."
      }
    },
    {
      clave: "seguros",
      blog: "seguros",
      nombre: "Insurance",
      resumen: "Insurers and brokerages: claims and underwriting judgment, written down and applied to every case, with a person making the decision.",
      meta: {
        titulo: "AI for insurance companies and brokers | INNOV.AS",
        descripcion: "AI for insurers and brokers: claims, underwriting, renewals and agent questions prepared with your team's own judgment, and a person makes every decision."
      },
      h1: "AI for insurance companies and brokers",
      respuesta: "An insurer's results depend heavily on how it reads a risk and how it settles a claim. INNOV.AS interviews your underwriters and adjusters, puts that judgment in writing and loads it into AI Central. From there, skills build claim files, prepare quotes, organize renewals and draft the answer to each agent. An authorized person always decides on coverage, price and payment.",
      datos: [
        {
          texto: "Of 72 industry executives surveyed in early 2026, 51% say their organization uses AI in specific cases and 11% report advanced uses. Among the areas where they use or test it, customer service is mentioned most, at 76%, followed by claims at 47%, lead generation at 36% and underwriting at 26%.",
          fuente: "EY Argentina and CIDeS, Radar estratégico del ecosistema asegurador 2026",
          url: "https://www.ey.com/content/dam/ey-unified-site/ey-com/es-ar/insights/insurance/documents/ey-radar-estrategico-ecosistema-asegurador-2026.pdf",
          anio: 2026,
          region: "Argentina",
          grafico: {
            tipo: "barras",
            titulo: "Customer service is where AI is used or tested most",
            items: [
              {
                etiqueta: "Customer service",
                valor: 76
              },
              {
                etiqueta: "Claims",
                valor: 47
              },
              {
                etiqueta: "Lead generation",
                valor: 36
              },
              {
                etiqueta: "Underwriting",
                valor: 26
              }
            ]
          }
        },
        {
          texto: "44% of the insurers surveyed say they have successful AI use cases in claims, up from 13% a year earlier. More than half name lack of time as a constraint, and only 11% name lack of budget.",
          fuente: "AACS and CESSI, Índice de Maduración Digital 2026, as reported by iProUP",
          url: "https://www.iproup.com/economia-digital/73255-seguros-de-auto-con-ia-pagos-mas-rapidos-y-ahorro-por-poliza-a-medida",
          anio: 2026,
          region: "Argentina",
          grafico: {
            tipo: "cambio",
            titulo: "A larger share of insurers report AI success in claims",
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
          texto: "In a survey of 53 insurers and reinsurers, six in ten already run AI agents in production or are scaling them. Among adopters, 71% go no further than systems that need human approval at set checkpoints.",
          fuente: "The Geneva Association, Navigating Agentic AI Adoption in Insurance",
          url: "https://www.genevaassociation.org/sites/default/files/2026-12/agentic_ai_summary.pdf",
          anio: 2026,
          region: "Several regions",
          grafico: {
            tipo: "proporcion",
            titulo: "Six in ten insurers surveyed already use AI agents",
            figura: "escudo",
            cuenta: 6,
            de: 10
          }
        }
      ],
      dolores: {
        titulo: "Where work gets stuck at an insurer or brokerage",
        items: [
          {
            titulo: "The claim is waiting on paperwork",
            texto: "First notices often come in incomplete. The analyst asks for one document, then another, and the policyholder feels that nobody is handling the case."
          },
          {
            titulo: "The hard cases always go to the same person",
            texto: "They have years of experience and know what to look for. When they're out, the case waits or gets handled differently, and none of that judgment is written down for anyone else."
          },
          {
            titulo: "The special risk takes too long and the agent goes elsewhere",
            texto: "Anything outside the standard rates needs an underwriter's eye. Between missing details and internal questions, the answer can come too late."
          },
          {
            titulo: "The same question comes in all day long",
            texto: "How's the claim going, was the policy issued, when does it expire. Agents ask through whatever channel is handy, and someone drops their work to look it up."
          },
          {
            titulo: "Renewals get attention when it's already too late",
            texto: "Expirations and overdue payments live in spreadsheets that get checked when there's time. Sometimes the client has already picked another insurer."
          },
          {
            titulo: "At the brokerage, comparing means copy and paste",
            texto: "Every insurer has its own portal and its own format. The same details get typed in several times, and coverage differences are left to explain over the phone."
          }
        ]
      },
      procesos: {
        titulo: "Which insurance processes can be automated with AI",
        bajada: "Most insurance work comes down to reading, comparing and replying. A skill can do that groundwork with your company's rules, so your team gets a case that's ready to decide.",
        areas: [
          {
            nombre: "Claims",
            tareas: [
              "Reading the notice and checking the policy",
              "A file built for each type of claim",
              "Requests for missing documents",
              "Similar past claims and signs to review"
            ],
            skill: "The skill builds the file and shows which criteria apply. Analysts see what needs attention first. An authorized person decides on coverage, amount and payment."
          },
          {
            nombre: "Underwriting and quotes",
            tareas: [
              "A summary of the risk and its missing details",
              "Similar risks and how they turned out",
              "Terms based on company guidelines",
              "A draft proposal"
            ],
            skill: "A risk outside the standard rates reaches the underwriter already analyzed. They accept it, decline it or change the terms, and their reasoning is kept for the next one."
          },
          {
            nombre: "Agents and policyholders",
            tareas: [
              "Status of policies, quotes and claims",
              "Terms and paperwork",
              "Endorsements and changes of details",
              "Complaints, routed to the right department"
            ],
            skill: "The skill finds the information, checks what the person asking is allowed to see and prepares the answer. A person sends it. Your agents still look after the client, with better information."
          },
          {
            nombre: "Renewals and collections",
            tareas: [
              "Expirations sorted by priority",
              "A renewal proposal for the agent",
              "Overdue payments and reminders",
              "The reasons clients leave"
            ],
            skill: "Every day the skill reviews the book and prepares the cases worth attention. Your team approves each proposal and decides the exceptions."
          },
          {
            nombre: "Brokerages and agencies",
            tareas: [
              "Quotes from several insurers in one format",
              "Differences in coverage, deductibles and exclusions",
              "A proposal for the client",
              "Tracking the book of business"
            ],
            skill: "The comparison comes out ready, with the differences explained. The account manager chooses what to recommend and talks it over with the client."
          }
        ]
      },
      consola: {
        eyebrow: "Skills at work",
        titulo: "Your best analysts' judgment, on every case that comes in",
        rotulo: "Illustrative example · made-up data",
        nota: "And when someone needs to know how a similar case was settled, they ask AI Central and see the precedent.",
        rotulos: {
          enMarcha: "Running",
          listo: "Done",
          antes: "Before",
          ahora: "Now"
        },
        skills: [
          {
            pestana: "Claims",
            nombre: "Claim file",
            disparador: "When a notice comes in",
            pasos: [
              "Reads the notice and photos",
              "Checks dates and coverage",
              "Builds the file for that line",
              "Prepares the request for what's missing"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Claim",
                    "4471, partial auto damage"
                  ],
                  [
                    "Policy",
                    "Active, with a deductible"
                  ],
                  [
                    "Missing",
                    "Repair shop estimate"
                  ]
                ]
              },
              {
                texto: "Hi, to move your claim forward we just need the repair shop's estimate. You can reply to this message with a photo."
              },
              {
                acciones: {
                  si: "Send request",
                  no: "Edit",
                  hecho: "Request sent",
                  descartado: "Being edited"
                }
              }
            ],
            antes: "50 minutes per notice",
            ahora: "8 minutes of review"
          },
          {
            pestana: "Underwriting",
            nombre: "Non-standard risk",
            disparador: "When an agent asks for a special quote",
            pasos: [
              "Summarizes the risk",
              "Finds similar cases",
              "Applies underwriting guidelines",
              "Prepares the proposal"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Risk",
                    "Furniture warehouse, 19,000 sq ft"
                  ],
                  [
                    "Similar cases",
                    "4, one with a claim"
                  ],
                  [
                    "To decide",
                    "Require a sprinkler system"
                  ]
                ]
              },
              {
                archivo: "Warehouse proposal · draft.docx"
              },
              {
                acciones: {
                  si: "Hand to underwriter",
                  no: "Review",
                  hecho: "With the underwriter",
                  descartado: "Held for review"
                }
              },
              {
                fuente: "Fire underwriting guidelines, approved by the chief underwriter"
              }
            ],
            antes: "3 hours per analysis",
            ahora: "35 minutes of review"
          },
          {
            pestana: "Renewals",
            nombre: "This week's expirations",
            disparador: "Every Monday at 8:00 am",
            pasos: [
              "Checks expirations",
              "Adds claims and payments",
              "Sorts by priority",
              "Prepares the proposal"
            ],
            resultado: [
              {
                barras: [
                  {
                    etiqueta: "Ready",
                    valor: 88
                  },
                  {
                    etiqueta: "To decide",
                    valor: 12
                  }
                ]
              },
              {
                texto: "50 policies expire within 30 days. 6 need a decision because of this year's claims."
              },
              {
                acciones: {
                  si: "Send to agents",
                  no: "Review",
                  hecho: "Proposals sent",
                  descartado: "Held for review"
                }
              }
            ],
            antes: "7 hours a week",
            ahora: "1 hour of review"
          },
          {
            pestana: "Comparison",
            nombre: "Compare insurers",
            disparador: "When the quotes arrive",
            pasos: [
              "Gathers the quotes",
              "Puts them in one format",
              "Marks differences and exclusions",
              "Builds the proposal"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Insurers",
                    "4 quotes"
                  ],
                  [
                    "Key difference",
                    "One excludes hail"
                  ],
                  [
                    "Missing",
                    "One insurer's deductible"
                  ]
                ]
              },
              {
                archivo: "Fleet comparison · 12 vehicles.xlsx"
              },
              {
                acciones: {
                  si: "Hand to account manager",
                  no: "Edit",
                  hecho: "With the account manager",
                  descartado: "Being edited"
                }
              }
            ],
            antes: "2 hours per comparison",
            ahora: "15 minutes of review"
          }
        ]
      },
      decisiones: {
        titulo: "Decisions that depend on who picks up the case",
        bajada: "Two similar cases deserve the same look. We write down how your company decides, with the people who do it best, and that judgment is there for the whole team.",
        rotuloHoy: "Today",
        rotuloCon: "With AI Central",
        items: [
          {
            titulo: "When a claim needs a second look",
            hoy: "Someone experienced notices, if the case reaches them.",
            con: "The signs your adjusters look for are written down and checked on every case. A person decides whether to investigate."
          },
          {
            titulo: "Which special risks to accept, and on what terms",
            hoy: "People ask the usual underwriter.",
            con: "The guidelines and similar cases are in view. Anything above a limit goes to someone who can authorize it."
          },
          {
            titulo: "Which documents to ask the policyholder for",
            hoy: "Every analyst has their own list.",
            con: "There's one list per type of claim, and everything is requested at once. Whatever isn't needed is no longer asked for."
          },
          {
            titulo: "Which renewals deserve the time",
            hoy: "The team starts with whichever expires first.",
            con: "Priority combines expiration, history and client value, using the rule set by the head of sales."
          },
          {
            titulo: "What to tell an agent",
            hoy: "It depends on who picks up.",
            con: "The answer comes from the real status and current terms. Sensitive matters are answered by the department responsible."
          }
        ]
      },
      implementacion: {
        titulo: "How it is implemented at an insurer or brokerage",
        texto: "We pick one line of business and one process, and work with the people who make the calls every day: adjusters, underwriters and account managers. We go back over closed cases to write down what they looked at and why. Each owner approves their part, and legal and IT define who sees what. Your policy and claims system stays the same.",
        fases: [
          {
            titulo: "Radar",
            texto: "Three to four hours with the leadership team and a report with a two-year plan: which line to start with, which process makes sense and what each wave delivers."
          },
          {
            titulo: "Wave 0",
            texto: "Three months. The brain with the judgment behind one line of business, permissions for each department and a first skill in use, such as the claim file."
          },
          {
            titulo: "Wave 1",
            texto: "Three more months for underwriting and agent support: special risks with the analysis ready, and questions answered with the real status."
          },
          {
            titulo: "Wave 2",
            texto: "Three more months to bring it to other lines or offices, and to add renewals, collections and closing reports."
          }
        ]
      },
      faq: {
        titulo: "Frequently asked questions",
        items: [
          {
            pregunta: "Does AI decide whether a claim gets paid?",
            respuesta: "An authorized person always makes that decision. The skill gathers the information, shows which criteria apply and points out anything missing or unusual. Whoever decides records their reason."
          },
          {
            pregunta: "Does it replace agents?",
            respuesta: "Agents are still the ones who know and advise the client. They get faster answers, early notice of expirations and proposals ready to discuss."
          },
          {
            pregunta: "Do we have to change our core system?",
            respuesta: "Policies and claims are still recorded where they always were. AI Central works with that information and with each department's documents, email and spreadsheets. The Radar defines what to connect first."
          },
          {
            pregunta: "What happens with policyholders' personal data?",
            respuesta: "It starts with defining who can see each piece of data, together with your legal and IT teams. Permissions are set by person and by department, and everything a skill does is logged. The first stage can leave health data out."
          },
          {
            pregunta: "Can it detect fraud?",
            respuesta: "It helps every case go through the same review. Your adjusters define which signs matter, and the skill looks for them and shows them. A sign opens a review by a person, who draws the conclusions."
          },
          {
            pregunta: "Does it work for a brokerage or agency?",
            respuesta: "Yes. The best starting point there is often comparing insurers or handling renewals, the tasks that take the most time away from clients."
          },
          {
            pregunta: "Is it a chatbot for policyholders?",
            respuesta: "It's a tool for your team. It prepares the work, finds information and leaves drafts for a person to review and send. What gets written down with your analysts also improves any service channel you already have."
          },
          {
            pregunta: "How do we get started?",
            respuesta: "With the free online assessment: you answer a few questions and see where your company stands and where to start. The next step is the Radar, three to four hours with your leadership team and a report with a two-year plan. From there, we implement in three-month waves. The Radar has a fixed price, and each wave is quoted with a fixed scope before it starts."
          }
        ]
      },
      cierre: {
        titulo: "Start with an AI assessment of your company",
        texto: "Answer a few questions about how you handle claims, quotes and your book of business, and see where to start with AI. Then, if you want it, we build your AI plan for free. If you would rather talk it through, book a meeting."
      }
    },
    {
      clave: "credito-fintech",
      nombre: "Lending and fintech",
      resumen: "Lenders, credit unions and fintechs: the judgment behind lending, collecting and restructuring, written down and applied to every case, so your team decides with everything in view.",
      meta: {
        titulo: "AI for lenders and lending fintechs | INNOV.AS",
        descripcion: "AI for lenders and lending fintechs: applications, borderline cases, collections and complaints prepared with your team's judgment and ready to decide."
      },
      h1: "AI for lenders and lending fintechs",
      respuesta: "A lender's results come down to whom it lends to, on what terms, and how it treats customers who fall behind. INNOV.AS interviews your analysts and collectors, puts that judgment in writing and loads it into AI Central. From there, skills build loan files, prepare cases for the committee, organize collections and draft the answer to each customer. AI Central doesn't approve, decline or restructure loans. That stays with your authorized staff or the rules you already use.",
      datos: [
        {
          texto: "Of 112 fintech companies surveyed in Argentina, 79% already use AI and another 19% plan to in the short term. 68% describe their implementations as one-off or area-level. Most of the challenges they name are internal, such as a lack of specialized talent and data management. Payment services and software are the most common activities in the sample.",
          fuente: "Cámara Argentina Fintech, IA en la Industria Fintech",
          url: "https://camarafintech.org/wp-content/uploads/2026/01/Informe-CAF-l-IA-en-la-Industria-Fintech-1.pdf",
          anio: 2026,
          region: "Argentina",
          grafico: {
            tipo: "proporcion",
            titulo: "Eight in ten fintechs surveyed already use AI",
            figura: "edificio",
            cuenta: 8,
            de: 10
          }
        },
        {
          texto: "In a global survey of 352 fintechs and financial institutions, 79% are using, piloting or developing AI for process automation and 73% for customer support. For fraud detection it's 57%, and for credit risk, 54%.",
          fuente: "Cambridge Centre for Alternative Finance, The 2026 Global AI in Financial Services Report",
          url: "https://www.jbs.cam.ac.uk/wp-content/uploads/2026/05/ccaf-2026-04-28-global-ai-in-financial-services-report-2.pdf",
          anio: 2026,
          region: "Several regions",
          grafico: {
            tipo: "barras",
            titulo: "Selected AI uses among the financial firms surveyed",
            items: [
              {
                etiqueta: "Process automation",
                valor: 79
              },
              {
                etiqueta: "Customer support",
                valor: 73
              },
              {
                etiqueta: "Fraud detection",
                valor: 57
              },
              {
                etiqueta: "Credit risk",
                valor: 54
              }
            ]
          }
        },
        {
          texto: "Of the fintechs surveyed in Mexico, 77% use AI, up from 60% a year earlier. 45% already build it into their core processes and products.",
          fuente: "Finnovista, Fintech Radar México 2026",
          url: "https://www.finnosummit.com/wp-content/uploads/2026/02/Finnovista_Fintech_Radar_Mexico_2026.pdf",
          anio: 2026,
          region: "Mexico",
          grafico: {
            tipo: "cambio",
            titulo: "AI use is growing among the fintechs surveyed in Mexico",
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
        titulo: "Where work gets stuck at a lending company",
        items: [
          {
            titulo: "The application comes back over one document",
            texto: "Something is missing or a detail doesn't match. You ask, wait and ask again, and the customer finds the money elsewhere."
          },
          {
            titulo: "Borderline cases always go to the same person",
            texto: "The score settles the clear ones. Whatever falls in between goes to the most experienced analyst, and none of that judgment is written down for anyone else."
          },
          {
            titulo: "Someone who forgot and someone who can't pay get the same message",
            texto: "The list is sorted by days past due and everyone hears the same thing. The customer who needed a different conversation stops answering."
          },
          {
            titulo: "Every collector offers a different plan",
            texto: "When a customer asks to restructure, one collector checks, another improvises and another says no. Two customers in the same situation get different answers."
          },
          {
            titulo: "The same question comes in all day long",
            texto: "How much do I owe, how do I pay it off early, why was I charged this. Answering means checking the system, the contract and sometimes another department."
          },
          {
            titulo: "The committee debates the numbers instead of deciding",
            texto: "The portfolio report is built by hand and arrives at the last minute. Much of the meeting goes into working out why an indicator moved."
          }
        ]
      },
      procesos: {
        titulo: "Which lending and collections processes can be automated with AI",
        bajada: "Between the score and the decision there's a lot of reading, comparing and writing. A skill can do that groundwork with your company's rules, so your team gets a case that's ready to resolve.",
        areas: [
          {
            nombre: "Applications and analysis",
            tareas: [
              "Reading the application and documents",
              "Details that are missing or don't match",
              "Similar cases and how they turned out",
              "A summary for the analyst or committee"
            ],
            skill: "The skill builds the file and shows which criteria apply. The analyst approves, declines or asks for more, and the reasoning is kept for the next case."
          },
          {
            nombre: "Collections",
            tareas: [
              "The day's cases sorted by priority",
              "Payment history and promises",
              "A message that fits the situation",
              "Payment plan options"
            ],
            skill: "Each collector gets their cases with the history in view and a message ready. A person approves the contact and decides what to offer."
          },
          {
            nombre: "Service and complaints",
            tareas: [
              "Balances, installments and early payoff",
              "Explaining a charge",
              "Questions and complaints with their deadlines in view",
              "Routing to the right department"
            ],
            skill: "The skill finds the information, checks what the person asking is allowed to see and prepares an answer in plain language. A person reviews and sends it."
          },
          {
            nombre: "Compliance and prevention",
            tareas: [
              "Expired documents in customer files",
              "Transactions that need a review",
              "Background for the analyst",
              "A record of what was reviewed"
            ],
            skill: "The skill prepares the case using the red flags your team defined. The compliance officer analyzes it, decides and reports when required."
          },
          {
            nombre: "Portfolio and reporting",
            tareas: [
              "Data from several systems in one report",
              "Checks on totals and differences",
              "Changes by product and by vintage",
              "Material for the committee and investors"
            ],
            skill: "The report arrives with the checks done and the changes flagged. Risk completes the explanation, and the meeting is used to decide."
          }
        ]
      },
      consola: {
        eyebrow: "Skills at work",
        titulo: "Your best analysts' judgment, on every case that comes in",
        rotulo: "Illustrative example · made-up data",
        nota: "And anyone with permission can ask AI Central how a similar case was resolved.",
        rotulos: {
          enMarcha: "Running",
          listo: "Done",
          antes: "Before",
          ahora: "Now"
        },
        skills: [
          {
            pestana: "Applications",
            nombre: "Loan file",
            disparador: "When an application comes in",
            pasos: [
              "Reads the application and documents",
              "Cross-checks the details",
              "Builds the file for that product",
              "Prepares the request for what's missing"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Application",
                    "2086, working capital"
                  ],
                  [
                    "Details",
                    "All match except the address"
                  ],
                  [
                    "Missing",
                    "November bank statement"
                  ]
                ]
              },
              {
                texto: "Hi, to move your application forward we just need your November bank statement. Could you also confirm your current address?"
              },
              {
                acciones: {
                  si: "Send request",
                  no: "Edit",
                  hecho: "Request sent",
                  descartado: "Being edited"
                }
              }
            ],
            antes: "40 minutes per application",
            ahora: "7 minutes of review"
          },
          {
            pestana: "Analysis",
            nombre: "Case for the committee",
            disparador: "When a case lands in the gray area",
            pasos: [
              "Summarizes the customer's situation",
              "Finds similar cases",
              "Applies the credit policy",
              "Prepares the summary"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Customer",
                    "Distributor, 6 years in business"
                  ],
                  [
                    "Similar cases",
                    "5, one with late payments"
                  ],
                  [
                    "To decide",
                    "Ask for collateral or lower the amount"
                  ]
                ]
              },
              {
                archivo: "Committee summary · draft.docx"
              },
              {
                acciones: {
                  si: "Hand to analyst",
                  no: "Review",
                  hecho: "With the analyst",
                  descartado: "Held for review"
                }
              },
              {
                fuente: "Business lending policy, approved by the head of risk"
              }
            ],
            antes: "2 hours per case",
            ahora: "25 minutes of review"
          },
          {
            pestana: "Collections",
            nombre: "Today's cases",
            disparador: "Every business day at 8:00 am",
            pasos: [
              "Checks payments and promises",
              "Sorts by priority",
              "Summarizes each history",
              "Prepares the messages"
            ],
            resultado: [
              {
                barras: [
                  {
                    etiqueta: "Ready",
                    valor: 85
                  },
                  {
                    etiqueta: "To decide",
                    valor: 15
                  }
                ]
              },
              {
                texto: "40 customers to contact today. 6 asked for a payment plan and need a decision."
              },
              {
                acciones: {
                  si: "Hand to the team",
                  no: "Review",
                  hecho: "With the team",
                  descartado: "Held for review"
                }
              }
            ],
            antes: "2 hours a day",
            ahora: "20 minutes of review"
          },
          {
            pestana: "Complaints",
            nombre: "Disputed charge",
            disparador: "When a complaint comes in",
            pasos: [
              "Identifies the loan and the charge",
              "Checks the transactions",
              "Finds the terms that apply",
              "Prepares the answer"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Complaint",
                    "Installment charged twice"
                  ],
                  [
                    "Transactions",
                    "2 debits on December 5"
                  ],
                  [
                    "Proposed",
                    "Refund one debit"
                  ]
                ]
              },
              {
                texto: "Hi, we looked into your complaint and you're right: your December installment was charged twice. We'll refund one of the charges."
              },
              {
                acciones: {
                  si: "Send answer",
                  no: "Edit",
                  hecho: "Answer sent",
                  descartado: "Being edited"
                }
              }
            ],
            antes: "35 minutes per complaint",
            ahora: "5 minutes of review"
          }
        ]
      },
      decisiones: {
        titulo: "Decisions that depend on who picks up the case",
        bajada: "Two customers in the same situation deserve the same consideration. We write down how your company decides, with the people who do it best, and that judgment is there for the whole team.",
        rotuloHoy: "Today",
        rotuloCon: "With AI Central",
        items: [
          {
            titulo: "What to do with a case in the gray area",
            hoy: "People ask the usual analyst.",
            con: "The policy and similar cases are in view, along with their outcome. Anything above a limit goes to someone who can authorize it."
          },
          {
            titulo: "Which document is good enough",
            hoy: "Each analyst accepts what seems reasonable.",
            con: "There's one list per product, with the accepted alternatives. Whatever is missing is requested at once."
          },
          {
            titulo: "Whom to contact first in collections",
            hoy: "The team starts with the most past-due accounts or the largest balances.",
            con: "Priority combines days past due, history and the last thing the customer said, using the rule set by collections."
          },
          {
            titulo: "Which payment plan to offer",
            hoy: "It depends on the collector.",
            con: "The options come from your policy and from agreements that worked. Exceptions are authorized by risk."
          },
          {
            titulo: "When a question is really a complaint",
            hoy: "Someone experienced notices.",
            con: "The signs are written down. The case reaches the department responsible with the deadline in view."
          }
        ]
      },
      implementacion: {
        titulo: "How it is implemented at a lending company",
        texto: "We pick one product and one process, and work with the people who make the calls every day: analysts, collectors and customer service. We go back over closed cases to write down what they looked at and why. Risk approves the criteria, and legal, compliance and IT define who sees what. Your loan system and your scoring model stay the same.",
        fases: [
          {
            titulo: "Radar",
            texto: "Three to four hours with the leadership team and a report with a two-year plan: which product to start with, which process makes sense and what each wave delivers."
          },
          {
            titulo: "Wave 0",
            texto: "Three months. The brain with the judgment behind one product, permissions for each department and a first skill in use, such as the loan file."
          },
          {
            titulo: "Wave 1",
            texto: "Three more months for collections and payment plans: cases sorted every morning, messages prepared and options that follow your policy."
          },
          {
            titulo: "Wave 2",
            texto: "Three more months to bring it to other products or branches, and to add complaints, compliance and portfolio reports."
          }
        ]
      },
      faq: {
        titulo: "Frequently asked questions",
        items: [
          {
            pregunta: "Does AI approve or decline loans?",
            respuesta: "That decision stays with your authorized staff or the rules already in your system. The skill gathers the information, shows which criteria apply and points out what's missing. Whoever decides records their reason."
          },
          {
            pregunta: "Does it replace our scoring model?",
            respuesta: "Your model keeps doing its job. AI Central works on what comes before and after: making sure the application is complete, that a borderline case is analyzed with the same criteria and that the reason is written down."
          },
          {
            pregunta: "Does it contact past-due customers on its own?",
            respuesta: "The skill sorts the cases and prepares the messages, and a person approves what goes out. Your team sets the hours, the channels and how customers are treated. Delicate cases are always handled by a person."
          },
          {
            pregunta: "Do we have to change our loan system?",
            respuesta: "Loans and payments are still recorded where they always were. AI Central works with that information and with each department's documents, email and spreadsheets. The Radar defines what to connect first."
          },
          {
            pregunta: "What happens with customers' personal and financial data?",
            respuesta: "It starts with defining who can see each piece of data, together with your legal, compliance and IT teams. Permissions are set by person and by department, and everything a skill does is logged."
          },
          {
            pregunta: "Does it help explain a decision to a customer or a regulator?",
            respuesta: "There's a record of what information was reviewed, which criteria were applied and who decided. With that, your team can reconstruct a case. Your legal and compliance teams define what has to be disclosed and, together with risk, which data must not influence a decision."
          },
          {
            pregunta: "Does it work for a credit union or cooperative?",
            respuesta: "Yes. The best starting point there is often applications or collections, where a small team looks after many members and each person knows part of the story."
          },
          {
            pregunta: "How do we get started?",
            respuesta: "With the free online assessment: you answer a few questions and see where your company stands and where to start. The next step is the Radar, three to four hours with your leadership team and a report with a two-year plan. From there, we implement in three-month waves. The Radar has a fixed price, and each wave is quoted with a fixed scope before it starts."
          }
        ]
      },
      cierre: {
        titulo: "Start with an AI assessment of your company",
        texto: "Answer a few questions about how you handle applications, collections and complaints, and see where to start with AI. Then, if you want it, we build your AI plan for free. If you would rather talk it through, book a meeting."
      }
    },
    {
      clave: "logistica",
      nombre: "Logistics and freight",
      resumen: "Trucking companies, logistics providers and freight forwarders: the judgment behind quoting, updating customers and handling disruptions, written down and at hand on every shift.",
      meta: {
        titulo: "AI for logistics and freight companies | INNOV.AS",
        descripcion: "AI for logistics and freight companies: quotes, shipping documents, customer updates and claims prepared with your team's judgment and ready for review."
      },
      h1: "AI for logistics and freight companies",
      respuesta: "In logistics, margins and customer trust come down to quick decisions: what price to quote, how to handle a disruption, whom to tell and when. INNOV.AS interviews your dispatch, sales, warehouse and customs teams, puts that judgment in writing and loads it into AI Central. From there, skills prepare quotes, check documents, draft customer updates and build claims. Setting the price, assigning a load and signing a document stay with the people responsible.",
      datos: [
        {
          texto: "In a survey with 378 responses from companies involved in road freight in Argentina, 56.6% don't use AI at all and 29.4% are exploring it without using it in their operations. 9.8% have a basic use, such as a chatbot, and 4.2% have it built into their daily work. Percentages are based on those who answered that question.",
          fuente: "Avancargo, Índice de Digitalización del Transporte 2026",
          url: "https://reportes.avancargo.com/idt-2026",
          anio: 2026,
          region: "Argentina",
          grafico: {
            tipo: "barras",
            dibujo: "carga",
            titulo: "AI use among the companies surveyed, all involved in road freight",
            items: [
              {
                etiqueta: "Not using it",
                valor: 56.6
              },
              {
                etiqueta: "Exploring it",
                valor: 29.4
              },
              {
                etiqueta: "Basic use",
                valor: 9.8
              },
              {
                etiqueta: "Built in",
                valor: 4.2
              }
            ]
          }
        },
        {
          texto: "In a separate survey of 100 logistics executives in Argentina, 6% say their company uses AI in critical processes, 29% in specific areas and 18% are running pilots. That adds up to 53%. Respondents were executives invited by the business logistics association. It's a different sample from the survey of companies involved in road freight, so the results aren't comparable.",
          fuente: "ARLOG, Barómetro ARLOG 2026",
          url: "https://arlog.org/el-82-de-las-empresas-logisticas-preve-invertir-en-2027-pese-a-las-dificultades-para-incorporar-talento/",
          anio: 2026,
          region: "Argentina",
          grafico: {
            tipo: "proporcion",
            titulo: "Five in ten executives surveyed say their company already uses or is piloting AI",
            figura: "camion",
            cuenta: 5,
            de: 10
          }
        },
        {
          texto: "In Spain, 14.7% of transportation and storage companies with ten or more employees used AI in 2025. Across all the activities the survey covers, excluding the financial sector, it was 20.3%.",
          fuente: "Eurostat, Artificial intelligence by NACE Rev. 2 activity (isoc_eb_ain2)",
          url: "https://ec.europa.eu/eurostat/databrowser/view/isoc_eb_ain2/default/table?lang=en",
          anio: 2025,
          region: "Spain",
          grafico: {
            tipo: "barras",
            dibujo: "contenedores",
            titulo: "Companies in Spain with ten or more employees that use AI",
            items: [
              {
                etiqueta: "Transportation and storage",
                valor: 14.7
              },
              {
                etiqueta: "All activities",
                valor: 20.3
              }
            ]
          }
        }
      ],
      dolores: {
        titulo: "Where work gets stuck at a logistics company",
        items: [
          {
            titulo: "The quote goes out after the customer has decided",
            texto: "The request arrives without the weight, dimensions or hours. Between asking, looking up the rate and checking with a carrier, someone else answered first."
          },
          {
            titulo: "Customers ask where their load is all day long",
            texto: "The team checks the system, calls the driver and replies one at a time. The delay that needed a heads-up slips by in the meantime."
          },
          {
            titulo: "The paperwork error shows up at the border",
            texto: "A quantity that doesn't match between the invoice and the packing list holds up the load, and fixing it there costs far more."
          },
          {
            titulo: "At night, everyone calls the same person",
            texto: "A truck breaks down or a customer won't take the delivery. Someone knows what to do, and none of it is written down for whoever is on shift."
          },
          {
            titulo: "The claim falls apart for lack of evidence",
            texto: "The photos are on a phone, the proof of delivery is in an email and the clock is already running. By the time it all comes together, it may be too late."
          },
          {
            titulo: "You know what you billed, not what each trip made",
            texto: "Waiting time, empty returns and unbilled extras are scattered around. The answer turns up after the month has closed."
          }
        ]
      },
      procesos: {
        titulo: "Which logistics processes can be automated with AI",
        bajada: "Your systems record trips, stock and locations. Around them there's a lot of reading, comparing, asking and writing. A skill does that part with your company's rules, and your team reviews and decides.",
        areas: [
          {
            nombre: "Sales and quoting",
            tareas: [
              "Details missing from the request",
              "Current rate and extras",
              "A quote in your format, with your terms",
              "Follow-up on quotes with no answer"
            ],
            skill: "The skill builds the quote and explains where each number comes from. A person reviews the price, decides whether to improve it and sends it."
          },
          {
            nombre: "Dispatch and operations",
            tareas: [
              "Shipments that are off plan",
              "Vehicle or carrier options for each load",
              "Agreed steps for a disruption",
              "A summary for the shift handover"
            ],
            skill: "Whoever is on shift sees what happened, what was done in similar cases and whom to notify. Assigning loads and any safety decision belong to a person."
          },
          {
            nombre: "Documents and customs",
            tareas: [
              "Invoice, packing list and transport document",
              "Differences in weight, quantity or description",
              "Permits each type of goods needs",
              "Correction requests"
            ],
            skill: "The skill compares the paperwork before departure and flags what doesn't match. The customs broker or licensed professional reviews, declares and signs."
          },
          {
            nombre: "Warehouse and customer service",
            tareas: [
              "Differences between what was ordered and what was picked",
              "Loading and unloading appointments",
              "Delay notices with the new date",
              "Claims for missing or damaged goods"
            ],
            skill: "Every question arrives with the last confirmed information and a draft reply. Every claim is built with its evidence and deadline in view."
          },
          {
            nombre: "Administration and results",
            tareas: [
              "Costs and revenue by trip",
              "Extras that weren't billed",
              "Carrier invoice checks",
              "Changes by lane and by customer"
            ],
            skill: "The summary arrives with the differences flagged. Finance reviews them, and leadership decides which rates to discuss."
          }
        ]
      },
      consola: {
        eyebrow: "Skills at work",
        titulo: "Your best operations people's experience, on every shift",
        rotulo: "Illustrative example · made-up data",
        nota: "And anyone with permission can ask AI Central how a similar case was resolved.",
        rotulos: {
          enMarcha: "Running",
          listo: "Done",
          antes: "Before",
          ahora: "Now"
        },
        skills: [
          {
            pestana: "Quotes",
            nombre: "Freight quote",
            disparador: "When a request comes in by email",
            pasos: [
              "Reads the request",
              "Asks for what's missing",
              "Finds the rate and extras",
              "Builds the quote"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Lane",
                    "Rosario to Santiago, Chile"
                  ],
                  [
                    "Load",
                    "18 pallets, 9 metric tons"
                  ],
                  [
                    "To confirm",
                    "Unloading hours"
                  ]
                ]
              },
              {
                archivo: "Quote 1184 · draft.pdf"
              },
              {
                acciones: {
                  si: "Send quote",
                  no: "Edit",
                  hecho: "Quote sent",
                  descartado: "Being edited"
                }
              },
              {
                fuente: "Current rate sheet and terms, approved by sales"
              }
            ],
            antes: "50 minutes per quote",
            ahora: "8 minutes of review"
          },
          {
            pestana: "Documents",
            nombre: "Document check",
            disparador: "When a shipment's file is complete",
            pasos: [
              "Gathers the documents",
              "Compares quantities and weights",
              "Checks the permits",
              "Drafts the correction"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Invoice",
                    "240 packages"
                  ],
                  [
                    "Packing list",
                    "236 packages"
                  ],
                  [
                    "Weight",
                    "Matches"
                  ]
                ]
              },
              {
                texto: "Hi, the invoice lists 240 packages and the packing list shows 236. We need the corrected document before Thursday's departure."
              },
              {
                acciones: {
                  si: "Request correction",
                  no: "Edit",
                  hecho: "Correction requested",
                  descartado: "Being edited"
                }
              }
            ],
            antes: "45 minutes per file",
            ahora: "8 minutes of review"
          },
          {
            pestana: "Tracking",
            nombre: "Today's updates",
            disparador: "Every day at 7:00 am",
            pasos: [
              "Checks shipments in progress",
              "Spots the delays",
              "Finds the latest information",
              "Drafts the updates"
            ],
            resultado: [
              {
                barras: [
                  {
                    etiqueta: "On time",
                    valor: 87
                  },
                  {
                    etiqueta: "Delayed",
                    valor: 13
                  }
                ]
              },
              {
                texto: "62 shipments in progress and 8 delayed. There are 8 updates ready, and 2 are better handled by phone."
              },
              {
                acciones: {
                  si: "Hand to the team",
                  no: "Review",
                  hecho: "With the team",
                  descartado: "Held for review"
                }
              }
            ],
            antes: "2 hours a day",
            ahora: "20 minutes of review"
          },
          {
            pestana: "Claims",
            nombre: "Shortage claim",
            disparador: "When a delivery arrives with differences",
            pasos: [
              "Opens the case",
              "Gathers the evidence",
              "Checks the deadline",
              "Drafts the claim"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Delivered",
                    "22 of 24 packages"
                  ],
                  [
                    "Evidence",
                    "Signed proof of delivery and 3 photos"
                  ],
                  [
                    "Missing",
                    "Invoice for the goods"
                  ]
                ]
              },
              {
                texto: "Hi, we've recorded 2 missing packages in today's delivery. To file the claim, we need the invoice for the goods."
              },
              {
                acciones: {
                  si: "Send request",
                  no: "Edit",
                  hecho: "Request sent",
                  descartado: "Being edited"
                }
              }
            ],
            antes: "3 hours per claim",
            ahora: "20 minutes of review"
          }
        ]
      },
      decisiones: {
        titulo: "Decisions that depend on who is on shift",
        bajada: "A load is the same at ten in the morning as it is at three in the morning. We write down how your most experienced people decide, and that judgment is there for every shift.",
        rotuloHoy: "Today",
        rotuloCon: "With AI Central",
        items: [
          {
            titulo: "What price to quote a customer",
            hoy: "It depends on who quotes and what they remember about the lane.",
            con: "The rate, the extras and the margin to protect are in view. Discounts are authorized by the right person."
          },
          {
            titulo: "Which load goes with which vehicle or carrier",
            hoy: "The dispatcher works it out from memory.",
            con: "The options come with your company's rules: type of load, track record, cost and return trip. Dispatch chooses."
          },
          {
            titulo: "Which delays to tell the customer about",
            hoy: "They find out when they ask.",
            con: "Each account has its rule: how long a delay, whom to tell and through which channel."
          },
          {
            titulo: "Which document mismatch stops a departure",
            hoy: "Everyone sees it their own way, and sometimes the load leaves anyway.",
            con: "It's written down what can be clarified later and what gets fixed first, by type of load and destination."
          },
          {
            titulo: "When to pay a claim and when to dispute it",
            hoy: "It's decided case by case, depending on the rush.",
            con: "Past cases, evidence and the deadline are in one place. The authorized person decides, and the reason is recorded."
          }
        ]
      },
      implementacion: {
        titulo: "How it is implemented at a logistics company",
        texto: "We pick one service, one lane or one group of customers, and work with the people who solve things every day: dispatch, sales, warehouse, customs and administration. Conversations are short and fit around shifts. We go over real cases to write down what they look at and why, and each manager approves the criteria for their area. Your transport system, your warehouse system and your GPS stay the same.",
        fases: [
          {
            titulo: "Radar",
            texto: "Three to four hours with the leadership team and a report with a two-year plan: which service to start with, which process makes sense and what each wave delivers."
          },
          {
            titulo: "Wave 0",
            texto: "Three months. The brain with the judgment behind one service, permissions for each department and a first skill in use, such as quoting."
          },
          {
            titulo: "Wave 1",
            texto: "Three more months for day-to-day operations: customer updates, document checks and steps for handling a disruption."
          },
          {
            titulo: "Wave 2",
            texto: "Three more months to bring it to other lanes, warehouses or branches, and to add claims and results by trip."
          }
        ]
      },
      faq: {
        titulo: "Frequently asked questions",
        items: [
          {
            pregunta: "Do we have to change our transport or warehouse system?",
            respuesta: "Trips and stock are still recorded where they always were. AI Central works with that information and with each department's email, spreadsheets and documents. The Radar defines what to connect first."
          },
          {
            pregunta: "Does it work if we run on spreadsheets and chat?",
            respuesta: "Yes. It starts with what you have: the requests, spreadsheets and messages your team already uses. That's where the judgment comes from, along with which data is worth keeping better from now on."
          },
          {
            pregunta: "Does AI assign the loads?",
            respuesta: "The skill shows options based on your company's rules and the data available. The dispatcher chooses. Rest periods, driver safety and vehicle condition are always checked by a person."
          },
          {
            pregunta: "Does it message customers on its own?",
            respuesta: "The skill drafts the update or the reply with the last confirmed information, and a person reviews it before it goes out. Your team defines what to report, to whom and through which channel."
          },
          {
            pregunta: "Can it file customs declarations?",
            respuesta: "AI Central prepares and compares the documents and flags what's missing. Classification, declaration and signature belong to the customs broker or licensed professional."
          },
          {
            pregunta: "Does it work for a freight forwarder or a warehouse operator?",
            respuesta: "Yes. For a freight forwarder, quotes or documents are often the best place to start. For a warehouse, it's picking differences, appointments and claims."
          },
          {
            pregunta: "What happens with our rates and customer data?",
            respuesta: "It starts with defining who can see each piece of data. Permissions are set by person and by department: a carrier rate or a margin is visible only to those who need it. Everything a skill does is logged."
          },
          {
            pregunta: "How do we get started?",
            respuesta: "With the free online assessment: you answer a few questions and see where your company stands and where to start. The next step is the Radar, three to four hours with your leadership team and a report with a two-year plan. From there, we implement in three-month waves. The Radar has a fixed price, and each wave is quoted with a fixed scope before it starts."
          }
        ]
      },
      cierre: {
        titulo: "Start with an AI assessment of your company",
        texto: "Answer a few questions about how you handle quotes, documents and customer updates, and see where to start with AI. Then, if you want it, we build your AI plan for free. If you would rather talk it through, book a meeting."
      }
    },
    {
      clave: "construccion",
      nombre: "Construction",
      resumen: "General contractors, subcontractors and developers: the judgment behind bidding, buying and solving problems on site, written down and available on every job.",
      meta: {
        titulo: "AI for construction companies | INNOV.AS",
        descripcion: "AI for construction companies: bids, purchasing, progress billings, change orders and job reports prepared with your team's judgment and ready for review."
      },
      h1: "AI for construction companies",
      respuesta: "In construction, a job's result depends on decisions made long before closeout: which jobs to bid, which risks to price in, whom to buy from and how to solve what the drawings didn't anticipate. INNOV.AS interviews your estimating, purchasing, field and accounting teams, puts that judgment in writing and loads it into AI Central. From there, skills draft bids, compare quotes, prepare progress billings and organize reports. Pricing, technical decisions and safety stay with the people responsible.",
      datos: [
        {
          texto: "In Colombia, the construction chamber's AI survey found that 23% of construction companies haven't started using it, 36% are exploring or planning, 37% are running pilots and 4% have made it part of their processes. There were 184 responses, 103 of them from construction companies. The report doesn't say which of the two groups the percentages are based on.",
          fuente: "CAMACOL and Universidad de los Andes, AI roadmap for the construction sector (in Spanish)",
          url: "https://camacol.co/sites/default/files/2026-07/FINAL_IACAMACOL_21JUL_LOQ2.pdf",
          anio: 2026,
          region: "Colombia",
          grafico: {
            tipo: "barras",
            dibujo: "muro",
            titulo: "Where construction companies stand with AI, according to a survey in Colombia",
            items: [
              {
                etiqueta: "No use",
                valor: 23
              },
              {
                etiqueta: "Exploring or planning",
                valor: 36
              },
              {
                etiqueta: "Running pilots",
                valor: 37
              },
              {
                etiqueta: "Built in",
                valor: 4
              }
            ]
          }
        },
        {
          texto: "In an international survey by the professional body RICS, 19% of construction respondents report regular use of AI, 39% have early-stage pilots and 29% don't use it. The article the association published doesn't say how many responses came from construction or from which countries.",
          fuente: "RICS, Modus magazine, on its AI report",
          url: "https://ww3.rics.org/uk/en/modus/technology-and-data/harnessing-data/ai-in-the-built-environment.html",
          anio: 2026,
          region: "International",
          grafico: {
            tipo: "proporcion",
            titulo: "Two in ten construction respondents report regular use of AI",
            figura: "casco",
            cuenta: 2,
            de: 10
          }
        },
        {
          texto: "In Spain, 11.3% of construction companies with ten or more employees used AI in 2025. Across all the activities the survey covers, excluding the financial sector, it was 20.3%.",
          fuente: "Eurostat, Artificial intelligence by NACE Rev. 2 activity (isoc_eb_ain2)",
          url: "https://ec.europa.eu/eurostat/databrowser/view/isoc_eb_ain2/default/table?lang=en",
          anio: 2025,
          region: "Spain",
          grafico: {
            tipo: "barras",
            dibujo: "torres",
            titulo: "Companies in Spain with ten or more employees that use AI",
            items: [
              {
                etiqueta: "Construction",
                valor: 11.3
              },
              {
                etiqueta: "All activities",
                valor: 20.3
              }
            ]
          }
        }
      ],
      dolores: {
        titulo: "Where work gets stuck at a construction company",
        items: [
          {
            titulo: "Every bid starts almost from scratch",
            texto: "The similar job is in an old folder, and one person remembers what it really cost. Meanwhile, the bid has a due date."
          },
          {
            titulo: "Three quotes you can't compare",
            texto: "One includes delivery, another leaves out installation and another swaps the brand. Purchasing retypes them into a spreadsheet to see what it's choosing."
          },
          {
            titulo: "The extra work got done, and nobody submitted it",
            texto: "The client asked for the change in a message or out loud. The crew took care of it. When it's time to bill, the approval is missing."
          },
          {
            titulo: "Every job calls the same person",
            texto: "Someone has seen that problem before and knows how to solve it. They're covering several sites, and their answer stays in a phone call."
          },
          {
            titulo: "The progress report gets written at night",
            texto: "The photos, voice notes and daily reports are there. The time to organize them isn't, and the client asks again."
          },
          {
            titulo: "The overrun turns up at closeout",
            texto: "Invoices, hours and pending purchases live in different places. By the time someone pulls it all together, there's little left to decide."
          }
        ]
      },
      procesos: {
        titulo: "Which construction processes can be automated with AI",
        bajada: "The physical work happens on site. Around it there's a lot to read, compare, measure and write. A skill does that part with your company's rules, and your team reviews and decides.",
        areas: [
          {
            nombre: "Estimating and bidding",
            tareas: [
              "A summary of the bid package and its terms",
              "Similar jobs and what they cost",
              "Company references and certificates",
              "Assumptions and exclusions for the bid"
            ],
            skill: "The skill drafts the bid and shows where each cost comes from. Your estimator checks the quantities, and leadership sets the price."
          },
          {
            nombre: "Purchasing and subcontracts",
            tareas: [
              "Complete requests for quotes",
              "Comparison by line item",
              "Questions for each supplier",
              "Expiring insurance certificates and subcontractor paperwork"
            ],
            skill: "Quotes arrive organized, with what's missing and what's different. Purchasing chooses, and the architect or engineer of record approves any material substitution."
          },
          {
            nombre: "Field and engineering",
            tareas: [
              "Daily reports from voice notes and photos",
              "Questions about drawings and specifications",
              "Quality records in one format",
              "Lessons from past jobs"
            ],
            skill: "The skill searches the current documents and shows what each one says. Technical decisions are made by the licensed professional, and safety decisions by the people responsible for them."
          },
          {
            nombre: "Billing and client communication",
            tareas: [
              "Backup for every measurement",
              "Requested changes and their approval",
              "Progress reports for each audience",
              "Decisions waiting for an answer"
            ],
            skill: "Billings and reports are built from what the site already recorded. The project manager checks them before they go out."
          },
          {
            nombre: "Accounting and results",
            tareas: [
              "Spent and committed costs by job",
              "Overruns by line item",
              "Estimated cost to complete",
              "Billings awaiting payment"
            ],
            skill: "The summary arrives every week with the differences flagged. Accounting reviews them, and leadership decides while the job is still running."
          }
        ]
      },
      consola: {
        eyebrow: "Skills at work",
        titulo: "Your best people's experience, on every job",
        rotulo: "Illustrative example · made-up data",
        nota: "And anyone with permission can ask AI Central how something similar was solved on another job.",
        rotulos: {
          enMarcha: "Running",
          listo: "Done",
          antes: "Before",
          ahora: "Now"
        },
        skills: [
          {
            pestana: "Bids",
            nombre: "Bid package review",
            disparador: "When an invitation to bid arrives",
            pasos: [
              "Reads the bid package",
              "Flags the terms",
              "Finds similar jobs",
              "Prepares the draft"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Job",
                    "Industrial building, 34,000 sq ft"
                  ],
                  [
                    "Due",
                    "April 14, 12:00 pm"
                  ],
                  [
                    "To review",
                    "Liquidated damages and 10% advance payment"
                  ]
                ]
              },
              {
                archivo: "Industrial building bid · draft.xlsx"
              },
              {
                acciones: {
                  si: "Send to estimating",
                  no: "Edit",
                  hecho: "With estimating",
                  descartado: "Being edited"
                }
              },
              {
                fuente: "Costs from 3 completed jobs and criteria approved by estimating"
              }
            ],
            antes: "2 days to read and organize",
            ahora: "2 hours of review"
          },
          {
            pestana: "Purchasing",
            nombre: "Quote comparison",
            disparador: "When the last quote comes in",
            pasos: [
              "Reads the quotes",
              "Organizes them by line item",
              "Flags what's missing",
              "Drafts the questions"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Supplier A",
                    "Complete, delivery in 20 days"
                  ],
                  [
                    "Supplier B",
                    "Installation and delivery time missing"
                  ],
                  [
                    "Supplier C",
                    "Different membrane brand"
                  ]
                ]
              },
              {
                texto: "Hi, to compare your quote we need the installation price and the delivery time. With that, we can include it in Thursday's review."
              },
              {
                acciones: {
                  si: "Send question",
                  no: "Edit",
                  hecho: "Question sent",
                  descartado: "Being edited"
                }
              }
            ],
            antes: "4 hours per comparison",
            ahora: "25 minutes of review"
          },
          {
            pestana: "Billing",
            nombre: "Monthly progress billing",
            disparador: "On the 25th of every month",
            pasos: [
              "Gathers reports and measurements",
              "Compares them with the contract",
              "Looks for unsubmitted changes",
              "Builds the billing"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Progress this month",
                    "8%"
                  ],
                  [
                    "Total progress",
                    "46%"
                  ],
                  [
                    "Change orders not submitted",
                    "2"
                  ]
                ]
              },
              {
                archivo: "Progress billing 6 · draft.pdf"
              },
              {
                acciones: {
                  si: "Send for checking",
                  no: "Review",
                  hecho: "Being checked",
                  descartado: "Held for review"
                }
              }
            ],
            antes: "2 days per billing",
            ahora: "1 hour of review"
          },
          {
            pestana: "Costs",
            nombre: "Weekly job cost report",
            disparador: "Every Monday at 7:00 am",
            pasos: [
              "Gathers costs and purchases",
              "Compares them with the budget",
              "Traces the overrun",
              "Prepares the summary"
            ],
            resultado: [
              {
                barras: [
                  {
                    etiqueta: "Spent",
                    valor: 48
                  },
                  {
                    etiqueta: "Committed",
                    valor: 21
                  },
                  {
                    etiqueta: "Available",
                    valor: 31
                  }
                ]
              },
              {
                texto: "Concrete is running 6% over plan because of two deliveries outside the contract. Every other line item is within budget."
              },
              {
                acciones: {
                  si: "Send to leadership",
                  no: "Review",
                  hecho: "Sent",
                  descartado: "Held for review"
                }
              }
            ],
            antes: "1 day per job",
            ahora: "30 minutes of review"
          }
        ]
      },
      decisiones: {
        titulo: "Decisions that depend on who is running the job",
        bajada: "Two project managers with the same drawings can decide differently. We write down how your most experienced people decide, and that judgment is there for every team.",
        rotuloHoy: "Today",
        rotuloCon: "With AI Central",
        items: [
          {
            titulo: "Which jobs are worth bidding",
            hoy: "You bid almost everything, depending on the time available.",
            con: "Every invitation arrives compared with your company's rules: type of job, client, schedule and terms. Leadership chooses."
          },
          {
            titulo: "Which risks go into the price",
            hoy: "The estimator works it out from memory.",
            con: "The risks in the bid package and what happened on similar jobs are in view. Leadership sets the margin."
          },
          {
            titulo: "When a change counts as extra work",
            hoy: "It depends on the client relationship and the rush.",
            con: "It's written down what to report before doing the work, with what backup and who approves it."
          },
          {
            titulo: "What gets solved on site and what gets escalated",
            hoy: "Every project manager draws their own line.",
            con: "The team knows what it can settle. Technical matters reach the licensed professional with the drawing and the history."
          },
          {
            titulo: "Which overruns reach leadership",
            hoy: "They hear about it once it's already large.",
            con: "Every line item has a limit and an owner. The alert arrives with the cause and options to choose from."
          }
        ]
      },
      implementacion: {
        titulo: "How it is implemented at a construction company",
        texto: "We pick one job or one type of job and work with the people who run it every day: estimating, purchasing, field, engineering and accounting. Conversations are short and can happen on site. We go over real cases to write down what they look at and why, and each manager approves the criteria for their area. Your design software, your estimating software and your management system stay the same.",
        fases: [
          {
            titulo: "Radar",
            texto: "Three to four hours with the leadership team and a report with a two-year plan: which job to start with, which process makes sense and what each wave delivers."
          },
          {
            titulo: "Wave 0",
            texto: "Three months. The brain with the judgment behind one area, permissions for each team and a first skill in use, such as bid package review."
          },
          {
            titulo: "Wave 1",
            texto: "Three more months for day-to-day work: quote comparisons, progress billings and change orders, and progress reports."
          },
          {
            titulo: "Wave 2",
            texto: "Three more months to bring it to the rest of your jobs and add cost tracking and the lessons from each closeout."
          }
        ]
      },
      faq: {
        titulo: "Frequently asked questions",
        items: [
          {
            pregunta: "Do we have to change our estimating software or management system?",
            respuesta: "You keep using the same ones. AI Central works with that information and with each department's drawings, spreadsheets, email and messages. The Radar defines what to connect first."
          },
          {
            pregunta: "Does it work if every job is different?",
            respuesta: "Yes. The site, the client and the design change. The way you read a bid package, compare a quote or back up a change order repeats, and that's the judgment we write down."
          },
          {
            pregunta: "Does the field team have to enter more data?",
            respuesta: "It starts with what's already recorded: daily reports, photos, voice notes and messages. The skill organizes that material, and the person in charge confirms it. If something important is missing, we agree on the simplest way to capture it."
          },
          {
            pregunta: "Can AI do structural calculations or approve a technical change?",
            respuesta: "Engineering, design and any technical change belong to the licensed professional. AI Central finds past cases, compares documents and drafts the question so they can decide with everything in view."
          },
          {
            pregunta: "Does it help with jobsite safety?",
            respuesta: "It can organize records, flag expiring documents and keep approved procedures at hand. Assessing risks and deciding to stop work belong to the people responsible."
          },
          {
            pregunta: "Does it work for a developer or a specialty contractor?",
            respuesta: "Yes. A developer often starts with cost tracking and reports for partners and buyers. A specialty contractor often starts with bids, billings and change orders."
          },
          {
            pregunta: "Who can see our costs and margins?",
            respuesta: "You define that at the start. Permissions are set by person and by department: a margin or a supplier's price is visible only to those who need it. Everything a skill does is logged."
          },
          {
            pregunta: "How do we get started?",
            respuesta: "With the free online assessment: you answer a few questions and see where your company stands and where to start. The next step is the Radar, three to four hours with your leadership team and a report with a two-year plan. From there, we implement in three-month waves. The Radar has a fixed price, and each wave is quoted with a fixed scope before it starts."
          }
        ]
      },
      cierre: {
        titulo: "Start with an AI assessment of your company",
        texto: "Answer a few questions about how you handle bids, purchasing and progress billings, and see where to start with AI. Then, if you want it, we build your AI plan for free. If you would rather talk it through, book a meeting."
      }
    },
    {
      clave: "servicios-profesionales",
      blog: "servicios-profesionales",
      nombre: "Professional services",
      resumen: "Accounting and law firms, consultancies and agencies: the partners' judgment, written down and within reach of the whole team.",
      meta: {
        titulo: "AI for professional services firms | INNOV.AS",
        descripcion: "AI for accounting firms, law firms, consultancies and agencies: reports, client replies and proposals prepared with your partners' judgment, ready to review."
      },
      h1: "AI for professional services firms",
      respuesta: "A professional firm sells judgment: knowing what to look for in a set of financials, which clause to push back on or what to recommend to a client. That judgment takes years of cases to build, and it often stays with the partners. INNOV.AS interviews them, writes down how they decide and loads it into AI Central. From there, skills prepare reports, replies and proposals for a professional to review. The advice, the signature and the client relationship stay with your people.",
      datos: [
        {
          texto: "Of 561 accountants who answered a survey, 36% use AI for some of their firm's work. At firms with more than 10 employees, 54% do; at smaller firms and solo practices, 34%.",
          fuente: "Thomson Reuters, Inteligencia Artificial en los estudios contables en Argentina 2025",
          url: "https://www.thomsonreuters.com.ar/content/dam/ewp-m/documents/argentina/es/pdf/white-papers/informe-inteligencia-artificial-en-la-contabilidad-en-argentina-2025.pdf",
          anio: 2025,
          region: "Argentina",
          grafico: {
            tipo: "barras",
            titulo: "Accountants surveyed who use AI, by firm size",
            items: [
              {
                etiqueta: "More than 10 employees",
                valor: 54
              },
              {
                etiqueta: "Smaller firms and solo practices",
                valor: 34
              }
            ]
          }
        },
        {
          texto: "Among the 72 law firms that responded, 68.1% use AI regularly, mainly to review contracts, search case law and write first drafts. Half have formal policies governing that use.",
          fuente: "Universidad del Desarrollo, Inteligencia Artificial en los Estudios de Abogados de Chile 2026",
          url: "https://www.udd.cl/noticias/2026/12/22/estudio-del-cdre-udd-revelo-que-casi-siete-de-cada-diez-estudios-de-abogados-utilizan-ia/",
          anio: 2026,
          region: "Chile",
          grafico: {
            tipo: "proporcion",
            titulo: "Seven in ten law firms surveyed use AI regularly",
            figura: "edificio",
            cuenta: 7,
            de: 10
          }
        },
        {
          texto: "In Spain, 58.7% of professional, scientific and technical firms with 10 or more employees and an internet connection used AI in the first quarter of 2026. Across all companies of that size with an internet connection, the figure was 33.6%.",
          fuente: "Instituto Nacional de Estadística (INE), encuesta sobre el uso de TIC en las empresas",
          url: "https://www.ine.es/jaxi/Tabla.htm?L=0&tpx=83040",
          anio: 2026,
          region: "Spain",
          grafico: {
            tipo: "barras",
            titulo: "Companies in Spain with 10 or more employees that use AI",
            items: [
              {
                etiqueta: "Professional services",
                valor: 58.7
              },
              {
                etiqueta: "All companies",
                valor: 33.6
              }
            ]
          }
        }
      ],
      dolores: {
        titulo: "Where the time goes at a professional firm",
        items: [
          {
            titulo: "Everything ends up on a partner's desk",
            texto: "The team moves along until a question comes up. The answer takes two minutes, but it has to wait until that person is out of a meeting."
          },
          {
            titulo: "The report gets copied from the last similar one",
            texto: "Someone remembers a comparable job, opens it and changes the details. What was corrected back then isn't always in the version they found."
          },
          {
            titulo: "The client wrote to just one person",
            texto: "The request landed on someone's phone. If they're traveling, nobody else knows there's something to answer."
          },
          {
            titulo: "The client's history leaves with whoever handled the account",
            texto: "The agreements, the exceptions and the sensitive topics live in that person's memory and inbox. Whoever takes over starts by asking around."
          },
          {
            titulo: "Hours get logged on Friday, from memory",
            texto: "That record decides what to bill and where to add people. A client who keeps asking for more only stands out when the retainer comes up for renewal."
          },
          {
            titulo: "The proposal waits for a partner's free afternoon",
            texto: "The meeting went well and the client is interested. Working out the scope and the hours takes days, and the enthusiasm fades."
          }
        ]
      },
      procesos: {
        titulo: "Which tasks at a professional firm can be automated with AI",
        bajada: "Professional work is part judgment and part preparation: gathering facts, finding past work, organizing and drafting. Skills handle the preparation, following your team's rules.",
        areas: [
          {
            nombre: "Reports and deliverables",
            tareas: [
              "Drafts in your firm's structure",
              "Client information gathered in one place",
              "A checklist before delivery",
              "A plain-language summary for the client"
            ],
            skill: "The draft arrives with the gaps flagged and the source of each fact. The professional corrects it, decides and signs."
          },
          {
            nombre: "Client service",
            tareas: [
              "Requests from every channel in one list",
              "An owner and a due date for each",
              "Replies based on what the team has answered before",
              "Reminders about missing documents"
            ],
            skill: "The skill prepares the reply and shows what it's based on. Whoever looks after that client sends it, and sensitive matters go through a partner."
          },
          {
            nombre: "Team knowledge",
            tareas: [
              "Common questions with your firm's answer",
              "Similar cases and how they were resolved",
              "A client brief before every meeting",
              "Handing an account to someone else"
            ],
            skill: "The team asks and gets the written criteria, with their source. When nothing written covers it, the question reaches the partner with the case already laid out."
          },
          {
            nombre: "Proposals and engagements",
            tareas: [
              "Scope drawn from the meeting notes",
              "Similar jobs and the hours they took",
              "Exclusions in writing",
              "Follow-up on proposals you've sent"
            ],
            skill: "The proposal goes out in your firm's format and on its terms. A partner sets the price."
          },
          {
            nombre: "Running the firm",
            tareas: [
              "Suggested time entries from the calendar",
              "Results by client",
              "Deadlines and deliveries for the week",
              "How work is spread across the team"
            ],
            skill: "Each person confirms their own hours. Partners see which client is drifting from plan while there's still time to talk about it."
          }
        ]
      },
      consola: {
        eyebrow: "Skills at work",
        titulo: "Your partners' judgment in everyone's work",
        rotulo: "Illustrative example · made-up data",
        nota: "And anyone with permission can ask AI Central how the team resolved a similar case.",
        rotulos: {
          enMarcha: "Running",
          listo: "Done",
          antes: "Before",
          ahora: "Now"
        },
        skills: [
          {
            pestana: "Reports",
            nombre: "Monthly client report",
            disparador: "On the third business day of each month",
            pasos: [
              "Gathers the month's numbers",
              "Compares them with last month",
              "Writes the draft",
              "Runs the checklist"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Sales",
                    "Up 6% from last month"
                  ],
                  [
                    "Expenses",
                    "Up 11%, driven by fees"
                  ],
                  [
                    "To confirm",
                    "Two uncategorized invoices"
                  ]
                ]
              },
              {
                archivo: "March report · draft.docx"
              },
              {
                acciones: {
                  si: "Send for review",
                  no: "Edit",
                  hecho: "In review",
                  descartado: "Being edited"
                }
              },
              {
                fuente: "Report template and checklist approved by the partners"
              }
            ],
            antes: "5 hours per client",
            ahora: "40 minutes of review"
          },
          {
            pestana: "Questions",
            nombre: "Reply to a client",
            disparador: "When a request comes in",
            pasos: [
              "Identifies the client and topic",
              "Finds the firm's criteria",
              "Suggests an owner",
              "Prepares the reply"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Topic",
                    "Hiring someone in another state"
                  ],
                  [
                    "Owner",
                    "Employment team"
                  ],
                  [
                    "Reply by",
                    "Today, before 5:00 pm"
                  ]
                ]
              },
              {
                texto: "Hi, yes, you can. Before anything is signed we need to confirm the work address and the start date. Once we have those, we'll send you the steps and the timeline."
              },
              {
                acciones: {
                  si: "Send reply",
                  no: "Edit",
                  hecho: "Reply sent",
                  descartado: "Being edited"
                }
              }
            ],
            antes: "1 day of waiting",
            ahora: "10 minutes of review"
          },
          {
            pestana: "Proposals",
            nombre: "Proposal after a meeting",
            disparador: "When the meeting notes are added",
            pasos: [
              "Summarizes what the client asked for",
              "Finds similar jobs",
              "Defines the scope",
              "Builds the proposal"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Work",
                    "Process assessment, 2 offices"
                  ],
                  [
                    "Similar jobs",
                    "3, from 90 to 130 hours"
                  ],
                  [
                    "Not included",
                    "Training and implementation"
                  ]
                ]
              },
              {
                archivo: "Assessment proposal · draft.pdf"
              },
              {
                acciones: {
                  si: "Send to partner",
                  no: "Edit",
                  hecho: "With the partner",
                  descartado: "Being edited"
                }
              }
            ],
            antes: "4 days to send",
            ahora: "1 day, with the partner's price"
          },
          {
            pestana: "Clients",
            nombre: "Results by client",
            disparador: "Every Monday at 8:00 am",
            pasos: [
              "Gathers confirmed hours",
              "Compares them with the retainer",
              "Looks for what caused the gap",
              "Prepares the summary"
            ],
            resultado: [
              {
                barras: [
                  {
                    etiqueta: "Month elapsed",
                    valor: 60
                  },
                  {
                    etiqueta: "Retainer hours used",
                    valor: 84
                  }
                ]
              },
              {
                texto: "This client asked for three reports that weren't in scope. It's worth raising before the May renewal."
              },
              {
                acciones: {
                  si: "Send to partner",
                  no: "Review",
                  hecho: "Sent",
                  descartado: "Held for review"
                }
              }
            ],
            antes: "Once a year",
            ahora: "Every week"
          }
        ]
      },
      decisiones: {
        titulo: "Decisions that go through a partner today",
        bajada: "Some of them should keep going there. Others come up every week and can be written down, so the team settles them the way the partners would.",
        rotuloHoy: "Today",
        rotuloCon: "With AI Central",
        items: [
          {
            titulo: "Which cases need a partner",
            hoy: "When in doubt, people ask about almost everything.",
            con: "It's written down what the team settles and what moves up. Partners get fewer questions, each with its context prepared."
          },
          {
            titulo: "When a report is ready",
            hoy: "Each reviewer looks at different things.",
            con: "One checklist for everyone, including the mistakes the team has already corrected."
          },
          {
            titulo: "Which work to take on",
            hoy: "It depends on the calendar and on who brought it in.",
            con: "The request is compared with your firm's rules: type of client, scope, timeline and possible conflicts of interest. The partners choose."
          },
          {
            titulo: "When a request is out of scope",
            hoy: "It gets done anyway, to avoid an awkward conversation.",
            con: "The request is compared with what was agreed, and whoever handles the account knows how to raise it."
          },
          {
            titulo: "What each client can be told",
            hoy: "Whoever has always handled the account knows.",
            con: "The client's page says what's confidential, what to check first and how they like to be addressed."
          }
        ]
      },
      implementacion: {
        titulo: "How it is implemented at a professional firm",
        texto: "We start with one practice area or one type of work, with one or two partners and the people who do it every day. Conversations are short, based on real cases, and put in writing what they look at and why. Each partner approves the criteria for their area. Before any document is loaded, you define which client information is used and who can see it. Your accounting software, your case management system and your email stay the same.",
        fases: [
          {
            titulo: "Radar",
            texto: "Three to four hours with the partners and a report with a two-year plan: which area to start with, which task makes sense and what each wave delivers."
          },
          {
            titulo: "Wave 0",
            texto: "Three months. The brain with the criteria for one practice area, permissions by client and a first skill in use, such as drafting a report."
          },
          {
            titulo: "Wave 1",
            texto: "Three more months for day-to-day work: client replies, a page for each account and proposals."
          },
          {
            titulo: "Wave 2",
            texto: "Three more months to add other practice areas and track hours and results by client."
          }
        ]
      },
      faq: {
        titulo: "Frequently asked questions",
        items: [
          {
            pregunta: "What happens with confidential client information?",
            respuesta: "Before anything is loaded, you define which information is used, under what authorization and who can see it. Permissions are set by person and by client, and everything a skill does is logged. Professional secrecy and your agreements with each client set the limit."
          },
          {
            pregunta: "Can AI sign documents or give a professional opinion?",
            respuesta: "The opinion and the signature belong to the professional. AI Central prepares the draft, shows where each fact comes from and flags what it couldn't confirm."
          },
          {
            pregunta: "How do you keep it from making up a law or a ruling?",
            respuesta: "Every draft shows its sources, and a citation without one is flagged for review. Mistakes are still possible, which is why a professional checks every citation before the document goes out."
          },
          {
            pregunta: "Do we have to change our accounting or practice management software?",
            respuesta: "You keep using the same systems. AI Central works with that information and with the team's documents, email and spreadsheets. The Radar defines what to connect first."
          },
          {
            pregunta: "Does it work for a small firm?",
            respuesta: "Yes. When partners handle clients themselves, writing down their judgment takes the repeat questions off their plate. You start with a single task, the one that comes up most."
          },
          {
            pregunta: "What if every client is different?",
            respuesta: "The case and the facts change. How you analyze it, what you check and how you present it repeat, and that's what gets written down."
          },
          {
            pregunta: "What about junior staff?",
            respuesta: "They keep learning on real cases. They have the partners' criteria and the reason behind each correction at hand, and partners spend their time teaching what isn't written down."
          },
          {
            pregunta: "How do we get started?",
            respuesta: "With the free online assessment: you answer a few questions and see where your company stands and where to start. The next step is the Radar, three to four hours with the partners and a report with a two-year plan. From there, we implement in three-month waves. The Radar has a fixed price, and each wave is quoted with a fixed scope before it starts."
          }
        ]
      },
      cierre: {
        titulo: "Start with an AI assessment of your firm",
        texto: "Answer a few questions about how your team handles documents, clients and proposals, and see where to start with AI. Then, if you want it, we build your AI plan for free. If you would rather talk it through, book a meeting."
      }
    },
    {
      clave: "distribucion-mayorista",
      blog: "distribucion-mayorista",
      nombre: "Wholesale distribution",
      resumen: "Distributors and wholesalers: the judgment behind taking orders, keeping customers, collecting and planning deliveries, written down for the whole team.",
      meta: {
        titulo: "AI for wholesale distributors | INNOV.AS",
        descripcion: "AI for wholesale distributors: orders, customers who are buying less, collections, inventory and deliveries, prepared with your team's judgment for review."
      },
      h1: "AI for wholesale distributors",
      respuesta: "A distributor serves many customers who buy a little at a time, and often. Results hinge on details your most experienced people know: how each customer orders, who deserves patience on a payment, which delivery goes first. INNOV.AS talks with sales, the warehouse, purchasing and collections, writes that judgment down and loads it into AI Central. From there, skills build orders, point out which customers are buying less and prepare the delivery plan. A person decides on price, on credit and on when each truck leaves.",
      datos: [
        {
          texto: "In a survey of distributors, run by a publication of the U.S. wholesalers' association, 25% report AI pilots or use in customer service, 24% in pricing and margins, 22% in inventory and demand, 19% in sales and 13% in logistics and delivery. There were 426 responses, and between 349 and 412 depending on the area. Technology companies sponsored it, and the report doesn't say which countries the responses came from.",
          fuente: "MDM and NAW, In Pursuit of Value: Where 400+ Distributors Are Investing in AI Today",
          url: "https://www.descartes.com/sites/default/files/media/documents/2026-05/MDM-NAW-Research-Paper-In-Pursuit-of-Value-Where-400-Distributors-are-Investing-in-AI-Today-April-2026.pdf",
          anio: 2026,
          region: "United States",
          grafico: {
            tipo: "barras",
            dibujo: "pallets",
            titulo: "Distributors surveyed that report AI pilots or use, by area",
            items: [
              {
                etiqueta: "Customer service",
                valor: 25
              },
              {
                etiqueta: "Pricing and margins",
                valor: 24
              },
              {
                etiqueta: "Inventory and demand",
                valor: 22
              },
              {
                etiqueta: "Sales",
                valor: 19
              },
              {
                etiqueta: "Logistics and delivery",
                valor: 13
              }
            ]
          }
        },
        {
          texto: "In Brazil, 16.6% of wholesale companies with ten or more people employed used AI in 2025. Across all companies of that size, it was 17.5%. Only companies with IT specialists or an IT department were asked, and the percentage is calculated over all companies.",
          fuente: "OECD, ICT access and usage by businesses, with data from Cetic.br",
          url: "https://data-explorer.oecd.org/vis?df%5Bds%5D=dsDisseminateFinalDMZ&df%5Bid%5D=DSD_ICT_B%40DF_BUSINESSES&df%5Bag%5D=OECD.STI.DEP&dq=BRA.A.G14_B.PT_ENT.G46%2B_T.S_GE10&pd=2025%2C2025&to%5BTIME_PERIOD%5D=false",
          anio: 2025,
          region: "Brazil",
          grafico: {
            tipo: "barras",
            dibujo: "camiones",
            titulo: "Companies in Brazil with ten or more people employed that use AI",
            items: [
              {
                etiqueta: "Wholesale trade",
                valor: 16.6
              },
              {
                etiqueta: "All companies",
                valor: 17.5
              }
            ]
          }
        },
        {
          texto: "In Spain, 37.8% of wholesale companies with ten or more employees and an internet connection used AI in the first quarter of 2026. Across all companies of that size with an internet connection, it was 33.6%.",
          fuente: "INE (Spain's statistics office), Survey on ICT use and e-commerce in companies",
          url: "https://www.ine.es/jaxi/Tabla.htm?L=0&tpx=83040",
          anio: 2026,
          region: "Spain",
          grafico: {
            tipo: "barras",
            dibujo: "cajas",
            titulo: "Companies in Spain with ten or more employees and an internet connection that use AI",
            items: [
              {
                etiqueta: "Wholesale trade",
                valor: 37.8
              },
              {
                etiqueta: "All companies",
                valor: 33.6
              }
            ]
          }
        }
      ],
      dolores: {
        titulo: "Where the time goes at a distributor",
        items: [
          {
            titulo: "Every order gets written twice",
            texto: "The customer sends a voice note and someone types it into the system. If it says the usual, you have to find the person who knows what the usual is."
          },
          {
            titulo: "A customer stops buying and nobody notices",
            texto: "The month's total looks fine. Inside it, one store ordered half as much and another already buys from a competitor."
          },
          {
            titulo: "The supplier report goes out at the last minute",
            texto: "Each supplier wants its own format. You walk into the meeting with a spreadsheet that was just finished and no time to read it."
          },
          {
            titulo: "The delivery plan lives in one person's head",
            texto: "They know who receives early, where the truck can't get in and what gets loaded last. The day they're out, orders come back."
          },
          {
            titulo: "You collect from whoever comes to mind",
            texto: "Hundreds of small accounts carry a balance. Who gets more time and who doesn't depends on whom you ask."
          },
          {
            titulo: "Slow stock turns up when it's about to expire",
            texto: "Everyone watches what's missing. What you have too much of waits on a shelf until the next count."
          }
        ]
      },
      procesos: {
        titulo: "Which processes at a distributor can be automated with AI",
        bajada: "Your ERP holds the data. Around it there's the work of reading messages, comparing lists, letting people know and asking questions. Skills prepare that part, following your company's rules.",
        areas: [
          {
            nombre: "Order taking",
            tareas: [
              "Messages, voice notes and photos turned into an order",
              "Products under the name each customer uses",
              "Stockouts and possible substitutes",
              "Quantities that look unusual"
            ],
            skill: "The order arrives built, with doubts flagged and the question to the customer already drafted. Your order desk confirms it before it goes in."
          },
          {
            nombre: "Sales and customers",
            tareas: [
              "Customers whose orders are slowing down",
              "Product lines a customer has dropped",
              "A brief before every visit",
              "Reasons for each drop, recorded by the rep"
            ],
            skill: "Each rep starts the week with a short list and a reason for every customer on it. They decide whom to visit and what to offer, within the limits leadership has set."
          },
          {
            nombre: "Purchasing and suppliers",
            tareas: [
              "Sales reports in each supplier's format",
              "Products that are slowing down",
              "Upcoming expiration dates and return terms",
              "Topics for the next negotiation"
            ],
            skill: "The skill organizes the numbers and flags what doesn't add up. Purchasing checks them, chooses what to share and decides what to reorder."
          },
          {
            nombre: "Warehouse and delivery",
            tareas: [
              "Orders grouped by zone and by vehicle",
              "Each customer's delivery windows and conditions",
              "Drops that have failed before",
              "Changes when a truck can't go out"
            ],
            skill: "The suggested plan applies the rules written down by the person who plans deliveries today. That person adjusts it and releases it."
          },
          {
            nombre: "Collections and back office",
            tareas: [
              "Accounts ranked by priority",
              "Payment promises that weren't kept",
              "Disputes that are holding up a payment",
              "Messages in the tone each customer calls for"
            ],
            skill: "Collections opens the day with the list and the messages ready. Giving more time or holding a delivery is up to the person authorized to decide."
          }
        ]
      },
      consola: {
        eyebrow: "Skills at work",
        titulo: "What your most experienced people know, in every order and every delivery",
        rotulo: "Illustrative example · made-up data",
        nota: "And anyone with permission can ask AI Central what was agreed with a customer or a supplier.",
        rotulos: {
          enMarcha: "Running",
          listo: "Done",
          antes: "Before",
          ahora: "Now"
        },
        skills: [
          {
            pestana: "Orders",
            nombre: "Order from a voice note",
            disparador: "When a customer sends a message",
            pasos: [
              "Listens to the voice note",
              "Recognizes the products",
              "Checks stock",
              "Builds the order"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Customer",
                    "Corner Grocery"
                  ],
                  [
                    "Order",
                    "6 products, 14 cases"
                  ],
                  [
                    "To confirm",
                    "2-liter water out of stock"
                  ]
                ]
              },
              {
                texto: "Hi, we have your order for tomorrow. We're out of 2-liter water. We can send the 1.5-liter bottles, like last time. Let us know if that works."
              },
              {
                acciones: {
                  si: "Send question",
                  no: "Edit",
                  hecho: "Question sent",
                  descartado: "Being edited"
                }
              },
              {
                fuente: "Substitution list approved by sales"
              }
            ],
            antes: "12 minutes per order",
            ahora: "2 minutes of review"
          },
          {
            pestana: "Customers",
            nombre: "Customers who are buying less",
            disparador: "Every Monday at 7:30 am",
            pasos: [
              "Compares with each customer's pattern",
              "Rules out seasonal dips",
              "Looks for the reason",
              "Builds a list for each rep"
            ],
            resultado: [
              {
                filas: [
                  [
                    "Northside Market",
                    "No orders for 3 weeks"
                  ],
                  [
                    "Plaza Newsstand",
                    "Stopped buying cookies"
                  ],
                  [
                    "Harbor Bar",
                    "Unanswered complaint"
                  ]
                ]
              },
              {
                texto: "Start with Harbor Bar: orders dropped after a complaint about two broken cases, and it's still open."
              },
              {
                acciones: {
                  si: "Send to rep",
                  no: "Review",
                  hecho: "With the rep",
                  descartado: "Held for review"
                }
              }
            ],
            antes: "At month end, if anyone looked",
            ahora: "Every Monday"
          },
          {
            pestana: "Deliveries",
            nombre: "Tomorrow's deliveries",
            disparador: "Every day at 5:00 pm, once orders close",
            pasos: [
              "Takes the confirmed orders",
              "Applies windows and conditions",
              "Splits the load",
              "Flags what doesn't fit"
            ],
            resultado: [
              {
                barras: [
                  {
                    etiqueta: "Truck 1, capacity used",
                    valor: 92
                  },
                  {
                    etiqueta: "Truck 2, capacity used",
                    valor: 78
                  }
                ]
              },
              {
                filas: [
                  [
                    "Receives before 9:00 am",
                    "Sun Bakery, goes first"
                  ],
                  [
                    "Doesn't fit",
                    "1 order, not urgent"
                  ]
                ]
              },
              {
                acciones: {
                  si: "Send to warehouse",
                  no: "Adjust",
                  hecho: "With the warehouse",
                  descartado: "Being adjusted"
                }
              }
            ],
            antes: "2 hours every afternoon",
            ahora: "25 minutes of review"
          },
          {
            pestana: "Collections",
            nombre: "Today's collections",
            disparador: "Every day at 8:00 am",
            pasos: [
              "Gathers balances and promises",
              "Checks for disputes",
              "Ranks by priority",
              "Drafts the messages"
            ],
            resultado: [
              {
                filas: [
                  [
                    "To message",
                    "18 accounts"
                  ],
                  [
                    "To call",
                    "4 accounts"
                  ],
                  [
                    "On hold",
                    "2, with an open dispute"
                  ]
                ]
              },
              {
                texto: "Hi, we're writing about the invoice that was due Tuesday. If you've already paid, send us the receipt and we'll record it today."
              },
              {
                acciones: {
                  si: "Send messages",
                  no: "Edit",
                  hecho: "Messages sent",
                  descartado: "Being edited"
                }
              }
            ],
            antes: "Half a morning to build the list",
            ahora: "15 minutes of review"
          }
        ]
      },
      decisiones: {
        titulo: "Decisions that depend on who's in today",
        bajada: "The system shows the balance, the stock and the order. People know what to do about them, and everyone handles it their own way until it's written down.",
        rotuloHoy: "Today",
        rotuloCon: "With AI Central",
        items: [
          {
            titulo: "What to substitute for a missing product",
            hoy: "Something similar goes out, and sometimes it comes back.",
            con: "It's written down what each customer accepts and when to ask them first."
          },
          {
            titulo: "Which customer to visit first",
            hoy: "Reps follow the usual route.",
            con: "The rep sees who has changed how they buy and what might be behind it, then plans the route."
          },
          {
            titulo: "When to deliver to a customer who owes you",
            hoy: "Sales says yes and collections says no.",
            con: "Both teams see the same rule and the same account. The right person approves any exception, and it's recorded."
          },
          {
            titulo: "Which order can wait until tomorrow",
            hoy: "Whoever loads the truck settles it.",
            con: "The plan already separates what's urgent from what can wait, with the reason in view."
          },
          {
            titulo: "When to stop buying a product",
            hoy: "It gets reordered because it always has been.",
            con: "Purchasing sees how it's moving, who buys it and what the supplier accepts before deciding."
          }
        ]
      },
      implementacion: {
        titulo: "How it is implemented at a distributor",
        texto: "We start with one territory, one product line or one group of customers, and the people who handle them every day. Conversations are short and based on real cases: a confusing order, a delivery that came back, a difficult account. Each team approves its rules before they're used. Your customers keep ordering the way they do today, and your ERP stays the same.",
        fases: [
          {
            titulo: "Radar",
            texto: "Three to four hours with leadership and a report with a two-year plan: which task to start with, what data it needs and what each wave delivers."
          },
          {
            titulo: "Wave 0",
            texto: "Three months. The brain with one team's judgment, permissions for each role and a first skill in use, such as building orders."
          },
          {
            titulo: "Wave 1",
            texto: "Three more months to add sales and collections: customers who are buying less, priorities and messages."
          },
          {
            titulo: "Wave 2",
            texto: "Three more months for deliveries, inventory and supplier reports."
          }
        ]
      },
      faq: {
        titulo: "Frequently asked questions",
        items: [
          {
            pregunta: "Do my customers have to change how they order?",
            respuesta: "No. They can keep using messages, phone calls or their sales rep. What changes is what happens next: the order arrives built for your team to review. The Radar defines which channel to start with."
          },
          {
            pregunta: "What if it misreads an order?",
            respuesta: "It can happen, which is why a person confirms before the order goes in. Anything unclear is flagged, and every correction helps improve the list of names and substitutes."
          },
          {
            pregunta: "Do we have to replace our ERP?",
            respuesta: "You keep using the same one. AI Central works with that information and with the team's messages, spreadsheets and documents. The Radar looks at what to connect first."
          },
          {
            pregunta: "Does it replace our sales reps?",
            respuesta: "Your reps know the customers, visit them and negotiate. AI Central prepares the information and takes data entry off their plate, so they walk into each visit knowing what has changed."
          },
          {
            pregunta: "Who decides on pricing and credit?",
            respuesta: "The same people who decide today. The skill shows the rule and the data, and any exception needs approval from someone authorized to give it."
          },
          {
            pregunta: "Can suppliers see my customers' data?",
            respuesta: "Only what you decide to share. It's written down what each supplier receives and what stays in the company, and a person approves everything that goes out."
          },
          {
            pregunta: "Does it work if we carry thousands of products?",
            respuesta: "Yes. You start with one product line or one group of customers, clean up those names and codes, and add the rest once that's working."
          },
          {
            pregunta: "How do we get started?",
            respuesta: "With the free online assessment: you answer a few questions and see where your company stands and where to start. The next step is the Radar, three to four hours with leadership and a report with a two-year plan. From there, we implement in three-month waves. The Radar has a fixed price, and each wave is quoted with a fixed scope before it starts."
          }
        ]
      },
      cierre: {
        titulo: "Start with an AI assessment of your distribution company",
        texto: "Answer a few questions about how your team handles orders, customers and deliveries, and see where to start with AI. Then, if you want it, we build your AI plan for free. If you would rather talk it through, book a meeting."
      }
    }
  ],
}
