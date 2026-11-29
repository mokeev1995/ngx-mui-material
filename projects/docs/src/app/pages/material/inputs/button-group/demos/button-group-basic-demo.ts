import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiButton, MuiButtonGroup } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-button-group-basic-demo',
  imports: [MuiButtonGroup, MuiButton],
  template: `
    <mui-button-group
      variant="contained"
      [aria-label]="t({ en: 'Basic button group', ru: 'Простая группа кнопок' })"
    >
      <mui-button>{{ t({ en: 'One', ru: 'Один' }) }}</mui-button>
      <mui-button>{{ t({ en: 'Two', ru: 'Два' }) }}</mui-button>
      <mui-button>{{ t({ en: 'Three', ru: 'Три' }) }}</mui-button>
    </mui-button-group>
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonGroupBasicDemo {
  protected readonly t = t;
}
