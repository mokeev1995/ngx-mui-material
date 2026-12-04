import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiContainer, MuiBox } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-container-breakpoints-demo',
  imports: [MuiContainer, MuiBox],
  template: `
    @for (size of sizes; track size) {
      <mui-container [maxWidth]="size" [sx]="{ mb: 1 }">
        <mui-box [sx]="{ p: 1, bgcolor: 'action.hover' }">
          {{ t({ en: 'maxWidth', ru: 'maxWidth' }) }}: {{ size }}
        </mui-box>
      </mui-container>
    }
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContainerBreakpointsDemo {
  protected readonly t = t;
  protected readonly sizes = ['xs', 'sm', 'md'] as const;
}
