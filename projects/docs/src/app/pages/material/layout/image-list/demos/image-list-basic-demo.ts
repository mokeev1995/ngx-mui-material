import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiImageList, MuiImageListItem, MuiImageListItemImg } from 'ngx-mui-material/material';
import { tile } from './tiles';

@Component({
  selector: 'docs-image-list-basic-demo',
  imports: [MuiImageList, MuiImageListItem, MuiImageListItemImg],
  template: `
    <mui-image-list [cols]="3" [rowHeight]="140" [sx]="{ width: 480, overflow: 'hidden' }">
      @for (i of items; track i) {
        <mui-image-list-item>
          <img muiImageListItemImg [src]="tile(i)" [alt]="'Image ' + (i + 1)" />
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
export class ImageListBasicDemo {
  protected readonly tile = tile;
  protected readonly items = [0, 1, 2, 3, 4, 5, 6, 7];
}
