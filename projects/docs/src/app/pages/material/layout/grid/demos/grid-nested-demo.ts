import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiGrid, MuiBox } from 'ngx-mui-material/material';

@Component({
  selector: 'docs-grid-nested-demo',
  imports: [MuiGrid, MuiBox],
  template: `
    <mui-grid [container]="true" [spacing]="2">
      <mui-grid [size]="6">
        <mui-grid [container]="true" [spacing]="1">
          <mui-grid [size]="6"
            ><mui-box [sx]="{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }"
              >1</mui-box
            ></mui-grid
          >
          <mui-grid [size]="6"
            ><mui-box [sx]="{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }"
              >2</mui-box
            ></mui-grid
          >
        </mui-grid>
      </mui-grid>
      <mui-grid [size]="6"
        ><mui-box [sx]="{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }"
          >3</mui-box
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
export class GridNestedDemo {}
