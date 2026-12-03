import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiBox } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-box-component-demo',
  imports: [MuiBox],
  template: `
    <mui-box
      component="section"
      [sx]="{ p: 2, bgcolor: 'primary.main', color: 'primary.contrastText', borderRadius: 1 }"
    >
      {{ t({ en: 'Rendered as a section element.', ru: 'Отрисован как элемент section.' }) }}
    </mui-box>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BoxComponentDemo {
  protected readonly t = t;
}
