import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import CssBaseline, { type CssBaselineProps } from '@mui/material/CssBaseline';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `CssBaseline`: resets and baseline styles for the page. Renders no element. To apply it for the whole app, prefer `withCssBaseline()` in `provideMui()`.
 *
 * @see https://mui.com/material-ui/react-css-baseline/
 */
@Component({
  selector: 'mui-css-baseline',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiCssBaseline {
  /** MUI `classes` prop. */
  readonly classes = input<CssBaselineProps['classes']>();
  /** MUI `enableColorScheme` prop. */
  readonly enableColorScheme = input<CssBaselineProps['enableColorScheme']>();

  readonly react = injectReactComponent(CssBaseline);
}
