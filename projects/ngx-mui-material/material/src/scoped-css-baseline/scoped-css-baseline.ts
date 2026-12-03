import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import ScopedCssBaseline, { type ScopedCssBaselineProps } from '@mui/material/ScopedCssBaseline';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `ScopedCssBaseline`: the baseline styles applied to its content only.
 *
 * @see https://mui.com/material-ui/react-scoped-css-baseline/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-scoped-css-baseline',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiScopedCssBaseline {
  /** MUI `classes` prop. */
  readonly classes = input<ScopedCssBaselineProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ScopedCssBaselineProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<ScopedCssBaselineProps['component']>();
  /** MUI `enableColorScheme` prop. */
  readonly enableColorScheme = input<ScopedCssBaselineProps['enableColorScheme']>();
  /** MUI `sx` prop. */
  readonly sx = input<ScopedCssBaselineProps['sx']>();

  readonly react = injectReactComponent(ScopedCssBaseline);
}
