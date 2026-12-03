import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiContainer, MuiBox } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-container-basic-demo',
  imports: [MuiContainer, MuiBox],
  template: `
    <mui-container maxWidth="sm">
      <mui-box [sx]="{ p: 2, bgcolor: 'action.hover', minHeight: 80 }">
        {{
          t({
            en: 'Fluid container: grows up to the maxWidth breakpoint.',
            ru: 'Гибкий контейнер: растёт до ширины maxWidth.',
          })
        }}
      </mui-box>
    </mui-container>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContainerBasicDemo {
  protected readonly t = t;
}
