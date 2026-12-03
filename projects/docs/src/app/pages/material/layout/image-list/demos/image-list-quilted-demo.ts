import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiImageList, MuiImageListItem, MuiImageListItemImg } from 'ngx-mui-material/material';
import { tile } from './tiles';

@Component({
  selector: 'docs-image-list-quilted-demo',
  imports: [MuiImageList, MuiImageListItem, MuiImageListItemImg],
  template: `
    <mui-image-list variant="quilted" [cols]="4" [rowHeight]="100" [sx]="{ width: 480 }">
      @for (item of items; track item.i) {
        <mui-image-list-item [cols]="item.cols" [rows]="item.rows">
          <img
            muiImageListItemImg
            [src]="tile(item.i, item.cols * 120, item.rows * 120)"
            [alt]="'Image ' + (item.i + 1)"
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
export class ImageListQuiltedDemo {
  protected readonly tile = tile;
  protected readonly items = [
    { i: 0, cols: 2, rows: 2 },
    { i: 1, cols: 1, rows: 1 },
    { i: 2, cols: 1, rows: 1 },
    { i: 3, cols: 1, rows: 2 },
    { i: 4, cols: 1, rows: 1 },
    { i: 5, cols: 2, rows: 1 },
  ];
}
