import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { MuiBottomNavigation, MuiBottomNavigationAction } from 'ngx-mui-material/material';
import { MuiRouterLink } from 'ngx-mui-material/router';
import { filter, map, startWith } from 'rxjs';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-bottom-navigation-router-demo',
  imports: [MuiBottomNavigation, MuiBottomNavigationAction, MuiRouterLink],
  template: `
    <div style="max-width: 500px">
      <mui-bottom-navigation [value]="value()" [showLabels]="true">
        <mui-bottom-navigation-action
          [label]="t({ en: 'Forms', ru: 'Формы' })"
          value="/integration/forms"
          muiRouterLink="/integration/forms"
        />
        <mui-bottom-navigation-action
          [label]="t({ en: 'Testing', ru: 'Тестирование' })"
          value="/integration/testing"
          muiRouterLink="/integration/testing"
        />
      </mui-bottom-navigation>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BottomNavigationRouterDemo {
  protected readonly t = t;
  private readonly router = inject(Router);
  /** The URL path of the current page: each action's `value` is its route. */
  protected readonly value = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      startWith(null),
      map(() => this.router.url.split(/[?#]/)[0]),
    ),
    { initialValue: '' },
  );
}
