import { DEFAULT_LOCALE, DOCS_LOCALES, localeHref, type DocsLocale } from './i18n';

/** The `localStorage` key of the language the reader chose. */
const LOCALE_STORAGE_KEY = 'docs-locale';

const isLocale = (value: string | null | undefined): value is DocsLocale =>
  DOCS_LOCALES.some(({ code }) => code === value);

/**
 * The language to show: the one the reader chose and saved, else the first language of the browser
 * (`navigator.languages`) that the documentation has, else the default one.
 */
export function preferredLocale(
  storage: Pick<Storage, 'getItem'> | undefined,
  languages: readonly string[],
): DocsLocale {
  let saved: string | null = null;
  try {
    saved = storage?.getItem(LOCALE_STORAGE_KEY) ?? null;
  } catch {
    // Storage may be blocked: the browser language decides.
  }
  if (isLocale(saved)) return saved;
  for (const language of languages) {
    const code = language.toLowerCase().split('-')[0];
    if (isLocale(code)) return code;
  }
  return DEFAULT_LOCALE;
}

/** Saves the language the reader chose. */
export function rememberLocale(storage: Pick<Storage, 'setItem'> | undefined, code: DocsLocale) {
  try {
    storage?.setItem(LOCALE_STORAGE_KEY, code);
  } catch {
    // Storage may be blocked: the choice lasts for this page only.
  }
}

/** The parts of `window` that {@link redirectToPreferredLocale} reads. */
export interface LocaleWindow {
  readonly location: Pick<Location, 'pathname' | 'search' | 'hash' | 'replace'>;
  readonly document: Pick<Document, 'baseURI'>;
  readonly localStorage?: Pick<Storage, 'getItem'>;
  readonly navigator: Pick<Navigator, 'languages'>;
}

/**
 * Sends a visitor of the default-language site to the same page in their preferred language. Only
 * the default site redirects: a link to another language is respected. Returns whether it did.
 */
export function redirectToPreferredLocale(win: LocaleWindow, current: DocsLocale): boolean {
  if (current !== DEFAULT_LOCALE) return false;
  const target = preferredLocale(win.localStorage, win.navigator.languages);
  if (target === current) return false;
  const base = new URL(win.document.baseURI).pathname;
  const { pathname, search, hash } = win.location;
  const page = pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  win.location.replace(localeHref(base, `${page}${search}${hash}`, target, current));
  return true;
}
