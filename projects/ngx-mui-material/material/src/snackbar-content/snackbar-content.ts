import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import SnackbarContent, { type SnackbarContentProps } from '@mui/material/SnackbarContent';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `SnackbarContent`. The message bar of a snackbar, usable on its own.
 *
 * @see https://mui.com/material-ui/react-snackbar/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude role — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-snackbar-content',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiSnackbarContent {
  /** MUI `action` prop. */
  readonly action = input<SnackbarContentProps['action']>();
  /** MUI `classes` prop. */
  readonly classes = input<SnackbarContentProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<SnackbarContentProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<SnackbarContentProps['component']>();
  /** MUI `elevation` prop. */
  readonly elevation = input<SnackbarContentProps['elevation']>();
  /** MUI `message` prop. */
  readonly message = input<SnackbarContentProps['message']>();
  /** MUI `square` prop. */
  readonly square = input<SnackbarContentProps['square']>();
  /** MUI `sx` prop. */
  readonly sx = input<SnackbarContentProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<SnackbarContentProps['variant']>();

  readonly react = injectReactComponent(SnackbarContent);
}
