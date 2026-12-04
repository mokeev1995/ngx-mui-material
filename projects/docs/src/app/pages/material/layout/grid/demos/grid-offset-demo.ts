import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiGrid, MuiBox } from 'ngx-mui-material/material';

@Component({
  selector: 'docs-grid-offset-demo',
  imports: [MuiGrid, MuiBox],
  template: `
    <mui-grid [container]="true" [spacing]="2">
      <mui-grid [size]="4"
        ><mui-box [sx]="{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }"
          >size 4</mui-box
        ></mui-grid
      >
      <mui-grid [size]="4" [offset]="4"
        ><mui-box [sx]="{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }"
          >size 4, offset 4</mui-box
        ></mui-grid
      >
      <mui-grid [size]="3" [offset]="3"
        ><mui-box [sx]="{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }"
          >size 3, offset 3</mui-box
        ></mui-grid
      >
      <mui-grid [size]="3" [offset]="3"
        ><mui-box [sx]="{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }"
          >size 3, offset 3</mui-box
        ></mui-grid
      >
      <mui-grid [size]="{ xs: 6, md: 2 }" [offset]="{ md: 'auto' }">
        <mui-box [sx]="{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }"
          >auto offset from md</mui-box
        >
      </mui-grid>
    </mui-grid>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GridOffsetDemo {}
