import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiStack, MuiBox } from 'ngx-mui-material/material';

@Component({
  selector: 'docs-stack-direction-demo',
  imports: [MuiStack, MuiBox],
  template: `
    <mui-stack direction="row" [spacing]="2">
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
export class StackDirectionDemo {}
