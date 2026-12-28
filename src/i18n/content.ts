export type Lang = "it" | "en";

export const shared = {
  baseUrl: "https://francescopandolfi.it",
  name: "Francesco Pandolfi",
  role: "Software & AI Engineer",
  email: "ciao@francescopandolfi.it",
  emailLines: ["CIAO@", "FRANCESCO", "PANDOLFI.IT"],
  linkedin: "https://www.linkedin.com/in/francesco-pandolfi-dev/",
  github: "https://github.com/FrancescoPandolfi",
  devto: "https://dev.to/francescopandolfi",
  gravatar: "https://gravatar.com/francescopandolfi",
  medium: "https://medium.com/@francescopandolfi",
  piva: "01480410552",
  ogImage: "https://francescopandolfi.it/og-image.jpg",
};

export interface SiteContent {
  lang: Lang;
  htmlLang: string;
  ogLocale: string;
  inLanguage: string;
  path: string;
  altPath: string;
  title: string;
  description: string;
  ogAlt: string;
  nav: {
    ariaLabel: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
    home: string;
    capabilities: string;
    stack: string;
    impact: string;
    contact: string;
    backToTop: string;
  };
  hero: {
    ariaLabel: string;
    jpLabel: string;
    microLabel: string;
    subline: string;
    line1: string;
    line2: string;
    ctaLabel: string;
    scrollLabel: string;
    portraitAlt: string;
  };
  manifesto: {
    lines: string[];
    lead: string;
    pillars: {
      code: string;
      label: string;
      text: string;
    }[];
    ctaInline: string;
  };
  triptych: {
    line1: string;
    line2: string;
    captions: string[];
  };
  capabilitiesSection: {
    jpLabel: string;
    marqueeText: string;
    areasLabel: string;
    areasList: string[];
    stackLabel: string;
    stackList: string[];
    approachLabel: string;
    approachHeadline: string;
  };
  impactSection: {
    jpLabel: string;
    marqueeText: string;
    servicesLabel: string;
    services: {
      problem: string;
      solution: string;
    }[];
    worksLabel: string;
    workLinkLabel: string;
    works: {
      title: string;
      meta: string;
      detail: string;
      url?: string;
    }[];
  };
  contactSection: {
    marqueeText: string;
    kicker: string;
    subline: string;
    copyLabel: string;
    copiedLabel: string;
    colophon: string;
  };
  serviceTypes: string[];
  knowsAbout: string[];
}

export const content: Record<Lang, SiteContent> = {
  it: {
    lang: "it",
    htmlLang: "it",
    ogLocale: "it_IT",
    inLanguage: "it-IT",
    path: "/",
    altPath: "/en/",
    title:
      "Francesco Pandolfi — Software Engineer & AI, freelance | Software B2B con l’AI dentro",
    description:
      "Software engineer freelance. Aiuto aziende e software house a portare l’AI nei gestionali che usano già: meno dati ricopiati a mano e AI collegata ai programmi di tutti i giorni. Sviluppo software B2B da 7 anni.",
    ogAlt: "Francesco Pandolfi — Software B2B, con l’AI dentro",
    nav: {
      ariaLabel: "Navigazione principale",
      menuOpenLabel: "Apri menu",
      menuCloseLabel: "Chiudi menu",
      home: "Home",
      capabilities: "In breve",
      stack: "Competenze",
      impact: "Servizi & Lavori",
      contact: "Contatti",
      backToTop: "Torna su",
    },
    hero: {
      ariaLabel: "Presentazione",
      jpLabel: "AIエンジニアリング",
      microLabel: "FRANCESCO PANDOLFI — SOFTWARE ENGINEER & AI, FREELANCE",
      subline: "DA 7 ANNI SVILUPPO SOFTWARE PER AZIENDE",
      line1: "SOFTWARE B2B,",
      line2: "CON L’AI DENTRO",
      ctaLabel: "→ SCRIVIMI",
      scrollLabel: "SCORRI ↓",
      portraitAlt: "Francesco Pandolfi — Software Engineer & AI, freelance",
    },
    manifesto: {
      lines: [
        "> MENO COPIA E INCOLLA",
        "> MENO ERRORI",
        "> PIÙ LAVORO VERO :›",
      ],
      lead: "Aiuto aziende e software house a portare l’AI nei gestionali che usano già.",
      pillars: [
        {
          code: "01",
          label: "Esperienza",
          text: "In team, ho contribuito a oltre 40 gestionali e piattaforme B2B.",
        },
        {
          code: "02",
          label: "Metodo",
          text: "Ogni risultato dell’AI passa da controlli automatici prima di arrivare a te.",
        },
        {
          code: "03",
          label: "Freelance",
          text: "Lavoro a progetto o come consulente, anche dentro un team già avviato.",
        },
      ],
      ctaInline: "→ PARLIAMO DEL TUO PROGETTO →",
    },
    triptych: {
      line1: "SE L’AI NON TI SERVE,",
      line2: "TE LO DICO",
      captions: [
        "01 / AI NEL GESTIONALE",
        "02 / DATI DAI DOCUMENTI",
        "03 / CONTROLLI AUTOMATICI",
      ],
    },
    capabilitiesSection: {
      jpLabel: "アーキテクチャ",
      marqueeText: "COMPETENZE",
      areasLabel: "COSA COSTRUISCO:",
      areasList: [
        "Interfacce per Team Operativi",
        "API & Backend",
        "Database",
        "Integrazioni tra Programmi",
        "Automazioni con AI",
      ],
      stackLabel: "TECNOLOGIE:",
      stackList: [
        "TypeScript",
        "Angular",
        "Node.js",
        "Python",
        "FastAPI",
        "PostgreSQL",
        "Docker",
        "Playwright & CI/CD",
      ],
      approachLabel: "CHI SONO:",
      approachHeadline:
        "Sono Francesco, sviluppatore freelance. Conosco i gestionali dall’interno, quindi so dove l’AI fa risparmiare tempo e dove è meglio una regola semplice.",
    },
    impactSection: {
      jpLabel: "実績",
      marqueeText: "SERVIZI & LAVORI",
      servicesLabel: "SERVIZI",
      services: [
        {
          problem: "Ricopi ordini a mano?",
          solution:
            "L’AI li legge e prepara i dati. Tu controlli e confermi.",
        },
        {
          problem: "L’AI resta fuori dal gestionale?",
          solution:
            "La collego ai dati e ai programmi con cui lavori ogni giorno.",
        },
        {
          problem: "Troppi clic per una cosa sola?",
          solution:
            "Trovo i passaggi inutili e li tolgo.",
        },
      ],
      worksLabel: "LAVORI",
      workLinkLabel: "VEDI SU GITHUB →",
      works: [
        {
          title: "Eventi sportivi internazionali",
          meta: "In team",
          detail:
            "Interfaccia, componenti condivisi e backend per i sistemi che organizzano gli eventi.",
        },
        {
          title: "Garanzie, ordini e riparazioni",
          meta: "In team",
          detail:
            "Una piattaforma con negozio online per i rivenditori. Curo buona parte dell’interfaccia Angular, i test end-to-end e parti del backend Java.",
        },
        {
          title: "Rebasilisk",
          meta: "Progetto mio · Open source",
          detail:
            "Un programma veloce per lavorare con Git dal browser. Un file Python, uno HTML e nessuna dipendenza.",
          url: `${shared.github}/rebasilisk`,
        },
      ],
    },
    contactSection: {
      marqueeText: "CONTATTI",
      kicker: "SCRIVI DIRETTAMENTE A ME ☟",
      subline: "HAI UN’IDEA O VUOI UN PARERE? RISPONDO SEMPRE.",
      copyLabel: "[ COPIA EMAIL ]",
      copiedLabel: "[ COPIATA ✓ ]",
      colophon: `${shared.name.toUpperCase()} — P.IVA ${shared.piva} — FRANCESCOPANDOLFI.IT`,
    },
    serviceTypes: [
      "Estrazione di dati dai documenti",
      "Integrazione dell’AI nei gestionali",
      "Miglioramento di gestionali esistenti",
    ],
    knowsAbout: [
      "Software Engineering",
      "AI Integration",
      "Document Data Extraction",
      "B2B Platforms",
      "ERP",
      "TypeScript",
      "Angular",
      "Node.js",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Docker",
      "Playwright",
      "CI/CD",
    ],
  },
  en: {
    lang: "en",
    htmlLang: "en",
    ogLocale: "en_US",
    inLanguage: "en-US",
    path: "/en/",
    altPath: "/",
    title:
      "Francesco Pandolfi — Freelance Software & AI Engineer | Business software with AI inside",
    description:
      "Freelance software engineer. I help companies and software teams bring AI into the business software they already use: less retyping, and AI connected to everyday tools. 7 years building B2B software.",
    ogAlt: "Francesco Pandolfi — Business software, with AI inside",
    nav: {
      ariaLabel: "Primary navigation",
      menuOpenLabel: "Open menu",
      menuCloseLabel: "Close menu",
      home: "Home",
      capabilities: "In short",
      stack: "Skills",
      impact: "Services & Work",
      contact: "Contact",
      backToTop: "Back to top",
    },
    hero: {
      ariaLabel: "Introduction",
      jpLabel: "AIエンジニアリング",
      microLabel: "FRANCESCO PANDOLFI — FREELANCE SOFTWARE & AI ENGINEER",
      subline: "7 YEARS BUILDING SOFTWARE FOR BUSINESSES",
      line1: "BUSINESS SOFTWARE,",
      line2: "WITH AI INSIDE",
      ctaLabel: "→ EMAIL ME",
      scrollLabel: "SCROLL ↓",
      portraitAlt: "Francesco Pandolfi — Freelance Software & AI Engineer",
    },
    manifesto: {
      lines: [
        "> LESS COPY AND PASTE",
        "> FEWER MISTAKES",
        "> MORE REAL WORK :›",
      ],
      lead: "I help companies and software teams bring AI into the business software they already use.",
      pillars: [
        {
          code: "01",
          label: "Experience",
          text: "As part of a team, I’ve contributed to 40+ ERPs and B2B platforms.",
        },
        {
          code: "02",
          label: "Method",
          text: "Everything AI produces goes through automated checks before it reaches you.",
        },
        {
          code: "03",
          label: "Freelance",
          text: "I work by the project or as a consultant, also inside an existing team.",
        },
      ],
      ctaInline: "→ LET’S TALK ABOUT YOUR PROJECT →",
    },
    triptych: {
      line1: "IF YOU DON’T NEED AI,",
      line2: "I’LL TELL YOU",
      captions: [
        "01 / AI IN YOUR ERP",
        "02 / DATA FROM DOCUMENTS",
        "03 / AUTOMATED CHECKS",
      ],
    },
    capabilitiesSection: {
      jpLabel: "アーキテクチャ",
      marqueeText: "SKILLS",
      areasLabel: "WHAT I BUILD:",
      areasList: [
        "Interfaces for Operations Teams",
        "APIs & Backend",
        "Databases",
        "Integrations between Tools",
        "Automations with AI",
      ],
      stackLabel: "TECHNOLOGIES:",
      stackList: [
        "TypeScript",
        "Angular",
        "Node.js",
        "Python",
        "FastAPI",
        "PostgreSQL",
        "Docker",
        "Playwright & CI/CD",
      ],
      approachLabel: "ABOUT ME:",
      approachHeadline:
        "I’m Francesco, a freelance developer. I know business software from the inside, so I know where AI saves time and where a simple rule works better.",
    },
    impactSection: {
      jpLabel: "実績",
      marqueeText: "SERVICES & WORK",
      servicesLabel: "SERVICES",
      services: [
        {
          problem: "Still retyping orders by hand?",
          solution:
            "AI reads them and prepares the data. You check and confirm.",
        },
        {
          problem: "Is AI stuck outside your ERP?",
          solution:
            "I connect it to the data and tools you work with every day.",
        },
        {
          problem: "Too many clicks for one thing?",
          solution: "I find the pointless steps and remove them.",
        },
      ],
      worksLabel: "WORK",
      workLinkLabel: "SEE IT ON GITHUB →",
      works: [
        {
          title: "International sports events",
          meta: "In a team",
          detail:
            "Interface, shared components and backend for the systems that run the events.",
        },
        {
          title: "Warranties, orders and repairs",
          meta: "In a team",
          detail:
            "A platform with an online shop for resellers. I build much of the Angular interface, the end-to-end tests and parts of the Java backend.",
        },
        {
          title: "Rebasilisk",
          meta: "My own project · Open source",
          detail:
            "A fast Git client that runs in your browser. One Python file, one HTML file, no dependencies.",
          url: `${shared.github}/rebasilisk`,
        },
      ],
    },
    contactSection: {
      marqueeText: "CONTACT",
      kicker: "WRITE TO ME DIRECTLY ☟",
      subline:
        "GOT AN IDEA, OR WANT A SECOND OPINION? I ALWAYS REPLY.",
      copyLabel: "[ COPY EMAIL ]",
      copiedLabel: "[ COPIED ✓ ]",
      colophon: `${shared.name.toUpperCase()} — VAT IT${shared.piva} — FRANCESCOPANDOLFI.IT`,
    },
    serviceTypes: [
      "Data extraction from documents",
      "AI integration into ERPs",
      "Improvement of existing ERPs",
    ],
    knowsAbout: [
      "Software Engineering",
      "AI Integration",
      "Document Data Extraction",
      "B2B Platforms",
      "ERP",
      "TypeScript",
      "Angular",
      "Node.js",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Docker",
      "Playwright",
      "CI/CD",
    ],
  },
};
