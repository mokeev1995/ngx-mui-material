import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiTab } from 'ngx-mui-material/material';
import { MuiTabContext, MuiTabList, MuiTabPanel } from 'ngx-mui-material/lab';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-lab-tabs-basic-demo',
  imports: [MuiTabContext, MuiTabList, MuiTabPanel, MuiTab],
  template: `
    <mui-tab-context [(value)]="value">
      <mui-tab-list aria-label="lab tabs">
        <mui-tab [label]="t({ en: 'Item One', ru: 'Первый' })" value="1" />
        <mui-tab [label]="t({ en: 'Item Two', ru: 'Второй' })" value="2" />
        <mui-tab [label]="t({ en: 'Item Three', ru: 'Третий' })" value="3" />
      </mui-tab-list>
      <mui-tab-panel value="1">{{
        t({ en: 'Content of the first tab', ru: 'Содержимое первой вкладки' })
      }}</mui-tab-panel>
      <mui-tab-panel value="2">{{
        t({ en: 'Content of the second tab', ru: 'Содержимое второй вкладки' })
      }}</mui-tab-panel>
      <mui-tab-panel value="3">{{
        t({ en: 'Content of the third tab', ru: 'Содержимое третьей вкладки' })
      }}</mui-tab-panel>
    </mui-tab-context>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LabTabsBasicDemo {
  protected readonly t = t;
  protected readonly value = signal('1');
}
