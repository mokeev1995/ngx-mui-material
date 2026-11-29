import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { LocationStrategy } from '@angular/common';
import { DOCS_LOCALE, otherLocaleHref } from '../../i18n/i18n';
import { injectCurrentUrl } from '../current-url';

/** Link to the current page in the other language (a separate build, so a full page load). */
@Component({
  selector: 'docs-language-switch',
  templateUrl: './language-switch.html',
  styleUrl: './language-switch.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LanguageSwitch {
  private readonly base = inject(LocationStrategy).getBaseHref();
  private readonly url = injectCurrentUrl();

  protected readonly target = DOCS_LOCALE === 'ru' ? 'en' : 'ru';
  protected readonly label = DOCS_LOCALE === 'ru' ? 'English' : 'Русский';
  protected readonly href = computed(() => otherLocaleHref(this.base, this.url()));
}
