import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiContainer, MuiBox } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-container-fixed-demo',
  imports: [MuiContainer, MuiBox],
  template: `
    <mui-container [fixed]="true">
      <mui-box [sx]="{ p: 2, bgcolor: 'action.hover', minHeight: 80 }">
        {{
          t({
            en: 'Fixed container: its width snaps to the breakpoints.',
            ru: 'Фиксированный контейнер: ширина привязана к брейкпоинтам.',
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
export class ContainerFixedDemo {
  protected readonly t = t;
}
