import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import CardContent, { type CardContentProps } from '@mui/material/CardContent';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `CardContent`.
 *
 * @see https://mui.com/material-ui/react-card-content/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-card-content',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiCardContent {
  /** MUI `classes` prop. */
  readonly classes = input<CardContentProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<CardContentProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<CardContentProps['component']>();
  /** MUI `sx` prop. */
  readonly sx = input<CardContentProps['sx']>();

  readonly react = injectReactComponent(CardContent);
}
