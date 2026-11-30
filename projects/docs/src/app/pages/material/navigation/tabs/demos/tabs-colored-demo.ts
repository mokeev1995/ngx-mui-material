import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiTab, MuiTabs } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-tabs-colored-demo',
  imports: [MuiTabs, MuiTab],
  template: `
    <mui-tabs
      [(value)]="value"
      textColor="secondary"
      indicatorColor="secondary"
      aria-label="secondary tabs"
    >
      <mui-tab [label]="t({ en: 'Active', ru: 'Активная' })" value="one" />
      <mui-tab [label]="t({ en: 'Another', ru: 'Другая' })" value="two" />
      <mui-tab [label]="t({ en: 'Disabled', ru: 'Недоступная' })" value="three" [disabled]="true" />
    </mui-tabs>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabsColoredDemo {
  protected readonly t = t;
  protected readonly value = signal<unknown>('one');
}
