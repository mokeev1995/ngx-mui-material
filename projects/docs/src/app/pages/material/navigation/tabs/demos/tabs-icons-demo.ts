import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiSvgIcon, MuiTab, MuiTabs } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-tabs-icons-demo',
  imports: [MuiTabs, MuiTab, MuiSvgIcon],
  template: `
    <mui-tabs [(value)]="value" aria-label="icon tabs">
      <mui-tab [label]="t({ en: 'Favorites', ru: 'Избранное' })" value="fav" iconPosition="start">
        <ng-template #icon
          ><mui-svg-icon
            path="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        /></ng-template>
      </mui-tab>
      <mui-tab [label]="t({ en: 'Nearby', ru: 'Рядом' })" value="near" iconPosition="top">
        <ng-template #icon
          ><mui-svg-icon
            path="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z"
        /></ng-template>
      </mui-tab>
    </mui-tabs>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabsIconsDemo {
  protected readonly t = t;
  protected readonly value = signal<unknown>('fav');
}
