import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiTab, MuiTabs } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-tabs-wrapped-demo',
  imports: [MuiTabs, MuiTab],
  template: `
    <mui-tabs [(value)]="value" aria-label="wrapped label tabs">
      <mui-tab
        value="one"
        [wrapped]="true"
        [label]="
          t({
            en: 'New Arrivals in the Longest Text of Nonfiction',
            ru: 'Новые поступления в самом длинном тексте научно-популярной литературы',
          })
        "
      />
      <mui-tab value="two" [label]="t({ en: 'Item Two', ru: 'Второй' })" />
      <mui-tab value="three" [label]="t({ en: 'Item Three', ru: 'Третий' })" />
    </mui-tabs>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabsWrappedDemo {
  protected readonly t = t;
  protected readonly value = signal<unknown>('one');
}
