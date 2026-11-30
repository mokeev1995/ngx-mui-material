import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiSkeleton } from 'ngx-mui-material/material';

@Component({
  selector: 'docs-skeleton-basic-demo',
  imports: [MuiSkeleton],
  template: `
    <mui-skeleton variant="text" [sx]="{ fontSize: '1rem' }" />
    <mui-skeleton variant="circular" [width]="40" [height]="40" />
    <mui-skeleton variant="rectangular" [width]="210" [height]="60" />
    <mui-skeleton variant="rounded" [width]="210" [height]="60" />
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
export class SkeletonBasicDemo {}
