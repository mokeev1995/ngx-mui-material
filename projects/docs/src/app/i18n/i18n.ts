/**
 * The languages of the documentation (ADR 0008), the default one first. A new language is one more
 * entry here, its texts in `t()` calls, and its name in `tools/build-docs.mjs`.
 */
export const DOCS_LOCALES = [
  { code: 'en', label: 'English' },
  { code: 'ru', label: 'Русский' },
] as const;

/** A language of the documentation. */
export type DocsLocale = (typeof DOCS_LOCALES)[number]['code'];

/** The language served from the root of the site; the others are served from `<code>/`. */
export const DEFAULT_LOCALE: DocsLocale = DOCS_LOCALES[0].code;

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
 * The address of the same page in another language. A language other than the default is served
 * from `<code>/` inside the default one, so the switch changes that segment of the base.
 *
 * @param baseHref - the `<base href>` of this build, e.g. `/ngx-mui-material/ru/`.
 * @param url - the router URL of the page, e.g. `/components?q=1`.
 * @param to - the language to link to.
 * @param from - the language of this build.
 * @param origin - the server of the site when it is not this one (the dev server serves one language).
 */
export function localeHref(
  baseHref: string,
  url: string,
  to: DocsLocale,
  from: DocsLocale = DOCS_LOCALE,
  origin = '',
): string {
  const base = baseHref.endsWith('/') ? baseHref : `${baseHref}/`;
  const site = from === DEFAULT_LOCALE ? base : base.slice(0, -`${from}/`.length);
  const root = to === DEFAULT_LOCALE ? site : `${site}${to}/`;
  return `${origin}${root}${url.replace(/^\//, '')}`;
}
