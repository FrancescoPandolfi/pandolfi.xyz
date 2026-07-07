import { getRelativeLocaleUrl } from 'astro:i18n';

import { defaultLocale, locales, type Locale } from './config';
import { en } from './en';
import { it } from './it';
import type { Translations } from './types';

const translations: Record<Locale, Translations> = { en, it };

export function isLocale(value: string): value is Locale {
	return (locales as readonly string[]).includes(value);
}

export function getTranslations(locale: string | undefined): Translations {
	const resolved = locale && isLocale(locale) ? locale : defaultLocale;
	return translations[resolved];
}

/** Strip locale prefix from pathname and return the path segment for i18n helpers. */
function pathWithoutLocale(pathname: string): string | undefined {
	const normalized = pathname.replace(/\/$/, '') || '/';
	if (normalized === '/it') return undefined;
	if (normalized.startsWith('/it/')) {
		const rest = normalized.slice(3);
		return rest.length > 1 ? rest.slice(1) : undefined;
	}
	if (normalized === '/') return undefined;
	return normalized.slice(1);
}

export function getLocaleSwitchUrl(
	currentLocale: Locale,
	pathname: string,
	targetLocale: Locale,
): string {
	const path = pathWithoutLocale(pathname);
	return getRelativeLocaleUrl(targetLocale, path);
}

export { defaultLocale, locales, type Locale };
