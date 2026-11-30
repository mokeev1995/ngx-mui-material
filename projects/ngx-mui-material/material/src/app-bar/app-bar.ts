import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import AppBar, { type AppBarProps } from '@mui/material/AppBar';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `AppBar`.
 *
 * @see https://mui.com/material-ui/react-app-bar/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-app-bar',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiAppBar {
  /** MUI `classes` prop. */
  readonly classes = input<AppBarProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<AppBarProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<AppBarProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<AppBarProps['component']>();
  /** MUI `elevation` prop. */
  readonly elevation = input<AppBarProps['elevation']>();
  /** MUI `enableColorOnDark` prop. */
  readonly enableColorOnDark = input<AppBarProps['enableColorOnDark']>();
  /** MUI `position` prop. */
  readonly position = input<AppBarProps['position']>();
  /** MUI `square` prop. */
  readonly square = input<AppBarProps['square']>();
  /** MUI `sx` prop. */
  readonly sx = input<AppBarProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<AppBarProps['variant']>();

  readonly react = injectReactComponent(AppBar);
}
