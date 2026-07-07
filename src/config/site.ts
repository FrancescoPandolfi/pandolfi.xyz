export const site = {
	brand: 'LAYER7',
	tagline: 'AI-Powered. Human-Validated.',
	email: 'hello@layer7.io',
	portfolioUrl: '#',
} as const;

export function mailto(subject: string) {
	const q = new URLSearchParams({ subject });
	return `mailto:${site.email}?${q}`;
}
