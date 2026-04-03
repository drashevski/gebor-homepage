import { routes, type Locale, type PageId } from '../i18n/routes';
import bgStrings from '../i18n/bg.json';
import deStrings from '../i18n/de.json';
import enStrings from '../i18n/en.json';

const translations: Record<Locale, Record<string, any>> = {
  bg: bgStrings,
  de: deStrings,
  en: enStrings,
};

/** Extract locale from a URL pathname */
export function getLocaleFromUrl(url: URL): Locale {
  const [, locale] = url.pathname.split('/');
  if (locale === 'bg' || locale === 'de' || locale === 'en') return locale;
  return 'bg';
}

/** Get a translated UI string by dot-notation key, e.g. "nav.home" */
export function t(locale: Locale, key: string): string {
  const keys = key.split('.');
  let value: any = translations[locale];
  for (const k of keys) {
    value = value?.[k];
  }
  return typeof value === 'string' ? value : key;
}

/** Build a localized URL path for a given page */
export function getLocalizedUrl(locale: Locale, pageId: PageId): string {
  const slug = routes[pageId][locale];
  return slug ? `/${locale}/${slug}/` : `/${locale}/`;
}

/** Get alternate URLs for all locales (for hreflang tags) */
export function getAlternateUrls(pageId: PageId): { locale: Locale; url: string }[] {
  return (['bg', 'de', 'en'] as Locale[]).map((locale) => ({
    locale,
    url: getLocalizedUrl(locale, pageId),
  }));
}

/** Reverse lookup: find pageId from a URL pathname */
export function getPageIdFromUrl(url: URL): PageId {
  const locale = getLocaleFromUrl(url);
  const parts = url.pathname.split('/').filter(Boolean);
  const slug = parts.length > 1 ? parts.slice(1).join('/') : '';

  for (const [pageId, locales] of Object.entries(routes)) {
    if (locales[locale] === slug) {
      return pageId as PageId;
    }
  }
  return 'home';
}
