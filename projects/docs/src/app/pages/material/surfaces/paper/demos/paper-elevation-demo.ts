import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiPaper } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-paper-elevation-demo',
  imports: [MuiPaper],
  template: `
    @for (elevation of elevations; track elevation) {
      <mui-paper [elevation]="elevation" [sx]="{ width: 96, height: 96, p: 1 }"
        >elevation={{ elevation }}</mui-paper
      >
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaperElevationDemo {
  protected readonly t = t;
  protected readonly elevations = [0, 3, 6, 12, 24];
}
