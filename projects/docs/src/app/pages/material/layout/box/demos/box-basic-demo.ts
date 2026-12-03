import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiBox } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-box-basic-demo',
  imports: [MuiBox],
  template: `
    <mui-box
      [sx]="{
        p: 2,
        border: '1px dashed',
        borderColor: 'primary.main',
        borderRadius: 1,
        bgcolor: 'action.hover',
      }"
    >
      {{ t({ en: 'A box styled with the sx prop.', ru: 'Блок со стилями из пропа sx.' }) }}
    </mui-box>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BoxBasicDemo {
  protected readonly t = t;
}
