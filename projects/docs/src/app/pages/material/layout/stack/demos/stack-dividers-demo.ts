import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiStack, MuiBox, MuiDivider } from 'ngx-mui-material/material';

@Component({
  selector: 'docs-stack-dividers-demo',
  imports: [MuiStack, MuiBox, MuiDivider],
  template: `
    <mui-stack direction="row" [spacing]="2">
      <mui-box [sx]="{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }">Item 1</mui-box>
      <mui-divider orientation="vertical" [flexItem]="true" />
      <mui-box [sx]="{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }">Item 2</mui-box>
      <mui-divider orientation="vertical" [flexItem]="true" />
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
export class StackDividersDemo {}
