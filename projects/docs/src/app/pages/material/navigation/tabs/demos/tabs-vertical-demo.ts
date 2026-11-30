import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiTab, MuiTabs } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-tabs-vertical-demo',
  imports: [MuiTabs, MuiTab],
  template: `
    <div style="display: flex; height: 180px">
      <mui-tabs
        [(value)]="value"
        orientation="vertical"
        aria-label="vertical tabs"
        [sx]="{ borderRight: 1, borderColor: 'divider' }"
      >
        @for (n of items; track n) {
          <mui-tab [label]="t({ en: 'Item', ru: 'Пункт' }) + ' ' + n" [value]="n" />
        }
      </mui-tabs>
      <p style="padding: 0 1rem">{{ t({ en: 'Panel', ru: 'Панель' }) }} {{ value() }}</p>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabsVerticalDemo {
  protected readonly t = t;
  protected readonly items = [1, 2, 3];
  protected readonly value = signal<unknown>(1);
}
