/** A language of the documentation (ADR 0008). */
export type DocsLocale = 'en' | 'ru';

/** The language of this build: `DOCS_LOCALE` at build time (a Vite `define` in the browser). */
export const DOCS_LOCALE: DocsLocale = process.env['DOCS_LOCALE'] === 'ru' ? 'ru' : 'en';

/**
 * Picks the text of the current language.
 *
 * @example
 * ```ts
 * readonly title = t({ en: 'Components', ru: 'Компоненты' });
 * ```
 */
export function t<T>(texts: Readonly<Record<DocsLocale, T>>, locale: DocsLocale = DOCS_LOCALE): T {
  return texts[locale];
}

/**
 * The address of the same page in the other language. The Russian site is served from `ru/` inside
 * the English one, so the switch adds or removes that segment of the base.
 *
 * @param baseHref - the `<base href>` of this build, e.g. `/ngx-mui-material/ru/`.
 * @param url - the router URL of the page, e.g. `/components?q=1`.
 * @param from - the language of this build.
 */
export function otherLocaleHref(
  baseHref: string,
  url: string,
  from: DocsLocale = DOCS_LOCALE,
): string {
  const base = baseHref.endsWith('/') ? baseHref : `${baseHref}/`;
  const path = url.replace(/^\//, '');
  return from === 'ru' ? `${base.replace(/ru\/$/, '')}${path}` : `${base}ru/${path}`;
}
