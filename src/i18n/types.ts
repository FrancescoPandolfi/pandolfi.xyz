export interface LegalSection {
	title: string;
	paragraphs: string[];
	list?: string[];
}

export interface LegalPage {
	title: string;
	description: string;
	eyebrow: string;
	heading: string;
	lastUpdated: string;
	intro: string;
	sections: LegalSection[];
}

export interface Translations {
	meta: {
		title: string;
		description: string;
		ogLocale: string;
		serviceType: string;
		ogImageAlt: string;
	};
	ui: {
		navAvailability: string;
		openMenu: string;
		homeAria: string;
		scroll: string;
		pricingEyebrow: string;
		pricingHeadline: string;
		faqHeadline: string;
		or: string;
		noMailApp: string;
		rightsReserved: string;
		terms: string;
		privacy: string;
		closeDialog: string;
		calFallback: string;
		calFallbackLink: string;
		switchLanguage: string;
	};
	hero: {
		headline: string;
		subheadline: string;
		ctaPrimary: string;
		ctaSecondary: string;
		ctaMicro: string;
	};
	edge: {
		headline: string;
		pillars: { title: string; body: string }[];
	};
	howItWorks: {
		headline: string;
		steps: { title: string; body: string }[];
	};
	comparison: {
		headline: string;
		headers: [string, string, string, string];
		rows: {
			feature: string;
			fullTime: string;
			agency: string;
			layer7: string;
		}[];
	};
	pricingPlans: {
		id: string;
		name: string;
		price: string;
		period: string;
		tagline: string;
		features: string[];
		cta: string;
		mailSubject: string;
		highlight: boolean;
	}[];
	faqs: { q: string; a: string }[];
	callToAction: {
		headline: string;
		subheadline: string;
		primaryBtn: {
			text: string;
			link: string;
			subtext: string;
			calLink: string;
			calNamespace: string;
			calBrandColor: string;
			calConfig: { layout: string; useSlotsViewOnSmallScreen: string };
		};
		secondaryBtn: {
			text: string;
			emailDisplay: string;
			link: string;
			subtext: string;
		};
	};
	legal: {
		privacy: LegalPage;
		terms: LegalPage;
	};
}
