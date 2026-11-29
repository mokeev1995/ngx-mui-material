import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import type { FormValueControl, ValidationError } from '@angular/forms/signals';
import Rating, { type RatingProps } from '@mui/material/Rating';
import {
  MUI_DOM_ATTRIBUTES,
  MuiFormControlBinding,
  injectMuiFieldState,
  provideMuiValueHost,
  ɵsecondArgument,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `Rating`.
 *
 * @see https://mui.com/material-ui/react-rating/
 *
 * @muiExclude defaultValue — uncontrolled default of the "value" model
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-rating',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [provideMuiValueHost(() => MuiRating)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiRating implements FormValueControl<RatingProps['value']> {
  /** MUI `classes` prop. */
  readonly classes = input<RatingProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<RatingProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<RatingProps['component']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `emptyIcon` prop. */
  readonly emptyIcon = input<RatingProps['emptyIcon']>();
  /** MUI `emptyLabelText` prop. */
  readonly emptyLabelText = input<RatingProps['emptyLabelText']>();
  /** MUI `getLabelText` prop. */
  readonly getLabelText = input<RatingProps['getLabelText']>();
  /** MUI `highlightSelectedOnly` prop. */
  readonly highlightSelectedOnly = input<RatingProps['highlightSelectedOnly']>();
  /** MUI `icon` prop. */
  readonly icon = input<RatingProps['icon']>();
  /** MUI `max` prop. */
  readonly max = input<RatingProps['max']>();
  /** MUI `name` prop. */
  readonly name = input('');
  /** MUI `precision` prop. */
  readonly precision = input<RatingProps['precision']>();
  /** MUI `readOnly` prop. */
  readonly readOnly = input<RatingProps['readOnly']>();
  /** MUI `size` prop. */
  readonly size = input<RatingProps['size']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<RatingProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<RatingProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<RatingProps['sx']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<RatingProps['value']>(null);
  /** MUI `onChangeActive`. */
  readonly changeActive = output<Parameters<NonNullable<RatingProps['onChangeActive']>>[1]>();

  // Signal Forms contract (set by [formField]; PLAN §1.6)
  readonly touched = input(false);
  readonly dirty = input(false);
  readonly invalid = input(false);
  readonly pending = input(false);
  readonly readonly = input(false);
  readonly errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  readonly required = input(false);
  readonly touch = output();

  private readonly field = injectMuiFieldState(this);

  readonly react = injectReactComponent(Rating, {
    exclude: ['touched', 'dirty', 'invalid', 'pending', 'readonly', 'errors', 'required'],
    outputs: {
      valueChange: { prop: 'onChange', map: ɵsecondArgument },
      changeActive: { prop: 'onChangeActive', map: ɵsecondArgument },
      touch: 'onBlur',
    },
    props: () => ({
      disabled: this.field.disabled() || undefined,
      name: this.name() || undefined,
      readOnly: this.field.readonly() || this.readOnly(),
    }),
  });
}
