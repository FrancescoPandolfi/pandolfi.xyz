export const hero = {
    headline: 'Angular Engineering. Accelerated.',
    subheadline:
        'Eliminate the hiring bottleneck. LAYER7 merges AI-velocity with Principal-level mastery to ship bulletproof Angular architectures. No management overhead. Zero technical debt. Pure output.',
    ctaPrimary: 'View Plans & pricing',
    ctaSecondary: 'Book a 15-min Intro',
    ctaMicro: 'No meetings required. Start in 24h.',
} as const;

export const edge = {
    headline: 'Principal Quality. Zero Overhead.',
    pillars: [
        {
            title: 'High-Velocity Output',
            body: 'We use AI to automate the boilerplate and our 7+ years of expertise to ship production-ready Angular at scale.',
        },
        {
            title: 'Human-Vetted Integrity',
            body: 'AI drafts, but we architect. Every PR is audited for performance, security, and long-term maintainability.',
        },
        {
            title: 'Asynchronous Focus',
            body: 'We prioritize your board over meetings. We only jump on a call to unblock outcomes, not to fill calendars.',
        },
    ],
} as const;

export const howItWorks = {
    headline: 'Queue. Build. Ship.',
    steps: [
        {
            title: 'Queue a Task',
            body: 'Add features, refactors, or architectural audits to your dedicated board (Linear, Jira, Trello).',
        },
        {
            title: 'The Protocol Executes',
            body: 'We engineer the solution using our AI-augmented workflow, adhering to strict enterprise standards.',
        },
        {
            title: 'Review & Deploy',
            body: 'Receive production-ready code in 48–72 hours. Review the PR, merge, and repeat.',
        },
    ],
} as const;

export const comparison = {
    headline: 'The New Engineering Standard.',
    headers: ['Efficiency', 'Full-time Hire', 'Traditional Agency', 'LAYER7'] as const,
    rows: [
        {
            feature: 'Monthly Investment',
            fullTime: '$18k–25k+ (fully loaded)',
            agency: '$15k–30k+',
            layer7: 'Fixed $7,495',
        },
        {
            feature: 'Onboarding Time',
            fullTime: '3–6 Months',
            agency: '4–6 Weeks',
            layer7: 'Under 24 Hours',
        },
        {
            feature: 'Commitment',
            fullTime: 'High (Equity/HR)',
            agency: '6–12 mo contracts',
            layer7: 'Month-to-month',
        },
        {
            feature: 'Administrative Noise',
            fullTime: 'Daily Stand-ups',
            agency: 'Account Management',
            layer7: 'Zero. Async first.',
        },
    ],
} as const;

export const pricingPlans = [
    {
        id: 'the-architect',
        name: 'The Architect',
        price: '$7,495',
        period: '/ mo',
        tagline: 'High-bandwidth Angular output. Zero meeting overhead.',
        features: [
            'One active task (Unlimited queue)',
            '48–72h delivery cadence',
            'Architecture & Performance audits',
            '24/7 Slack access (Asynchronous)',
            'Weekly 30-min strategic sync',
            'Pause or cancel anytime',
        ],
        cta: 'Book a 15-min Intro',
        mailSubject: 'LAYER7 — Architect Plan Inquiry',
        highlight: true,
    },
] as const;

export const faqs = [
    {
        q: "Why wouldn't I just hire a full-time Senior Developer?",
        a: "The 'fully loaded' cost of a Senior Angular Dev in the US (salary, benefits, 401k, equity, and payroll taxes) often exceeds $220k/year. Add to that the 3-month hiring cycle and the management overhead. With LAYER7, you get Principal-level execution instantly for a flat fee. You can scale up when you have a roadmap and pause when you don't. It’s engineering as a utility, not a liability.",
    },
    {
        q: "How does the 'AI-Augmented, Human-Vetted' process work?",
        a: "We don't 'prompt' your application into existence. We use proprietary AI workflows to automate boilerplate, migrations, and unit test scaffolding at 10x speed. However, every architectural decision and every line of logic is manually vetted, refactored, and validated by a Principal Engineer. You get the velocity of AI with the structural integrity of a decade of Enterprise experience.",
    },
    {
        q: "Is there a limit to the number of requests?",
        a: "No. Your backlog is unlimited. Once subscribed, you can add as many tasks, refactors, or feature requests as you need. We process them sequentially—one at a time for the Architect plan, or two in parallel for the Scale plan—ensuring each delivery meets our strict quality protocol.",
    },
    {
        q: "How fast is the turnaround?",
        a: "Most functional updates are delivered within 48 to 72 hours. For complex architectural shifts or large-scale migrations, we break the work into deployable 'atomic' chunks so you see constant momentum in your repo every few days.",
    },
    {
        q: "What if I'm not satisfied with the code?",
        a: "We operate on a 'Zero Technical Debt' policy. If the delivery doesn't meet your internal standards or our promised quality, we offer unlimited revisions. We will keep refining the architecture until it is 100% aligned with your requirements.",
    },
    {
        q: "How does the 'Pause' feature work?",
        a: "This is where LAYER7 beats traditional agencies. Billing cycles are grounded in a 31-day period. If you use the service for 10 days and then pause your project, the remaining 21 days stay banked in your account. You can resume and use them whenever your roadmap requires it, with no expiration.",
    },
    {
        q: "What is your core tech stack?",
        a: "We are specialists, not generalists. Our core focus is Enterprise Angular: RxJS, Signals, and NgRx. We also handle the surrounding ecosystem: Tailwind, PrimeNG/Material, and Firebase/Supabase integration. If it's part of a modern, scalable frontend, we dominate it.",
    },
    {
        q: "Do you work directly in our repository?",
        a: "Yes. We integrate with your existing Git workflow (GitHub, GitLab, Bitbucket). We submit Pull Requests that follow your linting rules, commit conventions, and CI/CD pipelines. We aim to be the most disciplined contributors in your codebase.",
    },
    {
        q: "Who owns the Intellectual Property?",
        a: "You do. 100%. All code, assets, and documentation delivered by LAYER7 are your exclusive property upon payment. We provide the expertise; you own the results.",
    },
    {
        q: "How do you handle security and NDAs?",
        a: "Security is baked into the LAYER7 protocol. We follow the principle of least privilege for repo access and are comfortable signing NDAs and completing standard security questionnaires. Your proprietary logic and data remain strictly confidential.",
    },
    {
        q: "Are there refunds?",
        a: "Due to the high-intensity nature of our engineering work and the immediate value delivered, we do not offer traditional refunds. However, we guarantee your satisfaction through unlimited revisions. We don't stop until the code is right.",
    },
    {
        q: "Can you collaborate with our internal team?",
        a: "Absolutely. We can act as a force multiplier for your existing devs, owning specific vertical slices or hardening the core architecture. We keep communication purely asynchronous through your task board to avoid adding meeting fatigue to your team.",
    },
] as const;

export const callToAction = {
    headline: 'See if we’re a fit.',
    subheadline: 'Currently booking for November 2026. Only 1 slot remaining.',

    primaryBtn: {
        text: 'Book a 15-min Intro',
        /** Opens Cal.com if the embed script did not load */
        link: 'https://cal.com/layer7/15min-intro',
        subtext: 'Average wait: 1 week',
        calLink: 'layer7/15min-intro',
        calNamespace: '15min-intro',
        /** Match `--color-accent` in global.css — Cal embed booker brand */
        calBrandColor: '#dfff00',
        /** Same shape as Cal.com “Copy code” inline embed (string flags for iframe query). */
        calConfig: { layout: 'month_view', useSlotsViewOnSmallScreen: 'true' },
    },

    secondaryBtn: {
        text: 'Email for the fast lane',
        /** Shown as plain text so users can copy if mailto does not open */
        emailDisplay: 'build@layer7.studio',
        link: `mailto:build@layer7.studio?subject=${encodeURIComponent('LAYER7 // Priority Access Inquiry: [Project Name]')}`,
        subtext: 'Response in < 4h',
    },
} as const;