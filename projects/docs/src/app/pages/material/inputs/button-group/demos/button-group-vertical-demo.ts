import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiButton, MuiButtonGroup } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-button-group-vertical-demo',
  imports: [MuiButtonGroup, MuiButton],
  template: `
    <mui-button-group
      orientation="vertical"
      [aria-label]="t({ en: 'Vertical outlined group', ru: 'Вертикальная контурная группа' })"
    >
      <mui-button>{{ t({ en: 'One', ru: 'Один' }) }}</mui-button>
      <mui-button>{{ t({ en: 'Two', ru: 'Два' }) }}</mui-button>
      <mui-button>{{ t({ en: 'Three', ru: 'Три' }) }}</mui-button>
    </mui-button-group>
    <mui-button-group
      orientation="vertical"
      variant="contained"
      [aria-label]="t({ en: 'Vertical contained group', ru: 'Вертикальная залитая группа' })"
    >
      <mui-button>{{ t({ en: 'One', ru: 'Один' }) }}</mui-button>
      <mui-button>{{ t({ en: 'Two', ru: 'Два' }) }}</mui-button>
      <mui-button>{{ t({ en: 'Three', ru: 'Три' }) }}</mui-button>
    </mui-button-group>
    <mui-button-group
      orientation="vertical"
      variant="text"
      [aria-label]="t({ en: 'Vertical text group', ru: 'Вертикальная текстовая группа' })"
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
export class ButtonGroupVerticalDemo {
  protected readonly t = t;
}
