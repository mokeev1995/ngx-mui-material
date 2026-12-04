import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiGrid, MuiBox } from 'ngx-mui-material/material';

@Component({
  selector: 'docs-grid-columns-demo',
  imports: [MuiGrid, MuiBox],
  template: `
    <mui-grid [container]="true" [columns]="16" [spacing]="2">
      <mui-grid [size]="8"
        ><mui-box [sx]="{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }"
          >8 of 16</mui-box
        ></mui-grid
      >
      <mui-grid [size]="8"
        ><mui-box [sx]="{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }"
          >8 of 16</mui-box
        ></mui-grid
      >
      <mui-grid [size]="4"
        ><mui-box [sx]="{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }"
          >4 of 16</mui-box
        ></mui-grid
      >
      <mui-grid [size]="12"
        ><mui-box [sx]="{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }"
          >12 of 16</mui-box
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
export class GridColumnsDemo {}
