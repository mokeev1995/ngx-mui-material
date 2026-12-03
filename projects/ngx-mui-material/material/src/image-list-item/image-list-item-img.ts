import { Directive } from '@angular/core';

/**
 * Marks the `<img>` of a `mui-image-list-item`: MUI styles only a direct React `img` child, but the
 * projected image is not one, so the directive adds the class MUI would add (`MuiImageListItem-img`).
 */
@Directive({
  selector: 'img[muiImageListItemImg]',
  host: { class: 'MuiImageListItem-img' },
})
export class MuiImageListItemImg {}
