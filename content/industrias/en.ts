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
            texto: "Three to four hours with the leadership team and a report with a two-year plan: which processes to take on first and what each wave delivers. It costs USD 1,500, credited when you go ahead with Wave 0."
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
            pregunta: "How much does it cost to get started?",
            respuesta: "The first step is the Radar: three to four hours with your leadership team and a report with a two-year plan. It costs USD 1,500, credited if you go on to Wave 0."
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
    }
  ],
}
