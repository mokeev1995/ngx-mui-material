import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { MuiTab, MuiTabs } from 'ngx-mui-material/material';
import { MuiRouterLink } from 'ngx-mui-material/router';
import { filter, map, startWith } from 'rxjs';
import { t } from '../../../../../i18n/i18n';

const PAGES = ['/integration/forms', '/integration/testing', '/integration/router-links'];

@Component({
  selector: 'docs-tabs-router-demo',
  imports: [MuiTabs, MuiTab, MuiRouterLink],
  template: `
    <mui-tabs [value]="value()" [aria-label]="t({ en: 'guides', ru: 'гайды' })" role="navigation">
      <mui-tab
        [label]="t({ en: 'Forms', ru: 'Формы' })"
        value="/integration/forms"
        muiRouterLink="/integration/forms"
      />
      <mui-tab
        [label]="t({ en: 'Testing', ru: 'Тестирование' })"
        value="/integration/testing"
        muiRouterLink="/integration/testing"
      />
      <mui-tab
        [label]="t({ en: 'Router links', ru: 'Ссылки роутера' })"
        value="/integration/router-links"
        muiRouterLink="/integration/router-links"
      />
    </mui-tabs>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabsRouterDemo {
  protected readonly t = t;
  private readonly router = inject(Router);
  /** The tab of the current page; `false` when the current page has no tab. */
  protected readonly value = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      startWith(null),
      map(() => PAGES.find((page) => this.router.url.split(/[?#]/)[0] === page) ?? false),
    ),
    { initialValue: false },
  );
}
