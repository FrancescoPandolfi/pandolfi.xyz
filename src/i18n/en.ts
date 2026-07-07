import type { Translations } from './types';

export const en: Translations = {
	meta: {
		title: 'MicroCode Lab — AI-Powered. Human-Validated.',
		description:
			'Enterprise Angular on subscription. AI-accelerated builds, Principal-level review. Pause or cancel anytime.',
		ogLocale: 'en_US',
		serviceType: 'Enterprise Angular engineering',
		ogImageAlt: 'MicroCode Lab — social preview',
	},
	ui: {
		navAvailability: 'Check availability',
		openMenu: 'Open menu',
		homeAria: 'MicroCode Lab home',
		scroll: 'Scroll',
		pricingEyebrow: 'PRICING',
		pricingHeadline: 'One subscription. Pause anytime.',
		faqHeadline: 'Common questions',
		or: 'Or',
		noMailApp: 'No mail app?',
		rightsReserved: 'All rights reserved.',
		terms: 'Terms',
		privacy: 'Privacy',
		closeDialog: 'Close',
		calFallback: 'The calendar did not load.',
		calFallbackLink: 'Open Cal.com in a new tab',
		switchLanguage: 'Switch language',
	},
	hero: {
		headline: 'Angular Engineering. Accelerated.',
		subheadline:
			'Eliminate the hiring bottleneck. MicroCode Lab merges AI-velocity with Principal-level mastery to ship bulletproof Angular architectures. No management overhead. Zero technical debt. Pure output.',
		ctaPrimary: 'View Plans & pricing',
		ctaSecondary: 'Book a 15-min Intro',
		ctaMicro: 'No meetings required. Start in 24h.',
	},
	edge: {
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
	},
	howItWorks: {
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
	},
	comparison: {
		headline: 'The New Engineering Standard.',
		headers: ['Efficiency', 'Full-time Hire', 'Traditional Agency', 'MicroCode Lab'],
		rows: [
			{
				feature: 'Monthly Investment',
				fullTime: '$18k–25k+ (fully loaded)',
				agency: '$15k–30k+',
				brand: 'Fixed $7,495',
			},
			{
				feature: 'Onboarding Time',
				fullTime: '3–6 Months',
				agency: '4–6 Weeks',
				brand: 'Under 24 Hours',
			},
			{
				feature: 'Commitment',
				fullTime: 'High (Equity/HR)',
				agency: '6–12 mo contracts',
				brand: 'Month-to-month',
			},
			{
				feature: 'Administrative Noise',
				fullTime: 'Daily Stand-ups',
				agency: 'Account Management',
				brand: 'Zero. Async first.',
			},
		],
	},
	pricingPlans: [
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
			mailSubject: 'MicroCode Lab — Architect Plan Inquiry',
			highlight: true,
		},
	],
	faqs: [
		{
			q: "Why wouldn't I just hire a full-time Senior Developer?",
			a: "The 'fully loaded' cost of a Senior Angular Dev in the US (salary, benefits, 401k, equity, and payroll taxes) often exceeds $220k/year. Add to that the 3-month hiring cycle and the management overhead. With MicroCode Lab, you get Principal-level execution instantly for a flat fee. You can scale up when you have a roadmap and pause when you don't. It's engineering as a utility, not a liability.",
		},
		{
			q: "How does the 'AI-Augmented, Human-Vetted' process work?",
			a: "We don't 'prompt' your application into existence. We use proprietary AI workflows to automate boilerplate, migrations, and unit test scaffolding at 10x speed. However, every architectural decision and every line of logic is manually vetted, refactored, and validated by a Principal Engineer. You get the velocity of AI with the structural integrity of a decade of Enterprise experience.",
		},
		{
			q: 'Is there a limit to the number of requests?',
			a: 'No. Your backlog is unlimited. Once subscribed, you can add as many tasks, refactors, or feature requests as you need. We process them sequentially—one at a time for the Architect plan, or two in parallel for the Scale plan—ensuring each delivery meets our strict quality protocol.',
		},
		{
			q: 'How fast is the turnaround?',
			a: "Most functional updates are delivered within 48 to 72 hours. For complex architectural shifts or large-scale migrations, we break the work into deployable 'atomic' chunks so you see constant momentum in your repo every few days.",
		},
		{
			q: "What if I'm not satisfied with the code?",
			a: "We operate on a 'Zero Technical Debt' policy. If the delivery doesn't meet your internal standards or our promised quality, we offer unlimited revisions. We will keep refining the architecture until it is 100% aligned with your requirements.",
		},
		{
			q: "How does the 'Pause' feature work?",
			a: 'This is where MicroCode Lab beats traditional agencies. Billing cycles are grounded in a 31-day period. If you use the service for 10 days and then pause your project, the remaining 21 days stay banked in your account. You can resume and use them whenever your roadmap requires it, with no expiration.',
		},
		{
			q: 'What is your core tech stack?',
			a: "We are specialists, not generalists. Our core focus is Enterprise Angular: RxJS, Signals, and NgRx. We also handle the surrounding ecosystem: Tailwind, PrimeNG/Material, and Firebase/Supabase integration. If it's part of a modern, scalable frontend, we dominate it.",
		},
		{
			q: 'Do you work directly in our repository?',
			a: 'Yes. We integrate with your existing Git workflow (GitHub, GitLab, Bitbucket). We submit Pull Requests that follow your linting rules, commit conventions, and CI/CD pipelines. We aim to be the most disciplined contributors in your codebase.',
		},
		{
			q: 'Who owns the Intellectual Property?',
			a: 'You do. 100%. All code, assets, and documentation delivered by MicroCode Lab are your exclusive property upon payment. We provide the expertise; you own the results.',
		},
		{
			q: 'How do you handle security and NDAs?',
			a: 'Security is baked into the MicroCode Lab protocol. We follow the principle of least privilege for repo access and are comfortable signing NDAs and completing standard security questionnaires. Your proprietary logic and data remain strictly confidential.',
		},
		{
			q: 'Are there refunds?',
			a: "Due to the high-intensity nature of our engineering work and the immediate value delivered, we do not offer traditional refunds. However, we guarantee your satisfaction through unlimited revisions. We don't stop until the code is right.",
		},
		{
			q: 'Can you collaborate with our internal team?',
			a: 'Absolutely. We can act as a force multiplier for your existing devs, owning specific vertical slices or hardening the core architecture. We keep communication purely asynchronous through your task board to avoid adding meeting fatigue to your team.',
		},
	],
	callToAction: {
		headline: 'See if we’re a fit.',
		subheadline: 'Currently booking for November 2026. Only 1 slot remaining.',
		primaryBtn: {
			text: 'Book a 15-min Intro',
			link: 'https://cal.com/microcode/15min-intro',
			subtext: 'Average wait: 1 week',
			calLink: 'microcode/15min-intro',
			calNamespace: '15min-intro',
			calBrandColor: '#dfff00',
			calConfig: { layout: 'month_view', useSlotsViewOnSmallScreen: 'true' },
		},
		secondaryBtn: {
			text: 'Email for the fast lane',
			emailDisplay: 'hello@microcode.io',
			link: `mailto:hello@microcode.io?subject=${encodeURIComponent('MicroCode Lab // Priority Access Inquiry: [Project Name]')}`,
			subtext: 'Response in < 4h',
		},
	},
	legal: {
		privacy: {
			title: 'Privacy Policy — MicroCode Lab',
			description:
				'Privacy Policy for MicroCode Lab subscription-based Angular engineering and how we handle your data.',
			eyebrow: 'Legal',
			heading: 'MicroCode Lab // Privacy Policy',
			lastUpdated: 'Last updated: April 2026',
			intro:
				'At MicroCode Lab, we respect your privacy and your intellectual property. This policy outlines how we handle data for our architectural subscription services.',
			sections: [
				{
					title: '1. Data We Collect',
					paragraphs: [
						'We only collect the minimum information necessary to provide our services:',
						'<strong>Contact Information:</strong> Name and email address when you book a call or subscribe.',
						'<strong>Payment Data:</strong> Handled securely via Stripe. We never store or see your full credit card details.',
						'<strong>Project Metadata:</strong> Any technical documentation, repository access, or architectural context you provide via Slack or shared boards.',
					],
				},
				{
					title: '2. How We Use Your Data',
					paragraphs: [
						'Your data is used exclusively to:',
						'We do not sell, rent, or trade your data to third parties. Ever.',
					],
					list: [
						'Deliver high-velocity Angular engineering and architectural audits.',
						'Manage your subscription, billing, and strategic syncs.',
						'Communicate project updates and delivery milestones.',
					],
				},
				{
					title: '3. Third-Party Processors',
					paragraphs: [
						'To maintain a "Principal-level" workflow, we use industry-standard tools that comply with high security and privacy standards:',
					],
					list: [
						'<strong>Stripe:</strong> For secure payment processing.',
						'<strong>Cal.com / Calendly:</strong> For scheduling strategic syncs.',
						'<strong>Slack:</strong> For daily asynchronous communication.',
						'<strong>GitHub / GitLab:</strong> For code delivery and architectural reviews (as granted by you).',
					],
				},
				{
					title: '4. Intellectual Property & Confidentiality',
					paragraphs: [
						'All proprietary information, business logic, and codebases shared with MicroCode Lab are treated as strictly confidential. We do not showcase your proprietary work in our portfolio without your explicit written consent.',
					],
				},
				{
					title: '5. Data Retention',
					paragraphs: [
						'We retain your project data only as long as your subscription is active. Upon cancellation, you may request the permanent deletion of any project-specific data stored in our communication channels.',
					],
				},
				{
					title: '6. Your Rights (GDPR & CCPA)',
					paragraphs: ['Whether you are based in the EU or the US, you have the right to:'],
					list: [
						'Access the personal data we hold about you.',
						'Request corrections or deletion of your data.',
						'Withdraw consent for communication at any time.',
					],
				},
				{
					title: '7. Contact',
					paragraphs: [
						'For any privacy-related inquiries, please contact us directly via the email provided in your welcome dashboard.',
					],
				},
			],
		},
		terms: {
			title: 'Terms of Service — MicroCode Lab',
			description:
				'Terms of Service for MicroCode Lab subscription-based Angular engineering and architectural consulting.',
			eyebrow: 'Legal',
			heading: 'MicroCode Lab // Terms of Service',
			lastUpdated: 'Last updated: April 2026',
			intro:
				'Welcome to MicroCode Lab. By subscribing to our architectural services, you agree to the following terms. We’ve kept this simple and transparent—the same way we write code.',
			sections: [
				{
					title: '1. The Service Protocol',
					paragraphs: [
						'MicroCode Lab provides high-velocity Angular engineering and architectural consulting.',
						'<strong>The "One Track" Rule:</strong> Your subscription covers one active development task at a time. You may have an unlimited queue of tasks, but we focus on executing them sequentially to ensure Principal-level quality.',
						'<strong>Delivery Cadence:</strong> We aim for a 48–72h turnaround on most tasks. Complex architectural shifts may require more time, which will be communicated via Slack/Loom.',
					],
				},
				{
					title: '2. Subscription & Payments',
					paragraphs: [
						'<strong>Pre-paid Model:</strong> Services are billed monthly in advance.',
						'<strong>Pause or Cancel:</strong> You can pause or cancel your subscription at any time through your billing portal. If you pause, the remaining days in your billing cycle will be preserved for future use.',
						'<strong>No Refunds:</strong> Due to the high-intensity nature of architectural work and the immediate allocation of resources, MicroCode Lab does not offer refunds once a billing cycle has started.',
					],
				},
				{
					title: '3. Intellectual Property (IP)',
					paragraphs: [
						'<strong>Client Ownership:</strong> Once payment is cleared, you own 100% of the work product. This includes all code, documentation, and architectural designs created specifically for your project during the subscription period.',
						'<strong>Our Tools:</strong> We reserve the right to reuse generic architectural patterns, open-source contributions, or internal boilerplate libraries that were not created specifically for your proprietary logic.',
					],
				},
				{
					title: '4. Communication Workflow',
					paragraphs: [
						'<strong>Asynchronous First:</strong> To maintain "Deep Work" efficiency, MicroCode Lab operates on an asynchronous-first basis via Slack.',
						'<strong>Strategic Syncs:</strong> One 30-minute strategic video call is included per week to align on roadmap and high-level decisions.',
					],
				},
				{
					title: '5. Liability & Warranty',
					paragraphs: [
						'<strong>"As-Is" Delivery:</strong> While we provide elite-grade code, MicroCode Lab services are provided "as-is." We are not liable for any damages, loss of data, or business interruptions resulting from the implementation of our architectural recommendations.',
						'<strong>Third-Party Dependencies:</strong> We are not responsible for issues arising from third-party APIs, libraries (including Angular core updates), or hosting providers.',
					],
				},
				{
					title: '6. Termination',
					paragraphs: ['We reserve the right to terminate service for any reason, including but not limited to:'],
					list: [
						'Abusive communication.',
						'Requests that fall outside the scope of Angular architecture/engineering.',
						'Failure to provide necessary context for task execution.',
					],
				},
			],
		},
	},
};
