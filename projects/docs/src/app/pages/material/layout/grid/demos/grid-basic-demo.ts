import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiGrid, MuiBox } from 'ngx-mui-material/material';

@Component({
  selector: 'docs-grid-basic-demo',
  imports: [MuiGrid, MuiBox],
  template: `
    <mui-grid [container]="true" [spacing]="2">
      <mui-grid [size]="8"
        ><mui-box [sx]="{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }"
          >size 8</mui-box
        ></mui-grid
      >
      <mui-grid [size]="4"
        ><mui-box [sx]="{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }"
          >size 4</mui-box
        ></mui-grid
      >
      <mui-grid [size]="4"
        ><mui-box [sx]="{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }"
          >size 4</mui-box
        ></mui-grid
      >
      <mui-grid [size]="8"
        ><mui-box [sx]="{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }"
          >size 8</mui-box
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
export class GridBasicDemo {}
