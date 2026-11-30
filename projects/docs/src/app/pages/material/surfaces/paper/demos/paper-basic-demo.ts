import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiPaper } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-paper-basic-demo',
  imports: [MuiPaper],
  template: `
    <mui-paper [sx]="{ width: 128, height: 128 }">{{
      t({ en: 'Default', ru: 'Обычный' })
    }}</mui-paper>
    <mui-paper [sx]="{ width: 128, height: 128 }" [square]="true">square</mui-paper>
    <mui-paper [sx]="{ width: 128, height: 128 }" variant="outlined">outlined</mui-paper>
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaperBasicDemo {
  protected readonly t = t;
}
