import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import FormLabel, { type FormLabelProps } from '@mui/material/FormLabel';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `FormLabel`.
 *
 * @see https://mui.com/material-ui/react-text-field/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-form-label',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiFormLabel {
  /** MUI `classes` prop. */
  readonly classes = input<FormLabelProps['classes']>();
  /** Native `for` attribute: the `id` of the labelled control. */
  readonly htmlFor = input<string>();
  /** MUI `className` prop. */
  readonly className = input<FormLabelProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<FormLabelProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<FormLabelProps['component']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<FormLabelProps['disabled']>();
  /** MUI `error` prop. */
  readonly error = input<FormLabelProps['error']>();
  /** MUI `filled` prop. */
  readonly filled = input<FormLabelProps['filled']>();
  /** MUI `focused` prop. */
  readonly focused = input<FormLabelProps['focused']>();
  /** MUI `required` prop. */
  readonly required = input<FormLabelProps['required']>();
  /** MUI `sx` prop. */
  readonly sx = input<FormLabelProps['sx']>();

  readonly react = injectReactComponent(FormLabel);
}
