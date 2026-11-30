import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiTab, MuiTabs } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-tabs-basic-demo',
  imports: [MuiTabs, MuiTab],
  template: `
    <mui-tabs [(value)]="value" aria-label="basic tabs">
      <mui-tab [label]="t({ en: 'Item One', ru: 'Первый' })" value="one" />
      <mui-tab [label]="t({ en: 'Item Two', ru: 'Второй' })" value="two" />
      <mui-tab [label]="t({ en: 'Item Three', ru: 'Третий' })" value="three" />
    </mui-tabs>
    <p>{{ t({ en: 'Selected', ru: 'Выбрано' }) }}: {{ value() }}</p>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabsBasicDemo {
  protected readonly t = t;
  protected readonly value = signal<unknown>('one');
}
