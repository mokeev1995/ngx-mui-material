import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import DialogActions, { type DialogActionsProps } from '@mui/material/DialogActions';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `DialogActions`. The row of buttons at the bottom of a `mui-dialog`.
 *
 * @see https://mui.com/material-ui/react-dialog/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-dialog-actions',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiDialogActions {
  /** MUI `classes` prop. */
  readonly classes = input<DialogActionsProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<DialogActionsProps['className']>();
  /** MUI `disableSpacing` prop. */
  readonly disableSpacing = input<DialogActionsProps['disableSpacing']>();
  /** MUI `sx` prop. */
  readonly sx = input<DialogActionsProps['sx']>();

  readonly react = injectReactComponent(DialogActions);
}
