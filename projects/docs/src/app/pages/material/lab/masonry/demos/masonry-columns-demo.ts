import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiMasonry, MuiMasonryItem } from 'ngx-mui-material/lab';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-masonry-columns-demo',
  imports: [MuiMasonry, MuiMasonryItem],
  template: `
    <div style="width: 100%">
      <mui-masonry [columns]="{ xs: 1, sm: 2, md: 4 }" [spacing]="2">
        @for (height of heights; track $index) {
          <mui-masonry-item
            [sx]="{ height, bgcolor: 'primary.light', color: 'primary.contrastText', p: 1 }"
          >
            {{ $index + 1 }}
          </mui-masonry-item>
        }
      </mui-masonry>
    </div>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasonryColumnsDemo {
  protected readonly t = t;
  protected readonly heights = [60, 45, 80, 35, 70, 50, 40, 75];
}
