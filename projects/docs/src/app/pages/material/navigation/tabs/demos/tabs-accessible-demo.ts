import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiTab, MuiTabs } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-tabs-accessible-demo',
  imports: [MuiTabs, MuiTab],
  template: `
    <mui-tabs [(value)]="value" aria-label="accessible tabs">
      @for (tab of tabs; track tab.value) {
        <mui-tab
          [label]="t(tab.label)"
          [value]="tab.value"
          [attr.id]="'docs-tab-' + tab.value"
          [attr.aria-controls]="'docs-panel-' + tab.value"
        />
      }
    </mui-tabs>
    @for (tab of tabs; track tab.value) {
      <div
        role="tabpanel"
        [hidden]="value() !== tab.value"
        [id]="'docs-panel-' + tab.value"
        [attr.aria-labelledby]="'docs-tab-' + tab.value"
        style="padding: 1rem 0"
      >
        {{ t(tab.text) }}
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabsAccessibleDemo {
  protected readonly t = t;
  protected readonly value = signal<unknown>('one');
  protected readonly tabs = [
    {
      value: 'one',
      label: { en: 'Item One', ru: 'Первый' },
      text: { en: 'Content of item one', ru: 'Содержимое первого' },
    },
    {
      value: 'two',
      label: { en: 'Item Two', ru: 'Второй' },
      text: { en: 'Content of item two', ru: 'Содержимое второго' },
    },
  ];
}
