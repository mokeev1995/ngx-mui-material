import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiBox, MuiSkeleton } from 'ngx-mui-material/material';

@Component({
  selector: 'docs-skeleton-youtube-demo',
  imports: [MuiBox, MuiSkeleton],
  template: `
    <mui-box [sx]="{ width: 280 }">
      <mui-skeleton variant="rectangular" [width]="280" [height]="140" />
      <mui-box [sx]="{ display: 'flex', gap: 1, pt: 1 }">
        <mui-skeleton variant="circular" [width]="40" [height]="40" />
        <mui-box [sx]="{ flex: 1 }">
          <mui-skeleton variant="text" />
          <mui-skeleton variant="text" width="60%" />
        </mui-box>
      </mui-box>
    </mui-box>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkeletonYoutubeDemo {}
