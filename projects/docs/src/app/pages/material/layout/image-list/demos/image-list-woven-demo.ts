import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiImageList, MuiImageListItem, MuiImageListItemImg } from 'ngx-mui-material/material';
import { tile } from './tiles';

@Component({
  selector: 'docs-image-list-woven-demo',
  imports: [MuiImageList, MuiImageListItem, MuiImageListItemImg],
  template: `
    <mui-image-list variant="woven" [cols]="3" [gap]="8" [sx]="{ width: 480 }">
      @for (i of items; track i) {
        <mui-image-list-item>
          <img
            muiImageListItemImg
            [src]="tile(i, 200, 160 + (i % 2) * 80)"
            [alt]="'Image ' + (i + 1)"
          />
        </mui-image-list-item>
      }
    </mui-image-list>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ImageListWovenDemo {
  protected readonly tile = tile;
  protected readonly items = [0, 1, 2, 3, 4, 5, 6, 7];
}
