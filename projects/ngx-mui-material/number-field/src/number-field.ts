import { ChangeDetectionStrategy, Component, inject, input, model, output } from '@angular/core';
import type { ValidationError } from '@angular/forms/signals';
import {
  MUI_DOM_ATTRIBUTES,
  MUI_MANUAL_DOM_ATTRIBUTES,
  MuiDomAttributes,
  type MuiDomAttributeProps,
  MuiFormControlBinding,
  injectMuiFieldState,
  provideMuiValueHost,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { NumberFieldView, type NumberFieldViewProps } from './internal/number-field-view';

/** `id` stays a prop of the field (the label links to it); other attributes go on the native input. */
function splitAttributes(attributes: MuiDomAttributeProps): {
  id: string | undefined;
  native: Record<string, unknown>;
} {
  const { id, ...rest } = attributes;
  return {
    id: id as string | undefined,
    native: Object.fromEntries(Object.entries(rest).filter(([, value]) => value !== undefined)),
  };
}

/**
 * A number field with step buttons, arrow keys, wheel and clamping. Material UI has no such
 * component: its page styles Base UI's `NumberField` with the Material UI theme, and so does this
 * one (ADR 0012). Needs the optional peer `@base-ui/react`.
 *
 * @see https://mui.com/material-ui/react-number-field/
 *
 * @muiExclude onTouch — output "touch"
 * @muiExclude inputProps — DOM attributes: MUI_DOM_ATTRIBUTES
 * @muiExclude id — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude onValueChange — output "valueChange"
 * @muiExclude onValueCommitted — output "valueCommitted"
 */
@Component({
  selector: 'mui-number-field',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [
    provideMuiValueHost(() => MuiNumberField),
    { provide: MUI_MANUAL_DOM_ATTRIBUTES, useValue: true },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiNumberField {
  /** Whether typed text may leave the `min`/`max` range (buttons and keys still clamp). */
  readonly allowOutOfRange = input<NumberFieldViewProps['allowOutOfRange']>();
  /** Whether the mouse wheel changes the value of a focused field. */
  readonly allowWheelScrub = input<NumberFieldViewProps['allowWheelScrub']>();
  /** The `className` of the field. */
  readonly className = input<NumberFieldViewProps['className']>();
  /** The theme color of the field. */
  readonly color = input<NumberFieldViewProps['color']>();
  /** Accessible name of the decrease button. */
  readonly decrementLabel = input<NumberFieldViewProps['decrementLabel']>();
  /** Whether the field is disabled. */
  readonly disabled = input(false);
  /** Whether the error style is shown (a form error sets it itself). */
  readonly error = input<NumberFieldViewProps['error']>();
  /** `Intl.NumberFormat` options of the shown text (currency, percent, fraction digits). */
  readonly format = input<NumberFieldViewProps['format']>();
  /** Whether the field takes the full width. */
  readonly fullWidth = input<NumberFieldViewProps['fullWidth']>();
  /** Helper text below the field. */
  readonly helperText = input<NumberFieldViewProps['helperText']>();
  /** Accessible name of the increase button. */
  readonly incrementLabel = input<NumberFieldViewProps['incrementLabel']>();
  /** The label of the field. */
  readonly label = input<NumberFieldViewProps['label']>();
  /** Step for Shift + arrow keys. */
  readonly largeStep = input<NumberFieldViewProps['largeStep']>();
  /** The locale of the shown text, `undefined` for the browser's. */
  readonly locale = input<NumberFieldViewProps['locale']>();
  /** The largest value. */
  readonly max = input<NumberFieldViewProps['max']>();
  /** The smallest value. */
  readonly min = input<NumberFieldViewProps['min']>();
  /** Name of the native input in a native form. */
  readonly name = input('');
  /** Placeholder of the input. */
  readonly placeholder = input<NumberFieldViewProps['placeholder']>();
  /** Step for Alt + arrow keys. */
  readonly smallStep = input<NumberFieldViewProps['smallStep']>();
  /** Whether stepping snaps to multiples of the step. */
  readonly snapOnStep = input<NumberFieldViewProps['snapOnStep']>();
  /** Size of the field. */
  readonly size = input<NumberFieldViewProps['size']>();
  /** Amount of one step (buttons, arrow keys, wheel); `'any'` turns step validation off. */
  readonly step = input<NumberFieldViewProps['step']>();
  /** The system prop of the field. */
  readonly sx = input<NumberFieldViewProps['sx']>();
  /** The value, two-way: `[(value)]`; `null` for an empty field. */
  readonly value = model<number | null>(null);
  /** The value after the user is done: input left, button released, key pressed. */
  readonly valueCommitted = output<number | null>();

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
  private readonly attributes = inject(MuiDomAttributes, { self: true });

  readonly react = injectReactComponent(NumberFieldView, {
    exclude: ['touched', 'dirty', 'invalid', 'pending', 'readonly', 'errors'],
    outputs: {
      valueChange: { prop: 'onValueChange', map: (value: number | null) => value },
      valueCommitted: { prop: 'onValueCommitted', map: (value: number | null) => value },
      touch: 'onTouch',
    },
    props: () => {
      const { id, native } = splitAttributes(this.attributes.attributes());
      return {
        id,
        inputProps: native,
        name: this.name() || undefined,
        disabled: this.field.disabled(),
        readOnly: this.field.readonly(),
        required: this.field.required(),
        error: this.field.error(),
        helperText: this.field.helperText(),
      };
    },
  });
}
