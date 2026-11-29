import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import FormControl, { type FormControlProps } from '@mui/material/FormControl';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `FormControl`.
 *
 * @see https://mui.com/material-ui/react-text-field/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-form-control',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiFormControl {
  /** MUI `classes` prop. */
  readonly classes = input<FormControlProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<FormControlProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<FormControlProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<FormControlProps['component']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<FormControlProps['disabled']>();
  /** MUI `error` prop. */
  readonly error = input<FormControlProps['error']>();
  /** MUI `focused` prop. */
  readonly focused = input<FormControlProps['focused']>();
  /** MUI `fullWidth` prop. */
  readonly fullWidth = input<FormControlProps['fullWidth']>();
  /** MUI `hiddenLabel` prop. */
  readonly hiddenLabel = input<FormControlProps['hiddenLabel']>();
  /** MUI `margin` prop. */
  readonly margin = input<FormControlProps['margin']>();
  /** MUI `required` prop. */
  readonly required = input<FormControlProps['required']>();
  /** MUI `size` prop. */
  readonly size = input<FormControlProps['size']>();
  /** MUI `sx` prop. */
  readonly sx = input<FormControlProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<FormControlProps['variant']>();

  readonly react = injectReactComponent(FormControl);
}
