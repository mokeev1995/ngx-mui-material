import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import ImageListItemBar, { type ImageListItemBarProps } from '@mui/material/ImageListItemBar';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `ImageListItemBar`.
 *
 * @see https://mui.com/material-ui/react-image-list-item-bar/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 * @muiExclude title — DOM attribute: MUI_DOM_ATTRIBUTES
 */
@Component({
  selector: 'mui-image-list-item-bar',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiImageListItemBar {
  /** MUI `actionIcon` prop. */
  readonly actionIcon = input<ImageListItemBarProps['actionIcon']>();
  /** MUI `actionPosition` prop. */
  readonly actionPosition = input<ImageListItemBarProps['actionPosition']>();
  /** MUI `classes` prop. */
  readonly classes = input<ImageListItemBarProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ImageListItemBarProps['className']>();
  /** MUI `position` prop. */
  readonly position = input<ImageListItemBarProps['position']>();
  /** MUI `subtitle` prop. */
  readonly subtitle = input<ImageListItemBarProps['subtitle']>();
  /** MUI `sx` prop. */
  readonly sx = input<ImageListItemBarProps['sx']>();

  readonly react = injectReactComponent(ImageListItemBar);
}
