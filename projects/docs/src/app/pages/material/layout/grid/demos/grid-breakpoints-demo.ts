import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiGrid, MuiBox } from 'ngx-mui-material/material';

@Component({
  selector: 'docs-grid-breakpoints-demo',
  imports: [MuiGrid, MuiBox],
  template: `
    <mui-grid [container]="true" [spacing]="2">
      <mui-grid [size]="{ xs: 12, md: 8 }"
        ><mui-box [sx]="{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }"
          >xs 12 · md 8</mui-box
        ></mui-grid
      >
      <mui-grid [size]="{ xs: 6, md: 4 }"
        ><mui-box [sx]="{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }"
          >xs 6 · md 4</mui-box
        ></mui-grid
      >
      <mui-grid [size]="{ xs: 6, md: 4 }"
        ><mui-box [sx]="{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }"
          >xs 6 · md 4</mui-box
        ></mui-grid
      >
      <mui-grid [size]="{ xs: 12, md: 8 }"
        ><mui-box [sx]="{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }"
          >xs 12 · md 8</mui-box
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
export class GridBreakpointsDemo {}
