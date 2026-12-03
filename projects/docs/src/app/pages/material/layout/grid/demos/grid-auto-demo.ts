import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiGrid, MuiBox } from 'ngx-mui-material/material';

@Component({
  selector: 'docs-grid-auto-demo',
  imports: [MuiGrid, MuiBox],
  template: `
    <mui-grid [container]="true" [spacing]="2">
      <mui-grid size="grow"
        ><mui-box [sx]="{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }"
          >grow</mui-box
        ></mui-grid
      >
      <mui-grid size="auto"
        ><mui-box [sx]="{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }"
          >auto (content width)</mui-box
        ></mui-grid
      >
      <mui-grid size="grow"
        ><mui-box [sx]="{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }"
          >grow</mui-box
        ></mui-grid
      >
    </mui-grid>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GridAutoDemo {}
