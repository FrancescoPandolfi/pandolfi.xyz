export type Lang = "it" | "en";

export const shared = {
  baseUrl: "https://www.pandolfi.xyz",
  name: "Francesco Pandolfi",
  role: "Senior Software Engineer",
  email: "francesco.pan@gmail.com",
  linkedin: "https://www.linkedin.com/in/francesco-pandolfi-dev/",
  github: "https://github.com/FrancescoPandolfi",
  piva: "01480410552",
  ogImage: "https://www.pandolfi.xyz/og-image.png",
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
    services: string;
    impact: string;
    stack: string;
    contact: string;
  };
  hero: {
    ariaLabel: string;
    headlineStart: string;
    headlineItalic: string;
    headlineLine2: string;
    lead: string;
    subtitle: string;
    cta: string;
    barLeft: string;
    scroll: string;
  };
  ticker: string[];
  servicesSection: {
    label: string;
    note: string;
    items: {
      index: string;
      glyph: "grid" | "orbit" | "pulse";
      title: string;
      description: string;
    }[];
  };
  impactSection: {
    label: string;
    noteLine1: string;
    noteLine2: string;
    items: {
      num: string;
      context: string;
      tag: string;
      result: string;
    }[];
  };
  stackSection: {
    label: string;
    coreLabel: string;
    approachLabel: string;
    approachStart: string;
    approachItalic: string;
    approachBody: string;
    coreStack: string[];
  };
  contactSection: {
    label: string;
    stamp: string;
    headlineStart: string;
    headlineItalic: string;
    headlineEnd: string;
    subline: string;
    copyLabel: string;
    copiedLabel: string;
  };
  footerLegal: string;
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
      "Francesco Pandolfi — Senior Software Engineer | Architettura Enterprise & Sistemi AI",
    description:
      "Consulente freelance Senior Software Engineer. Architettura Enterprise, gestionali B2B data-intensive (Angular, TypeScript, Node.js) e pipeline AI/RAG in produzione (Python, FastAPI).",
    ogAlt:
      "Francesco Pandolfi — Senior Software Engineer, Architettura Enterprise & Sistemi AI",
    nav: {
      ariaLabel: "Navigazione rapida",
      services: "Cosa faccio",
      impact: "Impatto",
      stack: "Stack",
      contact: "Contatti",
    },
    hero: {
      ariaLabel: "Introduzione",
      headlineStart: "Architettura ",
      headlineItalic: "Enterprise",
      headlineLine2: "& Sistemi AI.",
      lead: "Aiuto aziende e team tecnici a costruire gestionali affidabili, veloci e integrati con workflow AI in produzione.",
      subtitle:
        "Consulente freelance. Specializzato in piattaforme B2B complesse, data-intensive e automazione di processi.",
      cta: "Scrivimi",
      barLeft: "B2B · Gestionali · Pipeline AI",
      scroll: "Scorri",
    },
    ticker: [
      "Architettura Enterprise",
      "Gestionali B2B Data-Intensive",
      "Pipeline AI & RAG in produzione",
      "Performance & Osservabilità",
      "Zero Over-Engineering",
    ],
    servicesSection: {
      label: "Cosa faccio",
      note: "Tre aree verticali, zero dispersione.",
      items: [
        {
          index: "01",
          glyph: "grid",
          title: "Architettura Frontend & Gestionali B2B",
          description:
            "Progetto e metto in sicurezza applicazioni mission-critical, portando ordine in codebase complesse, performance reali e reti di test automatici.",
        },
        {
          index: "02",
          glyph: "orbit",
          title: "Sistemi AI & Automazione Processi",
          description:
            "Integro pipeline AI deterministiche in produzione (estrazione dati da documenti, RAG, flussi multi-agente) slegate dall'hype e pensate per risparmiare ore operative vere.",
        },
        {
          index: "03",
          glyph: "pulse",
          title: "Qualità, Performance & Delivery",
          description:
            "Riduco il debito tecnico, imposto osservabilità in produzione e velocizzo le pipeline di rilascio per sbloccare la produttività dei team.",
        },
      ],
    },
    impactSection: {
      label: "Impatto concreto",
      noteLine1: "Contesto → Risultato.",
      noteLine2: "Progetti B2B sotto NDA.",
      items: [
        {
          num: "01",
          context: "Eventi sportivi internazionali",
          tag: "Enterprise B2B",
          result:
            "Architettura frontend, librerie UI condivise e suite di test automatici per piattaforme gestionali ad alta criticità.",
        },
        {
          num: "02",
          context: "AI & Document Intelligence",
          tag: "AI in produzione",
          result:
            "Sviluppo di interfacce e flussi per piattaforme di trasformazione di documenti complessi in dati strutturati.",
        },
        {
          num: "03",
          context: "Oltre 40 gestionali ed ERP",
          tag: "6+ anni · Data-intensive",
          result:
            "Lavoro su sistemi aziendali complessi, dalla progettazione architetturale al rilascio in produzione.",
        },
      ],
    },
    stackSection: {
      label: "Stack & Approccio",
      coreLabel: "Core",
      approachLabel: "Approccio",
      approachStart: "Zero ",
      approachItalic: "over-engineering",
      approachBody:
        "Confini architetturali puliti, test reali e focus sul risultato di business. Niente sovrastrutture inutili.",
      coreStack: [
        "Angular",
        "TypeScript",
        "Node.js",
        "Python (FastAPI, pipeline AI/RAG)",
        "PostgreSQL",
        "Docker",
        "Playwright & CI/CD",
      ],
    },
    contactSection: {
      label: "Contatti",
      stamp: "CONSULENZA B2B · ENTERPRISE & AI · PANDOLFI.XYZ ·",
      headlineStart:
        "Hai un gestionale da mettere in sicurezza o un processo da ",
      headlineItalic: "automatizzare",
      headlineEnd: "?",
      subline: "Scrivimi direttamente, rispondo sempre.",
      copyLabel: "Copia email",
      copiedLabel: "Copiata ✓",
    },
    footerLegal: `${shared.name} — P.IVA ${shared.piva}`,
    serviceTypes: [
      "Architettura Frontend & Gestionali B2B",
      "Sistemi AI & Automazione Processi",
      "Qualità, Performance & Delivery",
    ],
    knowsAbout: [
      "Architettura Enterprise",
      "Gestionali B2B",
      "ERP",
      "Angular",
      "TypeScript",
      "Node.js",
      "Python",
      "FastAPI",
      "Sistemi AI",
      "RAG",
      "Document Intelligence",
      "Automazione Processi",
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
      "Francesco Pandolfi — Senior Software Engineer | Enterprise Architecture & AI Systems",
    description:
      "Freelance Senior Software Engineer. Enterprise architecture, data-intensive B2B platforms (Angular, TypeScript, Node.js), and production AI/RAG pipelines (Python, FastAPI).",
    ogAlt:
      "Francesco Pandolfi — Senior Software Engineer, Enterprise Architecture & AI Systems",
    nav: {
      ariaLabel: "Quick navigation",
      services: "What I do",
      impact: "Impact",
      stack: "Stack",
      contact: "Contact",
    },
    hero: {
      ariaLabel: "Introduction",
      headlineStart: "",
      headlineItalic: "Enterprise",
      headlineLine2: "Architecture & AI Systems.",
      lead: "I help companies and engineering teams build reliable, fast enterprise software integrated with production AI workflows.",
      subtitle:
        "Freelance consultant. Specialized in complex, data-intensive B2B platforms and process automation.",
      cta: "Email me",
      barLeft: "B2B · Enterprise Systems · AI Pipelines",
      scroll: "Scroll",
    },
    ticker: [
      "Enterprise Architecture",
      "Data-Intensive B2B Platforms",
      "Production AI & RAG Pipelines",
      "Performance & Observability",
      "Zero Over-Engineering",
    ],
    servicesSection: {
      label: "What I do",
      note: "Three vertical areas, zero noise.",
      items: [
        {
          index: "01",
          glyph: "grid",
          title: "Frontend Architecture & B2B Platforms",
          description:
            "I architect and harden mission-critical applications, bringing order to complex codebases, real performance, and automated test suites.",
        },
        {
          index: "02",
          glyph: "orbit",
          title: "AI Systems & Process Automation",
          description:
            "I integrate deterministic AI pipelines in production (document extraction, RAG, multi-agent workflows) built to save real operational hours — zero hype.",
        },
        {
          index: "03",
          glyph: "pulse",
          title: "Quality, Performance & Delivery",
          description:
            "I cut technical debt, establish production observability, and streamline release pipelines to unlock engineering team velocity.",
        },
      ],
    },
    impactSection: {
      label: "Concrete impact",
      noteLine1: "Context → Outcome.",
      noteLine2: "B2B projects under NDA.",
      items: [
        {
          num: "01",
          context: "International Sports Events",
          tag: "Enterprise B2B",
          result:
            "Frontend architecture, shared UI libraries, and automated test suites for high-criticality operations platforms.",
        },
        {
          num: "02",
          context: "AI & Document Intelligence",
          tag: "Production AI",
          result:
            "Interfaces and workflows for platforms turning complex documents into structured, actionable data.",
        },
        {
          num: "03",
          context: "40+ Enterprise Systems & ERPs",
          tag: "6+ years · Data-intensive",
          result:
            "End-to-end delivery on complex business systems, from architectural design to production rollout.",
        },
      ],
    },
    stackSection: {
      label: "Stack & Approach",
      coreLabel: "Core",
      approachLabel: "Approach",
      approachStart: "Zero ",
      approachItalic: "over-engineering",
      approachBody:
        "Clean architectural boundaries, real tests, and relentless focus on business outcomes. No unnecessary abstractions.",
      coreStack: [
        "Angular",
        "TypeScript",
        "Node.js",
        "Python (FastAPI, AI/RAG pipelines)",
        "PostgreSQL",
        "Docker",
        "Playwright & CI/CD",
      ],
    },
    contactSection: {
      label: "Contact",
      stamp: "B2B CONSULTING · ENTERPRISE & AI · PANDOLFI.XYZ ·",
      headlineStart:
        "Have an enterprise system to harden or a process to ",
      headlineItalic: "automate",
      headlineEnd: "?",
      subline: "Write to me directly — I always reply.",
      copyLabel: "Copy email",
      copiedLabel: "Copied ✓",
    },
    footerLegal: `${shared.name} — VAT IT${shared.piva}`,
    serviceTypes: [
      "Frontend Architecture & B2B Platforms",
      "AI Systems & Process Automation",
      "Quality, Performance & Delivery",
    ],
    knowsAbout: [
      "Enterprise Architecture",
      "B2B Platforms",
      "ERP Systems",
      "Angular",
      "TypeScript",
      "Node.js",
      "Python",
      "FastAPI",
      "AI Systems",
      "RAG",
      "Document Intelligence",
      "Process Automation",
      "PostgreSQL",
      "Docker",
      "Playwright",
      "CI/CD",
    ],
  },
};
