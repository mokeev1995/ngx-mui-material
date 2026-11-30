import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiSkeleton } from 'ngx-mui-material/material';

@Component({
  selector: 'docs-skeleton-animations-demo',
  imports: [MuiSkeleton],
  template: `
    <mui-skeleton [sx]="{ width: 210, height: 40 }" />
    <mui-skeleton animation="wave" [sx]="{ width: 210, height: 40 }" />
    <mui-skeleton [animation]="false" [sx]="{ width: 210, height: 40 }" />
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkeletonAnimationsDemo {}
