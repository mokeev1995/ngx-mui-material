import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import Toolbar, { type ToolbarProps } from '@mui/material/Toolbar';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `Toolbar`.
 *
 * @see https://mui.com/material-ui/react-toolbar/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-toolbar',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiToolbar {
  /** MUI `classes` prop. */
  readonly classes = input<ToolbarProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ToolbarProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<ToolbarProps['component']>();
  /** MUI `disableGutters` prop. */
  readonly disableGutters = input<ToolbarProps['disableGutters']>();
  /** MUI `sx` prop. */
  readonly sx = input<ToolbarProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<ToolbarProps['variant']>();

  readonly react = injectReactComponent(Toolbar);
}
