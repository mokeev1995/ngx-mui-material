import {
  ChangeDetectionStrategy,
  Component,
  contentChildren,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import type { ReactNode } from 'react';
import type { FormValueControl, ValidationError } from '@angular/forms/signals';
import { type TextFieldProps } from '@mui/material/TextField';
// Makes the type of the `slotProps` input nameable in the declaration output.
import type {} from '@mui/material/utils';
import {
  MUI_DOM_ATTRIBUTES,
  MUI_MANUAL_DOM_ATTRIBUTES,
  MuiDomAttributes,
  MuiFormControlBinding,
  injectMuiFieldState,
  provideMuiValueHost,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
  ɵtargetValue,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { TextFieldWithAdornments, splitInputAttributes } from '../internal/text-input';
import { SELECT_COLLECTOR } from '../internal/select-collector';
import { MuiMenuItem } from '../menu-item/menu-item';

/**
 * MUI `TextField`, a form control: bind `[(value)]`, `formControlName`, `ngModel` or `[formField]`.
 * The error, its message (as helper text), the required asterisk, `disabled`, `readonly` and a
 * progress indicator while the control is `pending` follow the form; explicit `error` and
 * `helperText` inputs win. It is touched on blur. `id`, `aria-*`, `title` and `tabindex` of the
 * host go to the native `<input>`.
 *
 * With `select`, the nested `mui-menu-item`s are its options and the value is the chosen item's
 * `value` (one value; use `mui-select` for `multiple`).
 *
 * @see https://mui.com/material-ui/react-text-field/
 *
 * @muiExclude defaultValue — uncontrolled default of the "value" model
 * @muiExclude id — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude inputRef — ref: use the bridge ref or a dedicated helper
 * @muiExclude onBlur — native DOM event: bind (blur) on the host
 * @muiExclude onFocus — native DOM event: bind (focus) on the host
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-text-field',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [
    provideMuiValueHost(() => MuiTextField),
    ɵprovideCollector(SELECT_COLLECTOR),
    { provide: MUI_MANUAL_DOM_ATTRIBUTES, useValue: true },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTextField implements FormValueControl<string> {
  /** MUI `autoComplete` prop. */
  readonly autoComplete = input<TextFieldProps['autoComplete']>();
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<TextFieldProps['autoFocus']>();
  /** MUI `classes` prop. */
  readonly classes = input<TextFieldProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<TextFieldProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<TextFieldProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<TextFieldProps['component']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** Adornment before the text (MUI `slotProps.input.startAdornment`): a string or `<ng-template reactSlot="startAdornment">`. */
  readonly startAdornment = input<ReactNode>();
  /** Adornment after the text (MUI `slotProps.input.endAdornment`): a string or `<ng-template reactSlot="endAdornment">`. */
  readonly endAdornment = input<ReactNode>();
  /** MUI `error` prop. */
  readonly error = input<TextFieldProps['error']>();
  /** MUI `focused` prop. */
  readonly focused = input<TextFieldProps['focused']>();
  /** MUI `fullWidth` prop. */
  readonly fullWidth = input<TextFieldProps['fullWidth']>();
  /** MUI `helperText` prop. */
  readonly helperText = input<TextFieldProps['helperText']>();
  /** MUI `hiddenLabel` prop. */
  readonly hiddenLabel = input<TextFieldProps['hiddenLabel']>();
  /** MUI `label` prop. */
  readonly label = input<TextFieldProps['label']>();
  /** MUI `margin` prop. */
  readonly margin = input<TextFieldProps['margin']>();
  /** MUI `maxRows` prop. */
  readonly maxRows = input<TextFieldProps['maxRows']>();
  /** MUI `minRows` prop. */
  readonly minRows = input<TextFieldProps['minRows']>();
  /** MUI `multiline` prop. */
  readonly multiline = input<TextFieldProps['multiline']>();
  /** MUI `name` prop. */
  readonly name = input('');
  /** MUI `placeholder` prop. */
  readonly placeholder = input<TextFieldProps['placeholder']>();
  /** MUI `required` prop. */
  readonly required = input(false);
  /** MUI `rows` prop. */
  readonly rows = input<TextFieldProps['rows']>();
  /** MUI `select` prop. */
  readonly select = input<TextFieldProps['select']>();
  /** MUI `size` prop. */
  readonly size = input<TextFieldProps['size']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<TextFieldProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<TextFieldProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<TextFieldProps['sx']>();
  /** MUI `type` prop. */
  readonly type = input<TextFieldProps['type']>();
  /** MUI `variant` prop. */
  readonly variant = input<TextFieldProps['variant']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model('');

  // Signal Forms contract (set by [formField]; PLAN §1.6)
  readonly touched = input(false);
  readonly dirty = input(false);
  readonly invalid = input(false);
  readonly pending = input(false);
  readonly readonly = input(false);
  readonly errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  readonly touch = output();

  private readonly field = injectMuiFieldState(this);
  private readonly attributes = inject(MuiDomAttributes, { self: true });
  private readonly collector = ɵinjectCollector(SELECT_COLLECTOR);
  private readonly items = contentChildren(MuiMenuItem, { descendants: true });

  readonly react = injectReactComponent(TextFieldWithAdornments, {
    exclude: ['touched', 'dirty', 'invalid', 'pending', 'readonly', 'errors'],
    outputs: {
      valueChange: { prop: 'onChange', map: ɵtargetValue },
      touch: 'onBlur',
    },
    props: () => {
      const { id, native } = splitInputAttributes(this.attributes.attributes());
      const slotProps = this.slotProps();
      const slotInput = slotProps?.input;
      return {
        id,
        children: this.select()
          ? ɵrenderCollected(
              this.collector,
              this.items().map((item) => item.child),
            )
          : undefined,
        name: this.name() || undefined,
        disabled: this.field.disabled(),
        required: this.field.required(),
        error: this.field.error(),
        helperText: this.field.helperText(),
        pending: this.field.pending() || undefined,
        pendingLabel: this.field.pendingLabel(),
        slotProps: {
          ...slotProps,
          input: {
            ...(slotInput as object | undefined),
            readOnly:
              this.field.readonly() || (slotInput as { readOnly?: boolean } | undefined)?.readOnly,
          },
          htmlInput: { ...(slotProps?.htmlInput as object | undefined), ...native },
        },
      };
    },
  });
}
