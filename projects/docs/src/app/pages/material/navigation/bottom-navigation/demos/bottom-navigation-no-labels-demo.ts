import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  MuiBottomNavigation,
  MuiBottomNavigationAction,
  MuiSvgIcon,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-bottom-navigation-no-labels-demo',
  imports: [MuiBottomNavigation, MuiBottomNavigationAction, MuiSvgIcon],
  template: `
    <div style="max-width: 500px">
      <mui-bottom-navigation [(value)]="value">
        <mui-bottom-navigation-action
          [label]="t({ en: 'Recents', ru: 'Недавние' })"
          value="recents"
        >
          <ng-template #icon
            ><mui-svg-icon
              path="M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"
          /></ng-template>
        </mui-bottom-navigation-action>
        <mui-bottom-navigation-action
          [label]="t({ en: 'Favorites', ru: 'Избранное' })"
          value="favorites"
        >
          <ng-template #icon
            ><mui-svg-icon
              path="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          /></ng-template>
        </mui-bottom-navigation-action>
        <mui-bottom-navigation-action [label]="t({ en: 'Nearby', ru: 'Рядом' })" value="nearby">
          <ng-template #icon
            ><mui-svg-icon
              path="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z"
          /></ng-template>
        </mui-bottom-navigation-action>
      </mui-bottom-navigation>
    </div>
    <p>
      {{
        t({
          en: 'Without showLabels only the selected action shows its label.',
          ru: 'Без showLabels подпись видна только у выбранного действия.',
        })
      }}
    </p>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BottomNavigationNoLabelsDemo {
  protected readonly t = t;
  protected readonly value = signal<unknown>('favorites');
}
