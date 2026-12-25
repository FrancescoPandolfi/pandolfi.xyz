export type Lang = "it" | "en";

export const shared = {
  baseUrl: "https://www.pandolfi.xyz",
  name: "Francesco Pandolfi",
  role: "AI Engineer",
  email: "francesco.pan@gmail.com",
  emailLines: ["FRANCESCO.PAN", "@GMAIL.", "COM"],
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
    bioInlineNote: string;
  };
  triptych: {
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
    approachBody: string;
  };
  impactSection: {
    jpLabel: string;
    marqueeText: string;
    note: string;
    rows: {
      title: string;
      meta: string;
      detail: string;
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
      "Francesco Pandolfi — AI Engineer | Sistemi AI in Produzione & Integrazione Enterprise",
    description:
      "Consulente freelance AI Engineer. Sistemi LLM & RAG, Document Intelligence, output strutturati, interfacce Human-in-the-Loop e integrazione in gestionali ed ERP (Python, FastAPI, TypeScript, Angular). 6+ anni su software enterprise.",
    ogAlt:
      "Francesco Pandolfi — AI Engineer, Sistemi AI in Produzione & Integrazione Enterprise",
    nav: {
      ariaLabel: "Navigazione principale",
      menuOpenLabel: "Apri menu",
      menuCloseLabel: "Chiudi menu",
      home: "Home",
      capabilities: "AI Engineering",
      stack: "AI & Stack",
      impact: "Servizi & Impatto",
      contact: "Contatti",
      backToTop: "Torna su",
    },
    hero: {
      ariaLabel: "Presentazione",
      jpLabel: "AIエンジニアリング",
      microLabel: "FRANCESCO PANDOLFI — AI ENGINEER",
      subline:
        "SISTEMI LLM & RAG · DOCUMENT INTELLIGENCE · OUTPUT STRUTTURATI & INTEGRAZIONE ERP",
      line1: "AI SYSTEMS",
      line2: "IN PRODUZIONE",
      ctaLabel: "→ SCRIVIMI",
      scrollLabel: "SCORRI ↓",
      portraitAlt: "Ritratto di Francesco Pandolfi — AI Engineer",
    },
    manifesto: {
      lines: [
        "> AI ENGINEERING IN PRODUZIONE",
        "> OUTPUT STRUTTURATI & EVALS",
        "> ARCHITETTURA ENTERPRISE :›",
      ],
      lead: "Progetto sistemi AI per aziende B2B — Document Intelligence, RAG ed estrazione dati — integrati direttamente nei gestionali e nei processi operativi reali.",
      pillars: [
        {
          code: "01",
          label: "Base Enterprise",
          text: "6+ anni da Senior Software Engineer e oltre 40 gestionali ed ERP data-intensive portati in produzione.",
        },
        {
          code: "02",
          label: "End-to-End & HITL",
          text: "Dalle pipeline Python/FastAPI fino alle interfacce operative Human-in-the-Loop sui tuoi database.",
        },
        {
          code: "03",
          label: "Rigore in Produzione",
          text: "Schemi validati, eval automatici e osservabilità: AI dove crea valore, codice deterministico dove serve controllo.",
        },
      ],
      ctaInline: "→ PORTA L'AI IN PRODUZIONE →",
      bioInlineNote:
        "[ AI ENGINEERING B2B · DOCUMENT INTELLIGENCE · HUMAN-IN-THE-LOOP & INTEGRAZIONE ERP ]",
    },
    triptych: {
      captions: ["01 / INTEGRAZIONE ERP", "02 / RAG & DOC AI", "03 / EVALS & OPS"],
    },
    capabilitiesSection: {
      jpLabel: "アーキテクチャ",
      marqueeText: "AI & SYSTEMS STACK",
      areasLabel: "COSA PORTO IN PRODUZIONE:",
      areasList: [
        "Document Intelligence & Estrazione Strutturata",
        "Sistemi RAG Enterprise",
        "Interfacce Operative Human-in-the-Loop",
        "Workflow Multi-Agente & Guardrail",
        "Integrazione AI in ERP & Database",
        "Eval Suite & Regression Testing LLM",
        "Osservabilità, Latenza & Controllo Costi",
        "Architettura Frontend & Backend Enterprise",
        "Test Automatici & CI/CD",
      ],
      stackLabel: "CORE STACK AI & ENGINEERING:",
      stackList: [
        "Python",
        "FastAPI",
        "LLM / RAG Pipelines",
        "Structured Outputs & Evals",
        "TypeScript",
        "Angular",
        "Node.js",
        "PostgreSQL",
        "Docker",
        "Playwright & CI/CD",
      ],
      approachLabel: "APPROCCIO INGEGNERISTICO:",
      approachHeadline:
        "Modelli probabilistici incapsulati in architetture deterministiche: schemi validati, eval continui e software che regge in produzione.",
      approachBody:
        "UNISCO AI ENGINEERING A SOLIDITÀ DA SENIOR SOFTWARE ENGINEER ENTERPRISE: INTERFACCE USABILI PER I TEAM OPERATIVI, LATENZA E COSTI SOTTO CONTROLLO, CONFINI PULITI E ZERO DEBITO TECNICO.",
    },
    impactSection: {
      jpLabel: "実績",
      marqueeText: "SERVIZI & IMPATTO",
      note: "AI ENGINEERING IN PRODUZIONE & TRACK RECORD B2B (NDA) · CLICCA PER ESPANDERE",
      rows: [
        {
          title: "Document Intelligence & Estrazione Strutturata",
          meta: "AI · Servizio 01",
          detail:
            "Pipeline di estrazione con validazione schemi, retry e controllo qualità che trasformano PDF, contratti e ordini complessi in dati strutturati pronti per il tuo ERP o database.",
        },
        {
          title: "Sistemi RAG, Agenti & Eval Suite",
          meta: "AI · Servizio 02",
          detail:
            "Architetture RAG su basi documentali interne e workflow multi-agente protetti da guardrail, citazioni, test di regressione (evals) e osservabilità su latenza e costi.",
        },
        {
          title: "Human-in-the-Loop & Integrazione in Gestionali",
          meta: "Enterprise · Servizio 03",
          detail:
            "Integro l'AI direttamente nei gestionali B2B esistenti costruendo interfacce operative veloci per verifica e approvazione umana, insieme a consolidamento architetturale e test E2E.",
        },
        {
          title: "AI & Document Intelligence",
          meta: "Impatto · Produzione",
          detail:
            "Progettazione di pipeline di estrazione strutturata e interfacce operative Human-in-the-Loop per trasformare documenti aziendali complessi in dati validati e pronti per i sistemi interni.",
        },
        {
          title: "Oltre 40 gestionali ed ERP",
          meta: "Impatto · 6+ anni",
          detail:
            "6+ anni di sviluppo end-to-end su sistemi B2B data-intensive: la solidità architetturale per integrare oggi l'AI dentro software aziendali reali senza introdurre debito tecnico.",
        },
        {
          title: "Eventi sportivi internazionali",
          meta: "Impatto · Alta criticità",
          detail:
            "Architettura frontend, librerie UI condivise e suite di test automatici per piattaforme gestionali ad alta criticità dove affidabilità e performance non sono negoziabili.",
        },
      ],
    },
    contactSection: {
      marqueeText: "CONTATTI",
      kicker: "CONSULENZA AI ENGINEERING · B2B & ENTERPRISE ☟",
      subline:
        "VUOI PORTARE UN SISTEMA AI IN PRODUZIONE O INTEGRARE AUTOMAZIONE INTELLIGENTE NEL TUO GESTIONALE? SCRIVIMI DIRETTAMENTE, RISPONDO SEMPRE.",
      copyLabel: "[ COPIA EMAIL ]",
      copiedLabel: "[ COPIATA ✓ ]",
      colophon: `${shared.name.toUpperCase()} — P.IVA ${shared.piva} — PANDOLFI.XYZ`,
    },
    serviceTypes: [
      "Document Intelligence & Estrazione Strutturata",
      "Sistemi RAG, Agenti & Eval Suite",
      "Human-in-the-Loop & Integrazione AI in Gestionali Enterprise",
    ],
    knowsAbout: [
      "AI Engineering",
      "Production AI Systems",
      "RAG",
      "Document Intelligence",
      "Structured Outputs",
      "LLM Evals",
      "Human-in-the-Loop UI",
      "Multi-Agent Workflows",
      "Python",
      "FastAPI",
      "Enterprise Architecture",
      "B2B Platforms",
      "ERP",
      "Angular",
      "TypeScript",
      "Node.js",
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
      "Francesco Pandolfi — AI Engineer | Production AI & Enterprise Integration",
    description:
      "Freelance AI Engineer. Production LLM & RAG systems, Document Intelligence, structured outputs, Human-in-the-Loop operator UIs, and deep ERP/B2B integration (Python, FastAPI, TypeScript, Angular). 6+ years in enterprise software.",
    ogAlt:
      "Francesco Pandolfi — AI Engineer, Production AI & Enterprise Integration",
    nav: {
      ariaLabel: "Primary navigation",
      menuOpenLabel: "Open menu",
      menuCloseLabel: "Close menu",
      home: "Home",
      capabilities: "AI Engineering",
      stack: "AI & Stack",
      impact: "Services & Impact",
      contact: "Contact",
      backToTop: "Back to top",
    },
    hero: {
      ariaLabel: "Introduction",
      jpLabel: "AIエンジニアリング",
      microLabel: "FRANCESCO PANDOLFI — AI ENGINEER",
      subline:
        "LLM & RAG SYSTEMS · DOCUMENT INTELLIGENCE · STRUCTURED OUTPUTS & ERP INTEGRATION",
      line1: "AI SYSTEMS",
      line2: "IN PRODUCTION",
      ctaLabel: "→ EMAIL ME",
      scrollLabel: "SCROLL ↓",
      portraitAlt: "Portrait of Francesco Pandolfi — AI Engineer",
    },
    manifesto: {
      lines: [
        "> PRODUCTION AI ENGINEERING",
        "> STRUCTURED OUTPUTS & EVALS",
        "> ENTERPRISE ARCHITECTURE :›",
      ],
      lead: "I architect production AI systems for B2B companies — Document Intelligence, RAG, and structured extraction — embedded directly into real business software.",
      pillars: [
        {
          code: "01",
          label: "Enterprise Roots",
          text: "6+ years as a Senior Software Engineer and 40+ data-intensive ERPs and B2B platforms shipped to production.",
        },
        {
          code: "02",
          label: "End-to-End & HITL",
          text: "From Python/FastAPI pipelines to fast Human-in-the-Loop operator UIs integrated into your databases.",
        },
        {
          code: "03",
          label: "Production Rigor",
          text: "Validated schemas, automated evals, and cost control — AI for leverage, deterministic code for reliability.",
        },
      ],
      ctaInline: "→ SHIP AI TO PRODUCTION →",
      bioInlineNote:
        "[ B2B AI ENGINEERING · DOCUMENT INTELLIGENCE · HUMAN-IN-THE-LOOP & ERP INTEGRATION ]",
    },
    triptych: {
      captions: ["01 / ERP INTEGRATION", "02 / RAG & DOC AI", "03 / EVALS & OPS"],
    },
    capabilitiesSection: {
      jpLabel: "アーキテクチャ",
      marqueeText: "AI & SYSTEMS STACK",
      areasLabel: "WHAT I SHIP TO PRODUCTION:",
      areasList: [
        "Document Intelligence & Structured Extraction",
        "Enterprise RAG Systems",
        "Human-in-the-Loop Operator UIs",
        "Multi-Agent Workflows & Guardrails",
        "ERP & Database AI Integration",
        "LLM Eval Suites & Regression Testing",
        "Observability, Latency & Cost Control",
        "Enterprise Frontend & Backend Architecture",
        "Automated Testing & CI/CD",
      ],
      stackLabel: "CORE AI & ENGINEERING STACK:",
      stackList: [
        "Python",
        "FastAPI",
        "LLM / RAG Pipelines",
        "Structured Outputs & Evals",
        "TypeScript",
        "Angular",
        "Node.js",
        "PostgreSQL",
        "Docker",
        "Playwright & CI/CD",
      ],
      approachLabel: "ENGINEERING APPROACH:",
      approachHeadline:
        "Probabilistic models wrapped in deterministic architectures: validated schemas, continuous evals, and software built for daily production load.",
      approachBody:
        "I PAIR AI ENGINEERING WITH SENIOR ENTERPRISE SOFTWARE DISCIPLINE: FAST OPERATOR INTERFACES, CONTROLLED LATENCY AND TOKEN COSTS, CLEAN BOUNDARIES, AND ZERO TECHNICAL DEBT.",
    },
    impactSection: {
      jpLabel: "実績",
      marqueeText: "SERVICES & IMPACT",
      note: "PRODUCTION AI ENGINEERING & B2B TRACK RECORD (NDA) · CLICK TO EXPAND",
      rows: [
        {
          title: "Document Intelligence & Structured Extraction",
          meta: "AI · Service 01",
          detail:
            "Extraction pipelines with schema validation, retries, and quality gates turning complex PDFs, contracts, and orders into structured data ready for your ERP or database.",
        },
        {
          title: "RAG Systems, Agents & Eval Suites",
          meta: "AI · Service 02",
          detail:
            "Enterprise RAG over internal knowledge bases and multi-agent workflows hardened with guardrails, source citations, automated regression evals, and latency/cost observability.",
        },
        {
          title: "Human-in-the-Loop & ERP Integration",
          meta: "Enterprise · Service 03",
          detail:
            "Deep integration of AI into existing B2B platforms — building fast operator interfaces for human review and approval alongside architectural consolidation and E2E testing.",
        },
        {
          title: "AI & Document Intelligence",
          meta: "Impact · Production",
          detail:
            "Structured extraction pipelines and Human-in-the-Loop operator interfaces for platforms turning complex business documents into validated, downstream-ready data.",
        },
        {
          title: "40+ Enterprise Systems & ERPs",
          meta: "Impact · 6+ yrs",
          detail:
            "6+ years of end-to-end delivery on complex, data-intensive B2B software — the architectural foundation to embed AI cleanly into real enterprise stacks without technical debt.",
        },
        {
          title: "International Sports Events",
          meta: "Impact · Mission-critical",
          detail:
            "Frontend architecture, shared UI libraries, and automated test suites for high-criticality operations platforms where reliability and performance are non-negotiable.",
        },
      ],
    },
    contactSection: {
      marqueeText: "CONTACT",
      kicker: "AI ENGINEERING CONSULTING · B2B & ENTERPRISE ☟",
      subline:
        "WANT TO SHIP AN AI SYSTEM TO PRODUCTION OR EMBED INTELLIGENT AUTOMATION INTO YOUR ERP? WRITE DIRECTLY — I ALWAYS REPLY.",
      copyLabel: "[ COPY EMAIL ]",
      copiedLabel: "[ COPIED ✓ ]",
      colophon: `${shared.name.toUpperCase()} — VAT IT${shared.piva} — PANDOLFI.XYZ`,
    },
    serviceTypes: [
      "Document Intelligence & Structured Extraction",
      "RAG Systems, Agents & Eval Suites",
      "Human-in-the-Loop & Enterprise ERP AI Integration",
    ],
    knowsAbout: [
      "AI Engineering",
      "Production AI Systems",
      "RAG",
      "Document Intelligence",
      "Structured Outputs",
      "LLM Evals",
      "Human-in-the-Loop UI",
      "Multi-Agent Workflows",
      "Python",
      "FastAPI",
      "Enterprise Architecture",
      "B2B Platforms",
      "ERP",
      "Angular",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Docker",
      "Playwright",
      "CI/CD",
    ],
  },
};
