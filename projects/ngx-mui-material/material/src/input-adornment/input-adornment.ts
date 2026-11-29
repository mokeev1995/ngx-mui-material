import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import InputAdornment, { type InputAdornmentProps } from '@mui/material/InputAdornment';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `InputAdornment`.
 *
 * @see https://mui.com/material-ui/react-text-field/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-input-adornment',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiInputAdornment {
  /** MUI `classes` prop. */
  readonly classes = input<InputAdornmentProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<InputAdornmentProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<InputAdornmentProps['component']>();
  /** MUI `disablePointerEvents` prop. */
  readonly disablePointerEvents = input<InputAdornmentProps['disablePointerEvents']>();
  /** MUI `disableTypography` prop. */
  readonly disableTypography = input<InputAdornmentProps['disableTypography']>();
  /** MUI `position` prop. */
  readonly position = input<InputAdornmentProps['position']>();
  /** MUI `sx` prop. */
  readonly sx = input<InputAdornmentProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<InputAdornmentProps['variant']>();

  readonly react = injectReactComponent(InputAdornment);
}
