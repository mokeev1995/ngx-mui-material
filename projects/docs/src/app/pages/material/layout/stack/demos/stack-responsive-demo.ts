import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiStack, MuiBox } from 'ngx-mui-material/material';

@Component({
  selector: 'docs-stack-responsive-demo',
  imports: [MuiStack, MuiBox],
  template: `
    <mui-stack [direction]="{ xs: 'column', sm: 'row' }" [spacing]="{ xs: 1, sm: 2, md: 4 }">
      <mui-box [sx]="{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }">Item 1</mui-box>
      <mui-box [sx]="{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }">Item 2</mui-box>
      <mui-box [sx]="{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }">Item 3</mui-box>
    </mui-stack>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StackResponsiveDemo {}
