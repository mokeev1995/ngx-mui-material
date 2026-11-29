import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import InputLabel, { type InputLabelProps } from '@mui/material/InputLabel';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `InputLabel`.
 *
 * @see https://mui.com/material-ui/react-text-field/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-input-label',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiInputLabel {
  /** MUI `classes` prop. */
  readonly classes = input<InputLabelProps['classes']>();
  /** Native `for` attribute: the `id` of the labelled control. */
  readonly htmlFor = input<string>();
  /** MUI `className` prop. */
  readonly className = input<InputLabelProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<InputLabelProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<InputLabelProps['component']>();
  /** MUI `disableAnimation` prop. */
  readonly disableAnimation = input<InputLabelProps['disableAnimation']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<InputLabelProps['disabled']>();
  /** MUI `error` prop. */
  readonly error = input<InputLabelProps['error']>();
  /** MUI `filled` prop. */
  readonly filled = input<InputLabelProps['filled']>();
  /** MUI `focused` prop. */
  readonly focused = input<InputLabelProps['focused']>();
  /** MUI `margin` prop. */
  readonly margin = input<InputLabelProps['margin']>();
  /** MUI `required` prop. */
  readonly required = input<InputLabelProps['required']>();
  /** MUI `shrink` prop. */
  readonly shrink = input<InputLabelProps['shrink']>();
  /** MUI `size` prop. */
  readonly size = input<InputLabelProps['size']>();
  /** MUI `sx` prop. */
  readonly sx = input<InputLabelProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<InputLabelProps['variant']>();

  readonly react = injectReactComponent(InputLabel);
}
