import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
	const lines = ['User-agent: *', 'Allow: /', ''];

	if (site) {
		lines.push(`Sitemap: ${new URL('sitemap-index.xml', site).href}`);
	} else {
		lines.push('# Aggiungi `site` in astro.config.mjs per esporre il Sitemap.');
	}

	return new Response(lines.join('\n') + '\n', {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};
