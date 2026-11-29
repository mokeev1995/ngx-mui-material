import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { LocationStrategy } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { DOCS_LOCALE, otherLocaleHref } from '../../i18n/i18n';

/** Link to the current page in the other language (a separate build, so a full page load). */
@Component({
  selector: 'docs-language-switch',
  templateUrl: './language-switch.html',
  styleUrl: './language-switch.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LanguageSwitch {
  private readonly router = inject(Router);
  private readonly base = inject(LocationStrategy).getBaseHref();
  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.router.url),
    ),
    { initialValue: this.router.url },
  );

  protected readonly target = DOCS_LOCALE === 'ru' ? 'en' : 'ru';
  protected readonly label = DOCS_LOCALE === 'ru' ? 'English' : 'Русский';
  protected readonly href = computed(() => otherLocaleHref(this.base, this.url()));
}
