import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiBottomNavigation, MuiBottomNavigationAction } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-bottom-navigation-fixed-demo',
  imports: [MuiBottomNavigation, MuiBottomNavigationAction],
  template: `
    <div style="position: relative; height: 160px; transform: translateZ(0); border: 1px solid">
      <mui-bottom-navigation
        [(value)]="value"
        [showLabels]="true"
        [sx]="{ position: 'absolute', bottom: 0, left: 0, right: 0 }"
      >
        <mui-bottom-navigation-action
          [label]="t({ en: 'Recents', ru: 'Недавние' })"
          value="recents"
        />
        <mui-bottom-navigation-action
          [label]="t({ en: 'Favorites', ru: 'Избранное' })"
          value="favorites"
        />
      </mui-bottom-navigation>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BottomNavigationFixedDemo {
  protected readonly t = t;
  protected readonly value = signal<unknown>('recents');
}
