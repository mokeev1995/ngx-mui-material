import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import DialogContent, { type DialogContentProps } from '@mui/material/DialogContent';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `DialogContent`. The scrollable body of a `mui-dialog`.
 *
 * @see https://mui.com/material-ui/react-dialog/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-dialog-content',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiDialogContent {
  /** MUI `classes` prop. */
  readonly classes = input<DialogContentProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<DialogContentProps['className']>();
  /** MUI `dividers` prop. */
  readonly dividers = input<DialogContentProps['dividers']>();
  /** MUI `sx` prop. */
  readonly sx = input<DialogContentProps['sx']>();

  readonly react = injectReactComponent(DialogContent);
}
