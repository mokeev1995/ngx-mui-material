import { DOCUMENT, LocationStrategy } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  signal,
} from '@angular/core';
import { DOCS_LOCALE, DOCS_LOCALES, localeHref, t, type DocsLocale } from '../../i18n/i18n';
import { rememberLocale } from '../../i18n/preference';
import { injectCurrentUrl } from '../current-url';

/**
 * The server of the other languages when it is not this one: the dev server builds one language, so
 * a development build links to the built site (`npm run build:docs`, `node tools/docs-serve.mjs`).
 */
const SWITCH_ORIGIN = process.env['DOCS_SWITCH_ORIGIN'] ?? '';

/**
 * Menu of the languages of the documentation; each item links to the current page in that language
 * (a separate build, so a full page load).
 */
@Component({
  selector: 'docs-language-switch',
  templateUrl: './language-switch.html',
  styleUrl: './language-switch.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:click)': 'closeOutside($event)',
    '(keydown.escape)': 'close(true)',
  },
})
export class LanguageSwitch {
  private readonly base = inject(LocationStrategy).getBaseHref();
  private readonly url = injectCurrentUrl();
  private readonly window = inject(DOCUMENT).defaultView;
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected readonly open = signal(false);
  protected readonly label = t({ en: 'Language', ru: 'Язык' });
  protected readonly current =
    DOCS_LOCALES.find(({ code }) => code === DOCS_LOCALE) ?? DOCS_LOCALES[0];
  protected readonly items = computed(() =>
    DOCS_LOCALES.map(({ code, label }) => ({
      code,
      label,
      current: code === DOCS_LOCALE,
      href: localeHref(
        this.base,
        this.url(),
        code,
        DOCS_LOCALE,
        code === DOCS_LOCALE ? '' : SWITCH_ORIGIN,
      ),
    })),
  );

  protected choose(code: DocsLocale): void {
    rememberLocale(this.window?.localStorage, code);
    this.close();
  }

  protected toggle(): void {
    this.open.update((value) => !value);
  }

  protected close(restoreFocus = false): void {
    if (!this.open()) return;
    this.open.set(false);
    if (restoreFocus) this.host.querySelector('button')?.focus();
  }

  protected closeOutside(event: Event): void {
    if (!this.host.contains(event.target as Node)) this.close();
  }
}
