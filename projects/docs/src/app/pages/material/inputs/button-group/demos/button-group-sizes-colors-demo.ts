import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiButton, MuiButtonGroup } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-button-group-sizes-colors-demo',
  imports: [MuiButtonGroup, MuiButton],
  template: `
    <mui-button-group size="small" [aria-label]="t({ en: 'Small group', ru: 'Маленькая группа' })">
      <mui-button>{{ t({ en: 'One', ru: 'Один' }) }}</mui-button>
      <mui-button>{{ t({ en: 'Two', ru: 'Два' }) }}</mui-button>
      <mui-button>{{ t({ en: 'Three', ru: 'Три' }) }}</mui-button>
    </mui-button-group>
    <mui-button-group
      color="secondary"
      [aria-label]="t({ en: 'Medium secondary group', ru: 'Средняя вторичная группа' })"
    >
      <mui-button>{{ t({ en: 'One', ru: 'Один' }) }}</mui-button>
      <mui-button>{{ t({ en: 'Two', ru: 'Два' }) }}</mui-button>
      <mui-button>{{ t({ en: 'Three', ru: 'Три' }) }}</mui-button>
    </mui-button-group>
    <mui-button-group
      size="large"
      color="success"
      [aria-label]="t({ en: 'Large success group', ru: 'Большая группа успеха' })"
    >
      <mui-button>{{ t({ en: 'One', ru: 'Один' }) }}</mui-button>
      <mui-button>{{ t({ en: 'Two', ru: 'Два' }) }}</mui-button>
      <mui-button>{{ t({ en: 'Three', ru: 'Три' }) }}</mui-button>
    </mui-button-group>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonGroupSizesColorsDemo {
  protected readonly t = t;
}
