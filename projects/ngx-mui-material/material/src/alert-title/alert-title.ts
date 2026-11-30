import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import AlertTitle, { type AlertTitleProps } from '@mui/material/AlertTitle';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `AlertTitle`. The title line of a `mui-alert`.
 *
 * @see https://mui.com/material-ui/react-alert/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-alert-title',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiAlertTitle {
  /** MUI `align` prop. */
  readonly align = input<AlertTitleProps['align']>();
  /** MUI `classes` prop. */
  readonly classes = input<AlertTitleProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<AlertTitleProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<AlertTitleProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<AlertTitleProps['component']>();
  /** MUI `gutterBottom` prop. */
  readonly gutterBottom = input<AlertTitleProps['gutterBottom']>();
  /** MUI `noWrap` prop. */
  readonly noWrap = input<AlertTitleProps['noWrap']>();
  /** MUI `sx` prop. */
  readonly sx = input<AlertTitleProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<AlertTitleProps['variant']>();
  /** MUI `variantMapping` prop. */
  readonly variantMapping = input<AlertTitleProps['variantMapping']>();

  readonly react = injectReactComponent(AlertTitle);
}
