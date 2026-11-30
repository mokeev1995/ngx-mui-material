import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import DialogTitle, { type DialogTitleProps } from '@mui/material/DialogTitle';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `DialogTitle`. The heading of a `mui-dialog`.
 *
 * @see https://mui.com/material-ui/react-dialog/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-dialog-title',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiDialogTitle {
  /** MUI `align` prop. */
  readonly align = input<DialogTitleProps['align']>();
  /** MUI `classes` prop. */
  readonly classes = input<DialogTitleProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<DialogTitleProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<DialogTitleProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<DialogTitleProps['component']>();
  /** MUI `gutterBottom` prop. */
  readonly gutterBottom = input<DialogTitleProps['gutterBottom']>();
  /** MUI `noWrap` prop. */
  readonly noWrap = input<DialogTitleProps['noWrap']>();
  /** MUI `sx` prop. */
  readonly sx = input<DialogTitleProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<DialogTitleProps['variant']>();
  /** MUI `variantMapping` prop. */
  readonly variantMapping = input<DialogTitleProps['variantMapping']>();

  readonly react = injectReactComponent(DialogTitle);
}
