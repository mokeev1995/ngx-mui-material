import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import CardMedia, { type CardMediaProps } from '@mui/material/CardMedia';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `CardMedia`.
 *
 * @see https://mui.com/material-ui/react-card-media/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-card-media',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiCardMedia {
  /** MUI `classes` prop. */
  readonly classes = input<CardMediaProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<CardMediaProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<CardMediaProps['component']>();
  /** MUI `image` prop. */
  readonly image = input<CardMediaProps['image']>();
  /** MUI `src` prop. */
  readonly src = input<CardMediaProps['src']>();
  /** MUI `sx` prop. */
  readonly sx = input<CardMediaProps['sx']>();

  readonly react = injectReactComponent(CardMedia);
}
