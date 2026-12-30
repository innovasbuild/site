/**
 * Legal text (English). Same structure as es.ts. Inline markup: **bold**, _italic_, and [text](link);
 * links that start with "/" are internal.
 */
import type { LegalDocument } from "./es"

export const labels = {
  eyebrow: "Legal",
  updated: "Last updated: December 2026",
  backHome: "← Back to home",
  seeTerms: "View Terms and Conditions",
  seePrivacy: "View Privacy Policy",
}

export const privacidad: LegalDocument = {
  title: "Privacy Policy",
  sections: [
    {
      title: "1. Introduction",
      blocks: [
        {
          p: `INNOV.AS ("INNOV.AS," "we," "us," "our") designs and operates agentic automation solutions, artificial intelligence agents, and data platforms for companies and organizations, and offers AI adoption programs for teams. This Privacy Policy describes how we collect, use, store, and protect the personal information we process in connection with our services and your use of our website, **innov.as**.`,
        },
        {
          p: `By using our services or interacting with our site, you accept the terms of this policy. If you don't agree, please don't use our services.`,
        },
      ],
    },
    {
      title: "2. Information we collect",
      blocks: [
        {
          p: `**Contact and inquiry information:** when you complete the contact form on our website, we collect your full name, email address, phone number, company, and the content of your message.`,
        },
        {
          p: `**Client operational data:** in the course of providing our services, we may process operational and business data supplied by the client (processes, systems, documentation) solely to design, build, and operate the agreed systems.`,
        },
        {
          p: `**Training program participant data:** when you enroll in an AI adoption program (for example, Desde Adentro), we collect your contact details, your company, and your progress in the program.`,
        },
        {
          p: `**Website usage data:** technical information such as IP address, browser type, pages visited, and session length, collected through standard web analytics tools.`,
        },
      ],
    },
    {
      title: "3. How we use your information",
      blocks: [
        { p: `We use the information we collect for the following purposes:` },
        {
          ul: [
            `To respond to inquiries and manage the sales and onboarding process.`,
            `To design, build, and operate the systems and programs you contract with us.`,
            `To improve and optimize our services, agents, and training content.`,
            `To comply with legal and contractual obligations.`,
            `To send service-related communications (project updates, reports, program news).`,
            `To prevent fraud and keep our systems secure.`,
          ],
        },
        {
          p: `We don't use personal data supplied by our clients for any purpose other than providing the agreed service.`,
        },
      ],
    },
    {
      title: "4. Legal basis for processing",
      blocks: [
        {
          ul: [
            `**Performance of a contract:** to deliver the services you contracted.`,
            `**Consent:** when the user gives it expressly (contact forms, program enrollment).`,
            `**Legitimate interest:** to improve our services and prevent fraud.`,
            `**Legal obligation:** when applicable law requires us to retain or report data.`,
          ],
        },
      ],
    },
    {
      title: "5. Sharing data with third parties",
      blocks: [
        {
          p: `INNOV.AS doesn't sell, rent, or trade personal data to third parties. We may share information in the following limited cases:`,
        },
        {
          ul: [
            `**Technology infrastructure providers:** hosting, cloud databases, and automation platforms (for example, n8n and Supabase) that act as data processors under confidentiality agreements.`,
            `**Integrations the client contracts for:** CRMs and other tools specified in the service agreement.`,
            `**AI model and web search providers:** when you request a report or a plan, as explained in section 13.`,
            `**Legal authorities:** when required by law or court order.`,
          ],
        },
        {
          p: `All third parties with access to personal data are bound by contractual confidentiality and security obligations.`,
        },
      ],
    },
    {
      title: "6. Data retention",
      blocks: [
        {
          ul: [
            `Contact form data: up to 24 months after the last interaction.`,
            `Client operational data: for the term of the contract and up to 12 months after it ends.`,
            `Program participant data: for the duration of the program and up to 12 months after it ends.`,
          ],
        },
        { p: `After these periods, we securely delete or anonymize the data.` },
      ],
    },
    {
      title: "7. Your rights",
      blocks: [
        {
          p: `Under applicable data protection law, you have the right to access, correct, and delete your personal data, to restrict or object to its processing, and to data portability.`,
        },
        {
          p: `To exercise any of these rights, including the **deletion of your personal data**, email us at [hola@innov.as](mailto:hola@innov.as) with the subject line "Exercise of rights" or "Data deletion request." We will respond within 30 business days.`,
        },
      ],
    },
    {
      title: "8. Data security",
      blocks: [
        {
          p: `We implement reasonable technical and organizational measures to protect personal information, including encryption in transit, role-based access control, and activity monitoring across our systems.`,
        },
      ],
    },
    {
      title: "9. Cookies and similar technologies",
      blocks: [
        {
          p: `Our website may use first-party and third-party cookies for analytics and functionality. You can set your browser to reject cookies, although this may affect how the site works.`,
        },
      ],
    },
    {
      title: "10. Minors",
      blocks: [
        {
          p: `Our services are intended exclusively for companies, organizations, and professionals. We don't knowingly collect personal data from anyone under 18.`,
        },
      ],
    },
    {
      title: "11. Changes to this policy",
      blocks: [
        {
          p: `We may update this Privacy Policy from time to time. The "last updated" date at the top of the document shows when it was last revised.`,
        },
      ],
    },
    {
      title: "12. Deleting your personal data",
      blocks: [
        { p: `You can request deletion of your personal data at any time by sending an email to:` },
        {
          card: {
            title: `Data deletion request`,
            lines: [`Email: [hola@innov.as](mailto:hola@innov.as)`],
            note: `Suggested subject line: _"Personal data deletion request."_ Include your full name and the email address or phone number associated with your account or interaction.`,
            highlight: true,
          },
        },
        { p: `We will process your request within 30 business days.` },
      ],
    },
    {
      title: "13. AI assessment and plan",
      blocks: [
        {
          p: `This section explains what we do with your data when you request an opportunity report or an AI plan at **innov.as/en/opportunity-report**. Some parts apply only if you take the assessment, and we say so each time.`,
        },
        {
          ul: [
            `**Data we ask for:** your name, company email, company, website, industry, size, and an optional note. If you take the assessment, we also store your answers, the industry you type if yours isn't on the list, the channel that brought you here (for example, LinkedIn or one of our emails) and, if the link you opened had a campaign code, that code.`,
            `**Confirmation:** we send you an email with a link. Until you open that link and confirm the request, we don't read your website or build anything. If 4 hours go by and you haven't confirmed, we save your details and what you answered in our CRM, the system where we keep our business contacts, so someone on the team can write to you. After 72 hours we delete the request from the request database, but the CRM copy stays.`,
            `**Reading your website:** we read public pages on your company's site: the home page and up to four more.`,
            `**Use of AI:** we use AI models from other providers. They receive your company's details, your note, and the text of your website. For the report, they also receive your name. If you take the assessment, they receive some of your answers but not your name. We don't send them your email. AI writes the report and part of the plan. If it isn't available, you get a more general version.`,
            `**New industries:** if you take the assessment and type an industry we don't know yet, we may search the internet for public information about it. We search based on what you typed, without adding your company's name or your details. We keep what we find under that industry's name, and it may be used in other companies' plans.`,
            `**Publication:** the report or plan is published at a link, and we unpublish it after 90 days. It carries your company's name. The report may include what you wrote in the note, so don't put anything confidential there. The plan also shows some of your answers. Anyone with the link can see it. We ask search engines not to list it.`,
            `**What we delete after 90 days:** we unpublish the report or plan, delete its content, and remove your name, email, company, website, domain, note, any industry you typed, and the campaign code from the request database. If a request ends in an error, we delete it from the request database 90 days after you made it. Anything already in the CRM is kept as explained below.`,
            `**What we keep after that:** our internal activity log keeps the address of the report or plan, which includes your company's name. The request database keeps, among other things, the industry you chose, your company's size, the language, the dates, the request's internal identifiers and, if you take the assessment, the answers you picked from a list and the channel you came from. That data is not anonymous: combined with our other records, it can be linked back to your company.`,
            `**CRM:** in INNOV.AS's CRM we store the details of your request: name, email, company, website, industry (including one you typed), size, note, and the link to the report or plan. If you take the assessment, we also store a summary of your answers. We may also open a sales opportunity. Someone on the team may write to offer you a meeting. This data is not deleted after 90 days: we keep it for up to 24 months after the last interaction. You can ask us to delete it sooner, as explained in section 12.`,
            `**Measurement:** on the assessment and the plan, we use only Google Analytics. On the report and on presentations made for a specific company, we also use HubSpot, which receives the page's title and full address, including the company's name. We don't send Google Analytics your answers, your company's name, or the full address of your report or plan. On the assessment, Google Analytics records which questions you saw and the channel that brought you here, without your answers. On the waiting page we don't load any measurement tools. Separately from measurement, we run an automatic bot check when you submit your request.`,
            `**Technical cookies:** confirmation and the waiting page use two cookies: **informe_token** (up to 15 minutes) and **informe_id** (1 day). While you take the assessment, your progress is stored only in your browser, in that tab, and is deleted when you submit your request. If you close the tab before that, it's lost, unless your browser restores it. It doesn't include your contact details.`,
          ],
        },
      ],
    },
    {
      title: "14. Contact",
      blocks: [
        { p: `For any questions about this policy or how we handle your data, contact us at:` },
        {
          card: {
            title: `INNOV.AS`,
            lines: [`Email: [hola@innov.as](mailto:hola@innov.as)`, `Web: [innov.as](https://innov.as)`],
          },
        },
      ],
    },
  ],
}

export const terminos: LegalDocument = {
  title: "Terms and Conditions",
  sections: [
    {
      title: "1. Acceptance of the terms",
      blocks: [
        {
          p: `These Terms and Conditions ("Terms") govern access to and use of the services of **INNOV.AS** ("INNOV.AS," "we," "us"), including the **innov.as** website and the data transformation, agentic automation, and AI adoption program services we provide to companies, organizations, and teams.`,
        },
        {
          p: `By contracting our services, accessing the website, or completing any contact form, the user states that they have read, understood, and accepted these Terms in full. If you act on behalf of a company or organization, you represent that you have the authority to bind it.`,
        },
        { p: `If you don't accept these Terms, you must not use our services or the website.` },
      ],
    },
    {
      title: "2. Description of the service",
      blocks: [
        {
          p: `INNOV.AS provides services to design and build data and artificial intelligence systems for companies and organizations. The services may include:`,
        },
        {
          ul: [
            `**Digital assistants and AI agents:** customer service, inquiries, document analysis, and other AI workflows, using judgment where judgment is needed and deterministic logic where precision is needed.`,
            `**Process automation bots:** orchestration with integration tools: approvals, reports, and synchronization between systems.`,
            `**Company Brain and data platforms:** platforms that bring together business information and decisions, and that scale to new units, verticals, or countries.`,
            `**Analytics and visualization:** dashboards and data platforms for operational decisions.`,
            `**AI adoption programs:** team training (for example, the Desde Adentro program) to build AI capabilities inside the client organization.`,
          ],
        },
        {
          p: `The specific scope of each service is set out in the commercial agreement signed by the parties. INNOV.AS reserves the right to modify, expand, or discontinue features with prior notice to the client.`,
        },
      ],
    },
    {
      title: "3. Nature of the service: AI systems and agents",
      blocks: [
        { p: `The client acknowledges that:` },
        {
          ul: [
            `The agents INNOV.AS builds are artificial intelligence systems that operate within workflows and parameters defined jointly with the client.`,
            `The agents are not human beings, and they act on the client's behalf according to the agreed configuration.`,
            `The quality and relevance of the responses depend in part on the information the client provides during discovery and configuration.`,
            `The client is ultimately responsible for the communications sent to its end users through INNOV.AS systems, and must make sure the configured content complies with applicable law.`,
          ],
        },
      ],
    },
    {
      title: "4. Methodology, assessment, and stages",
      blocks: [
        {
          p: `The service begins with an assessment process (Radar) and a discovery process (Method Map). When the client contracts a transformation stage, or "wave," the client and INNOV.AS agree on:`,
        },
        {
          ul: [
            `The workflow or process to implement.`,
            `The scope and price of the stage.`,
            `The acceptance criteria (UAT) that determine delivery.`,
          ],
        },
        {
          p: `The client agrees to provide, in full and on time, the information needed to design and configure the systems (processes, data, system access). Delays in providing this information may extend implementation timelines without liability for INNOV.AS.`,
        },
      ],
    },
    {
      title: "5. Plans, pricing, and billing",
      blocks: [
        {
          p: `Pricing and billing terms are set out in the specific commercial agreement. Unless stated otherwise:`,
        },
        {
          ul: [
            `Each stage or recurring service is billed as agreed in the service contract.`,
            `Prices don't include local taxes that may apply in the client's jurisdiction.`,
            `Non-payment of invoices for more than 15 business days may result in suspension of the service, after notice to the client.`,
          ],
        },
      ],
    },
    {
      title: "6. Client obligations",
      blocks: [
        { p: `The client agrees to:` },
        {
          ul: [
            `Use the service only for lawful purposes and in compliance with the law of its jurisdiction.`,
            `Obtain the consents it needs from its end users to process their data through INNOV.AS systems.`,
            `Not instruct INNOV.AS agents to send communications that are deceptive, fraudulent, or discriminatory, or that violate the rights of third parties.`,
            `Keep the configured access credentials and integrations confidential.`,
            `Notify INNOV.AS of any change in its operations that could affect how the systems are configured.`,
          ],
        },
      ],
    },
    {
      title: "7. Intellectual property",
      blocks: [
        {
          p: `All developments, methodologies, workflows, agent models, prompts, configurations, and systems created by INNOV.AS are and remain the exclusive intellectual property of INNOV.AS, even when they were designed specifically for a client's operation.`,
        },
        {
          p: `The client retains ownership of all of its own information that it provides for configuring the systems (data, processes, business information). INNOV.AS will not use that information for any purpose other than providing the contracted service.`,
        },
        {
          p: `The client receives a limited, non-exclusive, non-transferable license to use the configured systems for the term of the service contract.`,
        },
      ],
    },
    {
      title: "8. Confidentiality",
      blocks: [
        {
          p: `Both parties agree to keep confidential the information that the other party designates as confidential or that by its nature should be understood as confidential. This obligation continues for 3 years after the service agreement ends.`,
        },
        {
          p: `This obligation does not apply to information that is in the public domain, that the recipient already knew, or that must be disclosed by law or by a competent authority.`,
        },
      ],
    },
    {
      title: "9. Limitation of liability",
      blocks: [
        { p: `To the fullest extent permitted by applicable law, INNOV.AS will not be liable for:` },
        {
          ul: [
            `Indirect, incidental, special, or consequential damages, including lost profits, loss of data, or reputational harm.`,
            `Service interruptions caused by force majeure, failures of third-party platforms, or causes beyond INNOV.AS's reasonable control.`,
            `Specific business results. The impacts estimated in commercial proposals are projections based on industry benchmarks and are not a guarantee of results.`,
            `Decisions the client's team makes based on information the systems provide.`,
          ],
        },
        {
          p: `INNOV.AS's total cumulative liability to the client for any claim will not exceed the amount the client paid in the 3 months immediately before the event that gave rise to the claim.`,
        },
      ],
    },
    {
      title: "10. Cancellation and termination",
      blocks: [
        {
          p: `**By the client:** the client may cancel the service at any time with 30 calendar days' notice and no penalty, unless there is a fixed-term contract with specific conditions. Cancellation does not entitle the client to a refund for stages already invoiced.`,
        },
        {
          p: `**By INNOV.AS:** INNOV.AS may terminate the contract with immediate effect in the event of a serious breach of these Terms by the client, unlawful use of the service, or repeated non-payment. In less serious cases, INNOV.AS will give 30 days' notice.`,
        },
        {
          p: `**Effects of termination:** when the contract ends, INNOV.AS will make the client's own data available to the client in an exportable format for 30 days. After that period, the data will be deleted in accordance with the Privacy Policy.`,
        },
      ],
    },
    {
      title: "11. Changes to these terms",
      blocks: [
        {
          p: `INNOV.AS may modify these Terms from time to time. Changes take effect 30 days after they are published at [innov.as/en/terms](/en/terms), unless the law requires a longer period. Continued use of the service after that date means you accept the new Terms.`,
        },
      ],
    },
    {
      title: "12. Governing law and jurisdiction",
      blocks: [
        {
          p: `These Terms are governed by the laws of Argentina. Any dispute that the parties cannot resolve amicably will be submitted to the competent ordinary courts of the City of Buenos Aires, Argentina, and the parties expressly waive any other jurisdiction that might apply.`,
        },
      ],
    },
    {
      title: "13. Severability and entire agreement",
      blocks: [
        {
          p: `If any provision of these Terms is held invalid or unenforceable, the remaining provisions will stay in full force. These Terms, together with the specific commercial agreement and the Privacy Policy, are the entire agreement between the parties on the subject matter they cover.`,
        },
      ],
    },
    {
      title: "14. Contact",
      blocks: [
        { p: `For questions about these Terms:` },
        {
          card: {
            title: `INNOV.AS`,
            lines: [`Email: [hola@innov.as](mailto:hola@innov.as)`, `Web: [innov.as](https://innov.as)`],
          },
        },
      ],
    },
  ],
}
