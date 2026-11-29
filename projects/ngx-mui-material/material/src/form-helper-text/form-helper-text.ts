import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import FormHelperText, { type FormHelperTextProps } from '@mui/material/FormHelperText';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `FormHelperText`.
 *
 * @see https://mui.com/material-ui/react-text-field/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-form-helper-text',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiFormHelperText {
  /** MUI `classes` prop. */
  readonly classes = input<FormHelperTextProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<FormHelperTextProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<FormHelperTextProps['component']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<FormHelperTextProps['disabled']>();
  /** MUI `error` prop. */
  readonly error = input<FormHelperTextProps['error']>();
  /** MUI `filled` prop. */
  readonly filled = input<FormHelperTextProps['filled']>();
  /** MUI `focused` prop. */
  readonly focused = input<FormHelperTextProps['focused']>();
  /** MUI `margin` prop. */
  readonly margin = input<FormHelperTextProps['margin']>();
  /** MUI `required` prop. */
  readonly required = input<FormHelperTextProps['required']>();
  /** MUI `sx` prop. */
  readonly sx = input<FormHelperTextProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<FormHelperTextProps['variant']>();

  readonly react = injectReactComponent(FormHelperText);
}
