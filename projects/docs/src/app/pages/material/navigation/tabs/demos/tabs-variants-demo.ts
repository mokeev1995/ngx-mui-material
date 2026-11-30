import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiTab, MuiTabs } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-tabs-variants-demo',
  imports: [MuiTabs, MuiTab],
  template: `
    <mui-tabs [(value)]="value" variant="fullWidth" aria-label="full width tabs">
      <mui-tab [label]="t({ en: 'One', ru: 'Раз' })" value="one" />
      <mui-tab [label]="t({ en: 'Two', ru: 'Два' })" value="two" />
      <mui-tab [label]="t({ en: 'Three', ru: 'Три' })" value="three" />
    </mui-tabs>
    <mui-tabs [(value)]="value" [centered]="true" aria-label="centered tabs">
      <mui-tab [label]="t({ en: 'One', ru: 'Раз' })" value="one" />
      <mui-tab [label]="t({ en: 'Two', ru: 'Два' })" value="two" />
      <mui-tab [label]="t({ en: 'Three', ru: 'Три' })" value="three" />
    </mui-tabs>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabsVariantsDemo {
  protected readonly t = t;
  protected readonly value = signal<unknown>('one');
}
