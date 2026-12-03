import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiMasonry, MuiMasonryItem } from 'ngx-mui-material/lab';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-masonry-ssr-demo',
  imports: [MuiMasonry, MuiMasonryItem],
  template: `
    <mui-masonry
      [columns]="4"
      [spacing]="2"
      [defaultColumns]="4"
      [defaultHeight]="450"
      [defaultSpacing]="2"
    >
      @for (height of heights; track $index) {
        <mui-masonry-item
          [sx]="{ height, bgcolor: 'primary.light', color: 'primary.contrastText', p: 1 }"
        >
          {{ $index + 1 }}
        </mui-masonry-item>
      }
    </mui-masonry>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasonrySsrDemo {
  protected readonly t = t;
  protected readonly heights = [60, 45, 80, 35, 70, 50, 40, 75];
}
