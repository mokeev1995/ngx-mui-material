import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiTab, MuiTabs } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-tabs-scrollable-demo',
  imports: [MuiTabs, MuiTab],
  template: `
    <div style="max-width: 480px">
      <mui-tabs
        [(value)]="value"
        variant="scrollable"
        scrollButtons="auto"
        aria-label="scrollable tabs"
      >
        @for (n of items; track n) {
          <mui-tab [label]="t({ en: 'Item', ru: 'Пункт' }) + ' ' + n" [value]="n" />
        }
      </mui-tabs>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabsScrollableDemo {
  protected readonly t = t;
  protected readonly items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  protected readonly value = signal<unknown>(1);
}
