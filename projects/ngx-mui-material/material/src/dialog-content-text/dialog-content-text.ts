import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import DialogContentText, { type DialogContentTextProps } from '@mui/material/DialogContentText';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `DialogContentText`. Body text inside `mui-dialog-content`.
 *
 * @see https://mui.com/material-ui/react-dialog/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-dialog-content-text',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiDialogContentText {
  /** MUI `align` prop. */
  readonly align = input<DialogContentTextProps['align']>();
  /** MUI `classes` prop. */
  readonly classes = input<DialogContentTextProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<DialogContentTextProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<DialogContentTextProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<DialogContentTextProps['component']>();
  /** MUI `gutterBottom` prop. */
  readonly gutterBottom = input<DialogContentTextProps['gutterBottom']>();
  /** MUI `noWrap` prop. */
  readonly noWrap = input<DialogContentTextProps['noWrap']>();
  /** MUI `sx` prop. */
  readonly sx = input<DialogContentTextProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<DialogContentTextProps['variant']>();
  /** MUI `variantMapping` prop. */
  readonly variantMapping = input<DialogContentTextProps['variantMapping']>();

  readonly react = injectReactComponent(DialogContentText);
}
