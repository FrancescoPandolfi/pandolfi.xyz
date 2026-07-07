export const site = {
	brand: 'MicroCode Lab',
	tagline: 'AI-Powered. Human-Validated.',
	email: 'hello@microcode.io',
	portfolioUrl: '#',
} as const;

export function mailto(subject: string) {
	const q = new URLSearchParams({ subject });
	return `mailto:${site.email}?${q}`;
}
