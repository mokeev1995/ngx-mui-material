import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import Card, { type CardProps } from '@mui/material/Card';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `Card`.
 *
 * @see https://mui.com/material-ui/react-card/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-card',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiCard {
  /** MUI `classes` prop. */
  readonly classes = input<CardProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<CardProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<CardProps['component']>();
  /** MUI `elevation` prop. */
  readonly elevation = input<CardProps['elevation']>();
  /** MUI `raised` prop. */
  readonly raised = input<CardProps['raised']>();
  /** MUI `square` prop. */
  readonly square = input<CardProps['square']>();
  /** MUI `sx` prop. */
  readonly sx = input<CardProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<CardProps['variant']>();

  readonly react = injectReactComponent(Card);
}
