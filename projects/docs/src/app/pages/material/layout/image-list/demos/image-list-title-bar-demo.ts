import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MuiImageList,
  MuiImageListItem,
  MuiImageListItemImg,
  MuiImageListItemBar,
} from 'ngx-mui-material/material';
import { tile } from './tiles';

@Component({
  selector: 'docs-image-list-title-bar-demo',
  imports: [MuiImageList, MuiImageListItem, MuiImageListItemImg, MuiImageListItemBar],
  template: `
    <mui-image-list [cols]="2" [rowHeight]="164" [sx]="{ width: 480, overflow: 'hidden' }">
      @for (i of items; track i) {
        <mui-image-list-item>
          <img muiImageListItemImg [src]="tile(i)" [alt]="'Image ' + (i + 1)" />
          <mui-image-list-item-bar
            [title]="'Image ' + (i + 1)"
            [subtitle]="'by author ' + (i + 1)"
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
export class ImageListTitleBarDemo {
  protected readonly tile = tile;
  protected readonly items = [0, 1, 2, 3];
}
