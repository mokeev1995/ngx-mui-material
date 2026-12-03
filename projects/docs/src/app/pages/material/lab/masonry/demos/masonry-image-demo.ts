import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiMasonry, MuiMasonryItem } from 'ngx-mui-material/lab';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-masonry-image-demo',
  imports: [MuiMasonry, MuiMasonryItem],
  template: `
    <div style="width: 100%">
      <mui-masonry [columns]="4" [spacing]="2">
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
export class MasonryImageDemo {
  protected readonly t = t;

  /** An inline SVG placeholder, so the demo needs no network. */
  protected picture(height: number, index: number): string {
    const hue = (index * 47) % 360;
    return `data:image/svg+xml,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="${height}"><rect width="200" height="${height}" fill="hsl(${hue} 60% 70%)"/></svg>`,
    )}`;
  }
  protected readonly heights = [60, 45, 80, 35, 70, 50, 40, 75];
}
