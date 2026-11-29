import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiButton } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-button-contained-demo',
  imports: [MuiButton],
  template: `
    <mui-button variant="contained">{{ t({ en: 'Contained', ru: 'Залитая' }) }}</mui-button>
    <mui-button variant="contained" [disabled]="true">{{
      t({ en: 'Disabled', ru: 'Недоступна' })
    }}</mui-button>
    <mui-button variant="contained" href="#contained-buttons">{{
      t({ en: 'Link', ru: 'Ссылка' })
    }}</mui-button>
    <mui-button variant="contained" [disableElevation]="true">
      {{ t({ en: 'No elevation', ru: 'Без тени' }) }}
    </mui-button>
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
export class ButtonContainedDemo {
  protected readonly t = t;
}
