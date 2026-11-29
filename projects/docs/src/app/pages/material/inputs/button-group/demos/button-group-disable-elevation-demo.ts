import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiButton, MuiButtonGroup } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-button-group-disable-elevation-demo',
  imports: [MuiButtonGroup, MuiButton],
  template: `
    <mui-button-group
      variant="contained"
      [disableElevation]="true"
      [aria-label]="t({ en: 'Group without elevation', ru: 'Группа без тени' })"
    >
      <mui-button>{{ t({ en: 'One', ru: 'Один' }) }}</mui-button>
      <mui-button>{{ t({ en: 'Two', ru: 'Два' }) }}</mui-button>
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
export class ButtonGroupDisableElevationDemo {
  protected readonly t = t;
}
