import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import FormGroup, { type FormGroupProps } from '@mui/material/FormGroup';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `FormGroup`.
 *
 * @see https://mui.com/material-ui/react-form-group/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-form-group',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiFormGroup {
  /** MUI `classes` prop. */
  readonly classes = input<FormGroupProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<FormGroupProps['className']>();
  /** MUI `row` prop. */
  readonly row = input<FormGroupProps['row']>();
  /** MUI `sx` prop. */
  readonly sx = input<FormGroupProps['sx']>();

  readonly react = injectReactComponent(FormGroup);
}
