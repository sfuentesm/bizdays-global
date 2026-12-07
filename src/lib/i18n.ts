// ============================================
// BizDays Global — i18n Configuration
// Minimal i18n system for EN/ES
// ============================================

import type { Locale, Dictionary } from "@/types";

export const defaultLocale: Locale = "en";
export const locales: Locale[] = ["en", "es"];

const dictionaries: Record<Locale, Dictionary> = {
  en: {
    meta: {
      title: "Business Day Calculator — Working Days & Holidays",
      description:
        "Calculate working days, delivery dates and public holidays for 170+ countries. Free calculator with forward and backward counting.",
      titleTemplate: "Business Days Calculator for {country} | Holidays & Working Days",
      descriptionTemplate:
        "Calculate working days in {country} excluding weekends and {country} public holidays. Free online tool for delivery date planning.",
    },
    home: {
      hero: {
        title: "Calculate Business Days",
        highlight: "Across 170+ Countries",
        subtitle:
          "A free calculator for delivery dates, notice periods and payment terms. Pick a country, enter a start date and a number of business days, and it skips that country's weekend and public holidays.",
        startButton: "Start Calculating",
      },
      stats: [
        { value: "170+", label: "Countries" },
        { value: "±365", label: "Business days per count" },
        { value: "Free", label: "No signup" },
        { value: "EN · ES", label: "Languages" },
      ],
      features: {
        title: "Why teams choose BizDays Global",
        items: [
          {
            title: "Transparent holiday data",
            description:
              "Public-holiday calendars provided through the open-source date-holidays project, with clear limitations and links to official sources for further checking.",
          },
          {
            title: "Instant calculations",
            description:
              "The calculation runs in your browser, so the result appears immediately and the dates you enter are not sent to any server.",
          },
          {
            title: "Country weekend rules",
            description:
              "Each country uses its own weekly rest days — Friday and Saturday in Saudi Arabia or Israel, for example. You can also count Saturday as a working day.",
          },
          {
            title: "Bidirectional counting",
            description:
              "Count forward to find a delivery date, or count backward to find a shipping deadline. Negative days supported.",
          },
          {
            title: "No signup required",
            description:
              "Open the page, pick your country, and get your answer. No accounts and no subscriptions.",
          },
          {
            title: "Country planning pages",
            description:
              "Dedicated pages with a holiday table, a reproducible calculation example, source notes, and practical planning guidance.",
          },
        ],
      },
      howItWorks: {
        title: "How it works",
        steps: [
          {
            title: "Select your country",
            description:
              "Choose from 170+ countries. We load the public-holiday calendar available through date-holidays for the current year.",
          },
          {
            title: "Set your parameters",
            description:
              "Pick a start date, enter the number of business days to add (or subtract), and choose whether Saturdays count.",
          },
          {
            title: "Get your result",
            description:
              "Instantly see the end date, a breakdown of skipped weekends and holidays, and which specific holidays were excluded.",
          },
        ],
      },
      useCases: {
        title: "Built for professionals",
        subtitle:
          "Typical situations where counting business days instead of calendar days changes the date.",
        items: [
          {
            title: "International logistics",
            description:
              "Calculate precise delivery windows for cross-border shipments accounting for local holidays at origin and destination.",
          },
          {
            title: "Human resources",
            description:
              "Compute notice periods, probation end dates, and payroll deadlines that comply with local labor regulations.",
          },
          {
            title: "Finance & legal",
            description:
              "Determine settlement dates, contract deadlines, and regulatory filing windows that exclude non-business days.",
          },
          {
            title: "Project management",
            description:
              "Plan international sprint timelines and milestone dates that account for team members in different countries.",
          },
        ],
      },
      faq: {
        title: "Frequently asked questions",
        items: [
          {
            question: "What is a business day?",
            answer:
              "A business day (also called a working day) is any day that is not a weekend or a public holiday. Most countries consider Monday through Friday as business days, though this varies by region.",
          },
          {
            question: "How accurate is the holiday data?",
            answer:
              "Holiday data comes from date-holidays, an open-source library maintained by its community. The site states which version it uses, and the main country pages link the official source used to review them. Regional and industry holidays may be missing, so verify critical dates with the relevant authority.",
          },
          {
            question: "Can I count business days backward?",
            answer:
              "Yes. Enter a negative number of business days to count backward from your start date. This is useful for finding shipping deadlines when you know the required delivery date.",
          },
          {
            question: "Does this tool account for regional holidays?",
            answer:
              "Our tool focuses on national public holidays. Some countries have regional holidays that vary by state or province. For regional accuracy, always cross-reference with local government sources.",
          },
          {
            question: "Is this calculator free to use?",
            answer:
              "Yes. BizDays Global is free, needs no signup and has no paid features. The site is funded by advertising.",
          },
          {
            question: "Why do I need a business days calculator?",
            answer:
              "Manual counting is error-prone, especially across borders. Missing a single holiday can delay a shipment, push a contract deadline or shift a payment date. A calculator applies the same rules every time.",
          },
        ],
      },
      blog: {
        title: "Latest from the blog",
        subtitle:
          "Practical guides on business days, public holidays, and deadline planning for global teams.",
        button: "Go to the blog",
        readMore: "Read article",
      },
      countries: {
        title: "Browse country pages",
        subtitle:
          "Quick links to popular country calculators — useful for bookmarking and sharing.",
      },
      cta: {
        title: "Ready to calculate?",
        subtitle: "All you need is a start date, a number of business days and a country.",
        button: "Try the calculator",
      },
    },
    nav: {
      calculator: "Calculator",
      howItWorks: "How It Works",
      faq: "FAQ",
      blog: "Blog",
      countries: "Countries",
      about: "About",
      startCalculating: "Start Calculating",
    },
    calculator: {
      title: "Business Days Calculator",
      subtitle:
        "Calculate delivery dates excluding weekends and public holidays worldwide.",
      startDate: "Start Date",
      businessDays: "Business Days",
      country: "Country",
      countryPlaceholder: "Search for a country...",
      includeSaturdays: "Include Saturdays as working days",
      calculate: "Calculate End Date",
      calculating: "Calculating...",
      result: {
        title: "Result",
        endDate: "End Date",
        summary: "Summary",
        skippedWeekends: "Weekend days skipped",
        skippedHolidays: "Public holidays skipped",
        holidayList: "Holidays excluded",
        summarySkipped: "Skipped",
        summaryWeekendDays: "weekend day",
        summaryWeekendDaysPlural: "weekend days",
        summaryHolidays: "holiday",
        summaryHolidaysPlural: "holidays",
        summaryNone: "No weekends or holidays were skipped.",
        summaryAnd: "and",
      },
    },
    common: {
      advertisement: "Advertisement",
      footer: {
        tagline: "The free business days calculator for global teams.",
        disclaimer:
          "BizDays Global provides estimates based on public holiday data. Always verify critical dates with local authorities.",
        links: {
          privacy: "Privacy Policy",
          terms: "Terms of Service",
          cookies: "Cookie Policy",
          legal: "Legal Notice",
          contact: "Contact",
          privacySettings: "Privacy settings",
        },
      },
    },
    legal: {
      privacy: {
        title: "Privacy Policy",
        description:
          "Privacy Policy of BizDays Global. Learn how we collect, use, and protect your personal data.",
        lastUpdated: "Last updated: 07/12/2026",
        sections: [
          {
            heading: "1. Data Controller",
            content:
              "The entity responsible for the processing of your personal data is:\n\nSergio Fuentes Moreno\nCalle Rosario 95, Bajo Comercial, Albacete, España\nEmail: legal@bizdaysglobal.com\n\nIf you have any questions about this Privacy Policy, please contact us at the email address above.",
          },
          {
            heading: "2. Data We Collect",
            content:
              "We may collect the following types of information:\n\n• **Technical data**: IP address, browser, device type and the pages requested, recorded in our hosting provider's server logs for security and operation.\n• **Advertising data**: Google AdSense and its partners may use cookies or similar identifiers to serve and measure ads. In the European Economic Area, the United Kingdom and Switzerland this only happens according to the choices you make in the consent message.\n• **Contact information**: If you write to us (the contact form opens your email app), we receive your name, email address and message.\n\nThe calculator runs in your browser: the dates and countries you enter are not sent to our servers. We do not collect sensitive personal data and do not require an account.",
          },
          {
            heading: "3. Purpose of Data Processing",
            content:
              "We process your data for the following purposes:\n\n• **Service provision and security**: To operate BizDays Global and protect it against abuse.\n• **Advertising**: To display advertisements through Google AdSense. In the European Economic Area, the United Kingdom and Switzerland, personalised ads are only shown with your consent.\n• **Communication**: To respond to your messages.\n• **Legal compliance**: To comply with applicable legal obligations.",
          },
          {
            heading: "4. Legal Basis (GDPR)",
            content:
              "We process your personal data based on:\n\n• **Consent** (Art. 6(1)(a) GDPR): For advertising cookies and personalised advertising, collected through Google's consent management platform.\n• **Legitimate interest** (Art. 6(1)(f) GDPR): For the server logs needed to keep the website secure, and to answer the messages you send us.",
          },
          {
            heading: "5. Third-Party Services",
            content:
              "We use the following third-party services that may process your data:\n\n• **Google AdSense** (Google Ireland Limited and Google LLC): Advertising and the consent message shown to visitors from the European Economic Area, the United Kingdom and Switzerland. [How Google uses information from sites that use its services](https://policies.google.com/technologies/partner-sites)\n• **Vercel**: Website hosting. [Vercel Privacy Policy](https://vercel.com/legal/privacy-policy)\n\nThese services may transfer data outside the EU/EEA. Appropriate safeguards apply (Standard Contractual Clauses or the EU–US Data Privacy Framework).",
          },
          {
            heading: "6. Data Retention",
            content:
              "We retain your data only for as long as necessary:\n\n• **Consent choices**: Stored by Google's consent platform on your device; you can change them at any time with the “Privacy settings” link in the footer.\n• **Contact messages**: Until your inquiry is resolved, plus up to 12 months for reference.\n• **Server logs**: According to our hosting provider's retention periods (typically a few days to 30 days).",
          },
          {
            heading: "7. Your Rights",
            content:
              'Under the GDPR, you have the right to:\n\n• **Access** your personal data.\n• **Rectify** inaccurate data.\n• **Erase** your data ("right to be forgotten").\n• **Restrict** processing.\n• **Data portability**.\n• **Object** to processing.\n• **Withdraw consent** at any time.\n\nTo exercise these rights, contact us at legal@bizdaysglobal.com. You also have the right to lodge a complaint with your local Data Protection Authority.',
          },
          {
            heading: "8. Security",
            content:
              "We implement appropriate technical and organizational measures to protect your personal data, including HTTPS encryption, secure hosting infrastructure, and access controls.",
          },
          {
            heading: "9. Children's Privacy",
            content:
              "BizDays Global is not intended for children under 16 years of age. We do not knowingly collect data from children.",
          },
          {
            heading: "10. Changes to This Policy",
            content:
              "We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated revision date. We encourage you to review this policy periodically.",
          },
        ],
      },
      terms: {
        title: "Terms of Service",
        description:
          "Terms of Service of BizDays Global. Read the conditions for using our business days calculator.",
        lastUpdated: "Last updated: 07/12/2026",
        sections: [
          {
            heading: "1. Acceptance of Terms",
            content:
              'By accessing and using BizDays Global (the "Service"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the Service.',
          },
          {
            heading: "2. Description of Service",
            content:
              'BizDays Global is a free online tool that calculates business days (working days) by excluding weekends and public holidays for countries worldwide. The Service is provided "as is" and is intended for informational and planning purposes only.',
          },
          {
            heading: "3. Accuracy Disclaimer",
            content:
              "While we strive to provide accurate holiday data, we do NOT guarantee the accuracy, completeness, or timeliness of the information provided. Public holiday data is sourced from open-source databases and may not reflect:\n\n• Regional or local holidays.\n• Last-minute government changes to holiday schedules.\n• Sector-specific non-working days.\n\n**You should always verify critical dates with local authorities or official sources before making business decisions.**",
          },
          {
            heading: "4. Limitation of Liability",
            content:
              "To the maximum extent permitted by law, BizDays Global and its operators shall not be liable for any direct, indirect, incidental, special, consequential, or punitive damages arising from:\n\n• Use or inability to use the Service.\n• Errors or inaccuracies in calculations.\n• Business decisions made based on the Service's output.\n• Interruptions to the Service.",
          },
          {
            heading: "5. Intellectual Property",
            content:
              "The BizDays Global name, logo, design, and original content are the property of their respective owners. The source code is available under open-source license. Third-party libraries used in the Service retain their respective licenses.",
          },
          {
            heading: "6. Acceptable Use",
            content:
              "You agree NOT to:\n\n• Use the Service for any unlawful purpose.\n• Attempt to gain unauthorized access to our systems.\n• Use automated tools to scrape or overload the Service.\n• Reproduce or redistribute the Service for commercial purposes without permission.",
          },
          {
            heading: "7. Third-Party Links and Advertising",
            content:
              "The Service may contain links to third-party websites and display advertisements served by Google AdSense. We are not responsible for the content, privacy practices, or terms of third-party sites. Advertising cookies are only used as described in our Cookie Policy.",
          },
          {
            heading: "8. Modifications",
            content:
              "We reserve the right to modify, suspend, or discontinue the Service (or any part thereof) at any time without notice. We may also update these Terms of Service periodically. Continued use of the Service constitutes acceptance of updated terms.",
          },
          {
            heading: "9. Governing Law",
            content:
              "These Terms shall be governed by and construed in accordance with the laws of Albacete, España. Any disputes arising from the use of this Service shall be subject to the exclusive jurisdiction of the courts of Albacete, España.",
          },
          {
            heading: "10. Contact",
            content:
              "For questions about these Terms of Service, contact us at legal@bizdaysglobal.com.",
          },
        ],
      },
      cookies: {
        title: "Cookie Policy",
        description:
          "Cookie Policy of BizDays Global. Learn what cookies we use and how to manage them.",
        lastUpdated: "Last updated: 07/12/2026",
        sections: [
          {
            heading: "1. What Are Cookies?",
            content:
              "Cookies are small text files stored on your device when you visit a website. They help websites function properly, remember preferences, and provide analytics and advertising features.",
          },
          {
            heading: "2. Cookies We Use",
            content:
              "BizDays Global uses the following types of cookies and similar technologies:\n\n**Strictly necessary:**\n• Technical storage needed to deliver the pages and remember your consent choices. These do not require consent.\n\n**Advertising (Google AdSense):**\n• Google and its advertising partners may set cookies or use similar identifiers to show ads, limit how often you see them and measure their performance. In the European Economic Area, the United Kingdom and Switzerland they are only used according to your choices in the consent message. More information: [How Google uses cookies in advertising](https://policies.google.com/technologies/ads).\n\nWe do not use analytics cookies.",
          },
          {
            heading: "3. Cookie Consent",
            content:
              "Visitors from the European Economic Area, the United Kingdom and Switzerland see a consent message provided by Google's consent management platform, certified under the IAB Transparency and Consent Framework. No advertising cookies are used before you make a choice.\n\nYou can review or withdraw your consent at any time with the “Privacy settings” link in the footer of every page.",
          },
          {
            heading: "4. Managing Cookies",
            content:
              "You can manage cookies through:\n\n• **Privacy settings**: Use the “Privacy settings” link in the footer to reopen the consent message.\n• **Browser settings**: Most browsers allow you to block or delete cookies. Refer to your browser's help documentation.\n• **Google ad settings**: Manage ad personalisation at [myadcenter.google.com](https://myadcenter.google.com).\n\nNote: blocking cookies does not prevent you from using the calculator.",
          },
          {
            heading: "5. Cookie Duration",
            content:
              "• **Session cookies**: Deleted when you close your browser.\n• **Persistent cookies**: Remain on your device for a set period or until you delete them. The duration of advertising cookies is set by Google and its partners and is listed in the consent message.",
          },
          {
            heading: "6. Changes to This Policy",
            content:
              "We may update this Cookie Policy to reflect changes in the cookies we use or for legal reasons. Check this page periodically for updates.",
          },
          {
            heading: "7. Contact",
            content:
              "For questions about our use of cookies, contact us at legal@bizdaysglobal.com.",
          },
        ],
      },
      legalNotice: {
        title: "Legal Notice",
        description:
          "Legal Notice (Aviso Legal) of BizDays Global. Website ownership and legal information.",
        lastUpdated: "Last updated: 07/12/2026",
        sections: [
          {
            heading: "1. Website Owner",
            content:
              "In compliance with the duty of information set forth in Article 10 of Law 34/2002 on Information Society Services and Electronic Commerce (LSSI-CE), the following information is provided:\n\n• **Owner**: Sergio Fuentes Moreno\n• **Tax ID (NIF/CIF)**: 49904748S\n• **Address**: Calle Rosario 95, Bajo Comercial, Albacete, España\n• **Email**: legal@bizdaysglobal.com\n• **Website**: https://bizdaysglobal.com",
          },
          {
            heading: "2. Purpose of the Website",
            content:
              "BizDays Global is an informational website that provides a free online business days calculator and guides about working days and public holidays. The website is funded through online advertising (Google AdSense).",
          },
          {
            heading: "3. Intellectual Property",
            content:
              "All content on this website, including but not limited to text, graphics, logos, icons, images, and software, is the property of BizDays Global or its content suppliers and is protected by international intellectual property laws.\n\nThe open-source code powering this application is available under its respective license terms.",
          },
          {
            heading: "4. Limitation of Liability",
            content:
              "BizDays Global shall not be held responsible for:\n\n• Errors or inaccuracies in the calculated results.\n• Damages arising from the use of the information provided.\n• Third-party content accessed through links on this website.\n• Service interruptions caused by technical issues beyond our control.",
          },
          {
            heading: "5. Applicable Law and Jurisdiction",
            content:
              "This legal notice is governed by Albacete, España law. For any disputes, the parties agree to submit to the courts of Albacete, España, except where consumer protection law requires otherwise.",
          },
        ],
      },
    },
    contact: {
      title: "Contact Us",
      description:
        "Get in touch with the BizDays Global team. We'd love to hear from you.",
      subtitle:
        "Have a question, suggestion, or business inquiry? We'd love to hear from you.",
      form: {
        name: "Your Name",
        email: "Your Email",
        subject: "Subject",
        message: "Message",
        submit: "Send Message",
        successMessage:
          "Your email app should open with the message ready to send. If it doesn't, write to legal@bizdaysglobal.com.",
      },
      info: {
        title: "Other Ways to Reach Us",
        email: "Email: legal@bizdaysglobal.com",
        responseTime: "We typically respond within 24-48 hours.",
      },
    },
  },
  es: {
    meta: {
      title: "Calculadora de días laborables — Festivos y fechas",
      description:
        "Calcula días laborables, fechas de entrega y festivos en más de 170 países. Herramienta gratuita con conteo hacia delante y hacia atrás.",
      titleTemplate:
        "Calculadora de días laborables en {country} | Festivos y fechas",
      descriptionTemplate:
        "Calcula días hábiles en {country} excluyendo fines de semana y festivos de {country}. Herramienta gratuita para planificar entregas.",
    },
    home: {
      hero: {
        title: "Calcula días laborables",
        highlight: "en más de 170 países",
        subtitle:
          "Una calculadora gratuita para fechas de entrega, preavisos y vencimientos de pago. Elige un país, indica la fecha de inicio y los días hábiles, y se saltan el fin de semana y los festivos de ese país.",
        startButton: "Empieza a calcular",
      },
      stats: [
        { value: "170+", label: "Países" },
        { value: "±365", label: "Días hábiles por cálculo" },
        { value: "Gratis", label: "Sin registro" },
        { value: "ES · EN", label: "Idiomas" },
      ],
      features: {
        title: "Por qué los equipos eligen BizDays Global",
        items: [
          {
            title: "Datos de festivos transparentes",
            description:
              "Calendarios públicos proporcionados por el proyecto open source date-holidays, con enlaces a fuentes oficiales y limitaciones explicadas.",
          },
          {
            title: "Cálculos instantáneos",
            description:
              "El cálculo se hace en tu navegador: el resultado aparece al momento y las fechas que introduces no se envían a ningún servidor.",
          },
          {
            title: "Fin de semana de cada país",
            description:
              "Cada país usa sus propios días de descanso semanal: viernes y sábado en Arabia Saudí o Israel, por ejemplo. También puedes contar el sábado como laborable.",
          },
          {
            title: "Conteo bidireccional",
            description:
              "Cuenta hacia delante para saber cuándo llega una entrega o hacia atrás para saber cuándo hay que enviarla. Basta con introducir un número negativo.",
          },
          {
            title: "Sin registro necesario",
            description:
              "Abre la página, elige el país y tienes la respuesta. Sin cuentas ni suscripciones.",
          },
          {
            title: "Guías de planificación por país",
            description:
              "Páginas dedicadas con tabla de festivos, ejemplo reproducible, notas sobre las fuentes y orientación práctica.",
          },
        ],
      },
      howItWorks: {
        title: "Cómo funciona",
        steps: [
          {
            title: "Selecciona tu país",
            description:
              "Elige entre más de 170 países. Cargamos el calendario público disponible en date-holidays para el año actual.",
          },
          {
            title: "Configura tus parámetros",
            description:
              "Elige una fecha de inicio, introduce el número de días laborables a sumar (o restar), y decide si los sábados cuentan.",
          },
          {
            title: "Obtén tu resultado",
            description:
              "Ve instantáneamente la fecha final, un desglose de fines de semana y festivos omitidos, y qué festivos específicos se excluyeron.",
          },
        ],
      },
      useCases: {
        title: "Pensada para el trabajo diario",
        subtitle:
          "Situaciones habituales en las que contar días hábiles en lugar de naturales cambia la fecha.",
        items: [
          {
            title: "Logística internacional",
            description:
              "Calcula ventanas de entrega precisas para envíos transfronterizos teniendo en cuenta festivos locales en origen y destino.",
          },
          {
            title: "Recursos humanos",
            description:
              "Calcula períodos de preaviso, fechas de fin de prueba y plazos de nómina según la regulación laboral local.",
          },
          {
            title: "Finanzas y legal",
            description:
              "Determina fechas de liquidación, plazos contractuales y ventanas de cumplimiento regulatorio que excluyen días no laborables.",
          },
          {
            title: "Gestión de proyectos",
            description:
              "Planifica cronogramas de sprints internacionales y fechas de hitos teniendo en cuenta miembros del equipo en distintos países.",
          },
        ],
      },
      faq: {
        title: "Preguntas frecuentes",
        items: [
          {
            question: "¿Qué es un día laborable?",
            answer:
              "Un día laborable (también llamado día hábil) es cualquier día que no sea fin de semana ni festivo público. La mayoría de países consideran de lunes a viernes como días laborables, aunque varía según la región.",
          },
          {
            question: "¿Cómo de precisos son los datos de festivos?",
            answer:
              "Los festivos proceden de date-holidays, una librería de código abierto mantenida por su comunidad. Indicamos qué versión usamos y, en las páginas de los países principales, enlazamos la fuente oficial con la que se han revisado. Pueden faltar festivos regionales o sectoriales, así que comprueba las fechas críticas con el organismo competente.",
          },
          {
            question: "¿Puedo contar días laborables hacia atrás?",
            answer:
              "Sí. Introduce un número negativo de días laborables para contar hacia atrás desde tu fecha de inicio. Útil para encontrar plazos de envío cuando conoces la fecha de entrega requerida.",
          },
          {
            question: "¿Esta herramienta tiene en cuenta los festivos regionales?",
            answer:
              "Nuestra herramienta se centra en festivos públicos nacionales. Algunos países tienen festivos regionales que varían por comunidad autónoma o provincia. Para mayor precisión, consulta las fuentes oficiales locales.",
          },
          {
            question: "¿Es gratuita esta calculadora?",
            answer:
              "Sí. BizDays Global es gratuita, no pide registro y no tiene funciones de pago. El sitio se financia con publicidad.",
          },
          {
            question: "¿Por qué necesito una calculadora de días laborables?",
            answer:
              "Contar a mano es fácil de equivocar, sobre todo entre países. Olvidar un festivo puede retrasar un envío, mover un plazo contractual o cambiar la fecha de un pago. Una calculadora aplica siempre las mismas reglas.",
          },
        ],
      },
      blog: {
        title: "Lo último en el blog",
        subtitle:
          "Guías prácticas sobre días laborables, festivos y planificación de plazos para equipos internacionales.",
        button: "Ir al blog",
        readMore: "Leer artículo",
      },
      countries: {
        title: "Explora páginas por país",
        subtitle:
          "Accesos directos a calculadoras de países populares — útil para guardar y compartir.",
      },
      cta: {
        title: "¿Listo para calcular?",
        subtitle: "Solo necesitas una fecha de inicio, un número de días hábiles y un país.",
        button: "Probar la calculadora",
      },
    },
    nav: {
      calculator: "Calculadora",
      howItWorks: "Cómo funciona",
      faq: "FAQ",
      blog: "Blog",
      countries: "Países",
      about: "Acerca de",
      startCalculating: "Empieza a calcular",
    },
    calculator: {
      title: "Calculadora de días laborables",
      subtitle:
        "Calcula fechas de entrega excluyendo fines de semana y festivos a nivel mundial.",
      startDate: "Fecha de inicio",
      businessDays: "Días laborables",
      country: "País",
      countryPlaceholder: "Buscar un país...",
      includeSaturdays: "Incluir sábados como laborables",
      calculate: "Calcular fecha final",
      calculating: "Calculando...",
      result: {
        title: "Resultado",
        endDate: "Fecha final",
        summary: "Resumen",
        skippedWeekends: "Días de fin de semana omitidos",
        skippedHolidays: "Festivos omitidos",
        holidayList: "Festivos excluidos",
        summarySkipped: "Se omitieron",
        summaryWeekendDays: "día de fin de semana",
        summaryWeekendDaysPlural: "días de fin de semana",
        summaryHolidays: "festivo",
        summaryHolidaysPlural: "festivos",
        summaryNone: "No se omitieron fines de semana ni festivos.",
        summaryAnd: "y",
      },
    },
    common: {
      advertisement: "Publicidad",
      footer: {
        tagline:
          "La calculadora gratuita de días laborables para equipos globales.",
        disclaimer:
          "BizDays Global proporciona estimaciones basadas en datos de festivos públicos. Verifica siempre las fechas críticas con las autoridades locales.",
        links: {
          privacy: "Política de Privacidad",
          terms: "Términos del Servicio",
          cookies: "Política de Cookies",
          legal: "Aviso Legal",
          contact: "Contacto",
          privacySettings: "Configuración de privacidad",
        },
      },
    },
    legal: {
      privacy: {
        title: "Política de Privacidad",
        description:
          "Política de Privacidad de BizDays Global. Conoce cómo recogemos, usamos y protegemos tus datos personales.",
        lastUpdated: "Última actualización: 07/12/2026",
        sections: [
          {
            heading: "1. Responsable del Tratamiento",
            content:
              "El responsable del tratamiento de tus datos personales es:\n\nSergio Fuentes Moreno\nCalle Rosario 95, Bajo Comercial, Albacete, España\nEmail: legal@bizdaysglobal.com\n\nSi tienes alguna pregunta sobre esta Política de Privacidad, contáctanos en la dirección de correo electrónico indicada.",
          },
          {
            heading: "2. Datos que Recopilamos",
            content:
              "Podemos recopilar los siguientes tipos de información:\n\n• **Datos técnicos**: dirección IP, navegador, tipo de dispositivo y páginas solicitadas, que quedan en los registros del servidor de nuestro proveedor de alojamiento por motivos de seguridad y funcionamiento.\n• **Datos publicitarios**: Google AdSense y sus socios pueden usar cookies o identificadores similares para mostrar y medir anuncios. En el Espacio Económico Europeo, el Reino Unido y Suiza, solo lo hacen según lo que elijas en el mensaje de consentimiento.\n• **Información de contacto**: si nos escribes (el formulario abre tu aplicación de correo), recibimos tu nombre, tu email y tu mensaje.\n\nLa calculadora funciona en tu navegador: las fechas y los países que introduces no se envían a nuestros servidores. No recopilamos datos sensibles ni pedimos crear una cuenta.",
          },
          {
            heading: "3. Finalidad del Tratamiento",
            content:
              "Tratamos tus datos con las siguientes finalidades:\n\n• **Prestación del servicio y seguridad**: para que BizDays Global funcione y protegerlo frente a abusos.\n• **Publicidad**: para mostrar anuncios a través de Google AdSense. En el Espacio Económico Europeo, el Reino Unido y Suiza, los anuncios personalizados solo se muestran si das tu consentimiento.\n• **Comunicación**: para responder a tus mensajes.\n• **Cumplimiento legal**: para cumplir las obligaciones legales aplicables.",
          },
          {
            heading: "4. Base Legal (RGPD)",
            content:
              "Tratamos tus datos personales sobre la base de:\n\n• **Consentimiento** (art. 6.1.a RGPD): para las cookies publicitarias y la publicidad personalizada, recogido mediante la plataforma de gestión del consentimiento de Google.\n• **Interés legítimo** (art. 6.1.f RGPD): para los registros del servidor necesarios para la seguridad del sitio y para responder a los mensajes que nos envíes.",
          },
          {
            heading: "5. Servicios de Terceros",
            content:
              "Utilizamos los siguientes servicios de terceros que pueden tratar tus datos:\n\n• **Google AdSense** (Google Ireland Limited y Google LLC): publicidad y mensaje de consentimiento para visitantes del Espacio Económico Europeo, el Reino Unido y Suiza. [Cómo usa Google la información de los sitios que utilizan sus servicios](https://policies.google.com/technologies/partner-sites?hl=es)\n• **Vercel**: alojamiento web. [Política de Privacidad de Vercel](https://vercel.com/legal/privacy-policy)\n\nEstos servicios pueden transferir datos fuera de la UE/EEE. Se aplican las garantías adecuadas (Cláusulas Contractuales Tipo o Marco de Privacidad de Datos UE-EE. UU.).",
          },
          {
            heading: "6. Conservación de Datos",
            content:
              "Conservamos tus datos solo durante el tiempo necesario:\n\n• **Preferencias de consentimiento**: las guarda en tu dispositivo la plataforma de consentimiento de Google; puedes cambiarlas cuando quieras desde el enlace «Configuración de privacidad» del pie de página.\n• **Mensajes de contacto**: hasta resolver tu consulta y, como máximo, 12 meses más como referencia.\n• **Registros del servidor**: según los plazos de nuestro proveedor de alojamiento (normalmente entre unos días y 30 días).",
          },
          {
            heading: "7. Tus Derechos",
            content:
              'Según el RGPD, tienes derecho a:\n\n• **Acceder** a tus datos personales.\n• **Rectificar** datos inexactos.\n• **Suprimir** tus datos ("derecho al olvido").\n• **Limitar** el tratamiento.\n• **Portabilidad** de datos.\n• **Oponerte** al tratamiento.\n• **Retirar el consentimiento** en cualquier momento.\n\nPara ejercer estos derechos, contáctanos en legal@bizdaysglobal.com. También tienes derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD).',
          },
          {
            heading: "8. Seguridad",
            content:
              "Implementamos medidas técnicas y organizativas apropiadas para proteger tus datos personales, incluyendo cifrado HTTPS, infraestructura de alojamiento segura y controles de acceso.",
          },
          {
            heading: "9. Privacidad de Menores",
            content:
              "BizDays Global no está dirigido a menores de 16 años. No recopilamos datos de menores de forma consciente.",
          },
          {
            heading: "10. Cambios en esta Política",
            content:
              "Podemos actualizar esta Política de Privacidad periódicamente. Los cambios se publicarán en esta página con una fecha de revisión actualizada. Te recomendamos revisar esta política periódicamente.",
          },
        ],
      },
      terms: {
        title: "Términos del Servicio",
        description:
          "Términos del Servicio de BizDays Global. Lee las condiciones de uso de nuestra calculadora de días laborables.",
        lastUpdated: "Última actualización: 07/12/2026",
        sections: [
          {
            heading: "1. Aceptación de los Términos",
            content:
              'Al acceder y utilizar BizDays Global (el "Servicio"), aceptas quedar vinculado por estos Términos del Servicio. Si no estás de acuerdo con estos términos, por favor no utilices el Servicio.',
          },
          {
            heading: "2. Descripción del Servicio",
            content:
              'BizDays Global es una herramienta online gratuita que calcula días laborables (días hábiles) excluyendo fines de semana y festivos públicos de países de todo el mundo. El Servicio se proporciona "tal cual" y está destinado únicamente a fines informativos y de planificación.',
          },
          {
            heading: "3. Descargo de Responsabilidad sobre Exactitud",
            content:
              "Aunque nos esforzamos por proporcionar datos de festivos precisos, NO garantizamos la exactitud, integridad o actualidad de la información proporcionada. Los datos de festivos provienen de bases de datos de código abierto y pueden no reflejar:\n\n• Festivos regionales o locales.\n• Cambios de última hora en los calendarios festivos por parte de los gobiernos.\n• Días no laborables específicos de determinados sectores.\n\n**Siempre debes verificar las fechas críticas con las autoridades locales o fuentes oficiales antes de tomar decisiones empresariales.**",
          },
          {
            heading: "4. Limitación de Responsabilidad",
            content:
              "En la máxima medida permitida por la ley, BizDays Global y sus operadores no serán responsables de ningún daño directo, indirecto, incidental, especial, consecuente o punitivo derivado de:\n\n• El uso o la imposibilidad de uso del Servicio.\n• Errores o inexactitudes en los cálculos.\n• Decisiones empresariales tomadas basándose en los resultados del Servicio.\n• Interrupciones del Servicio.",
          },
          {
            heading: "5. Propiedad Intelectual",
            content:
              "El nombre, logotipo, diseño y contenido original de BizDays Global son propiedad de sus respectivos titulares. El código fuente está disponible bajo licencia de código abierto. Las librerías de terceros utilizadas conservan sus respectivas licencias.",
          },
          {
            heading: "6. Uso Aceptable",
            content:
              "Te comprometes a NO:\n\n• Utilizar el Servicio con fines ilícitos.\n• Intentar obtener acceso no autorizado a nuestros sistemas.\n• Usar herramientas automatizadas para hacer scraping o sobrecargar el Servicio.\n• Reproducir o redistribuir el Servicio con fines comerciales sin permiso.",
          },
          {
            heading: "7. Enlaces de Terceros y Publicidad",
            content:
              "El Servicio puede contener enlaces a sitios web de terceros y mostrar anuncios servidos por Google AdSense. No somos responsables del contenido, las prácticas de privacidad ni las condiciones de sitios de terceros. Las cookies publicitarias solo se usan como se describe en nuestra Política de Cookies.",
          },
          {
            heading: "8. Modificaciones",
            content:
              "Nos reservamos el derecho de modificar, suspender o interrumpir el Servicio (o cualquier parte del mismo) en cualquier momento sin previo aviso. También podemos actualizar estos Términos del Servicio periódicamente. El uso continuado del Servicio constituye la aceptación de los términos actualizados.",
          },
          {
            heading: "9. Ley Aplicable",
            content:
              "Estos Términos se regirán e interpretarán de acuerdo con las leyes de Albacete, España. Cualquier disputa derivada del uso de este Servicio estará sujeta a la jurisdicción exclusiva de los tribunales de Albacete, España.",
          },
          {
            heading: "10. Contacto",
            content:
              "Para preguntas sobre estos Términos del Servicio, contáctanos en legal@bizdaysglobal.com.",
          },
        ],
      },
      cookies: {
        title: "Política de Cookies",
        description:
          "Política de Cookies de BizDays Global. Conoce qué cookies usamos y cómo gestionarlas.",
        lastUpdated: "Última actualización: 07/12/2026",
        sections: [
          {
            heading: "1. ¿Qué son las Cookies?",
            content:
              "Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo cuando visitas un sitio web. Ayudan a que los sitios funcionen correctamente, recuerden preferencias y proporcionen funciones de análisis y publicidad.",
          },
          {
            heading: "2. Cookies que Utilizamos",
            content:
              "BizDays Global utiliza los siguientes tipos de cookies y tecnologías similares:\n\n**Estrictamente necesarias:**\n• Almacenamiento técnico necesario para servir las páginas y recordar tus preferencias de consentimiento. No requieren consentimiento.\n\n**Publicidad (Google AdSense):**\n• Google y sus socios publicitarios pueden instalar cookies o usar identificadores similares para mostrar anuncios, limitar cuántas veces ves cada uno y medir su rendimiento. En el Espacio Económico Europeo, el Reino Unido y Suiza solo se usan según lo que elijas en el mensaje de consentimiento. Más información: [Cómo utiliza Google las cookies en la publicidad](https://policies.google.com/technologies/ads?hl=es).\n\nNo utilizamos cookies de analítica.",
          },
          {
            heading: "3. Consentimiento de Cookies",
            content:
              "Si nos visitas desde el Espacio Económico Europeo, el Reino Unido o Suiza, verás un mensaje de consentimiento de la plataforma de gestión del consentimiento de Google, certificada en el Marco de Transparencia y Consentimiento de IAB (TCF). No se usan cookies publicitarias hasta que eliges.\n\nPuedes revisar o retirar tu consentimiento en cualquier momento desde el enlace «Configuración de privacidad» del pie de cada página.",
          },
          {
            heading: "4. Gestión de Cookies",
            content:
              "Puedes gestionar las cookies a través de:\n\n• **Configuración de privacidad**: usa el enlace «Configuración de privacidad» del pie de página para volver a abrir el mensaje de consentimiento.\n• **Configuración del navegador**: la mayoría de navegadores permiten bloquear o eliminar cookies.\n• **Configuración de anuncios de Google**: gestiona la personalización en [myadcenter.google.com](https://myadcenter.google.com).\n\nBloquear las cookies no impide usar la calculadora.",
          },
          {
            heading: "5. Duración de las Cookies",
            content:
              "• **Cookies de sesión**: se eliminan al cerrar el navegador.\n• **Cookies persistentes**: permanecen en tu dispositivo durante un periodo determinado o hasta que las borres. La duración de las cookies publicitarias la fijan Google y sus socios y figura en el mensaje de consentimiento.",
          },
          {
            heading: "6. Cambios en esta Política",
            content:
              "Podemos actualizar esta Política de Cookies para reflejar cambios en las cookies que utilizamos o por motivos legales. Consulta esta página periódicamente.",
          },
          {
            heading: "7. Contacto",
            content:
              "Para preguntas sobre nuestro uso de cookies, contáctanos en legal@bizdaysglobal.com.",
          },
        ],
      },
      legalNotice: {
        title: "Aviso Legal",
        description:
          "Aviso Legal de BizDays Global. Información sobre la titularidad del sitio web e información legal.",
        lastUpdated: "Última actualización: 07/12/2026",
        sections: [
          {
            heading: "1. Titular del Sitio Web",
            content:
              "En cumplimiento del deber de información recogido en el artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y del Comercio Electrónico (LSSI-CE), se facilitan los siguientes datos:\n\n• **Titular**: Sergio Fuentes Moreno\n• **NIF/CIF**: 49904748S\n• **Domicilio**: Calle Rosario 95, Bajo Comercial, Albacete, España\n• **Email**: legal@bizdaysglobal.com\n• **Sitio web**: https://bizdaysglobal.com",
          },
          {
            heading: "2. Objeto del Sitio Web",
            content:
              "BizDays Global es un sitio web informativo que ofrece una calculadora gratuita de días laborables y guías sobre días hábiles y festivos. El sitio se financia mediante publicidad online (Google AdSense).",
          },
          {
            heading: "3. Propiedad Intelectual",
            content:
              "Todo el contenido de este sitio web, incluyendo pero no limitado a textos, gráficos, logotipos, iconos, imágenes y software, es propiedad de BizDays Global o de sus proveedores de contenido y está protegido por las leyes internacionales de propiedad intelectual.\n\nEl código fuente de código abierto que alimenta esta aplicación está disponible bajo los términos de su respectiva licencia.",
          },
          {
            heading: "4. Limitación de Responsabilidad",
            content:
              "BizDays Global no se hace responsable de:\n\n• Errores o inexactitudes en los resultados calculados.\n• Daños derivados del uso de la información proporcionada.\n• Contenidos de terceros accedidos a través de enlaces en este sitio web.\n• Interrupciones del servicio causadas por problemas técnicos ajenos a nuestro control.",
          },
          {
            heading: "5. Ley Aplicable y Jurisdicción",
            content:
              "El presente aviso legal se rige por la legislación de Albacete, España. Para cualquier controversia, las partes se someten a los juzgados y tribunales de Albacete, España, salvo que la normativa de protección al consumidor disponga otra cosa.",
          },
        ],
      },
    },
    contact: {
      title: "Contacto",
      description:
        "Ponte en contacto con el equipo de BizDays Global. Nos encantaría saber de ti.",
      subtitle:
        "¿Tienes alguna pregunta, sugerencia o consulta comercial? Nos encantaría saber de ti.",
      form: {
        name: "Tu Nombre",
        email: "Tu Email",
        subject: "Asunto",
        message: "Mensaje",
        submit: "Enviar mensaje",
        successMessage:
          "Se abrirá tu aplicación de correo con el mensaje listo para enviar. Si no se abre, escríbenos a legal@bizdaysglobal.com.",
      },
      info: {
        title: "Otras Formas de Contactarnos",
        email: "Email: legal@bizdaysglobal.com",
        responseTime: "Normalmente respondemos en 24-48 horas.",
      },
    },
  },
};

/**
 * Get the dictionary for a given locale.
 */
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

/**
 * Check if a string is a valid locale.
 */
export function isValidLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}
