import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  contentChild,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import type { FormValueControl, ValidationError } from '@angular/forms/signals';
import Autocomplete, {
  type AutocompleteInputChangeReason,
  type AutocompleteProps,
} from '@mui/material/Autocomplete';
import TextField, { type TextFieldProps } from '@mui/material/TextField';
import {
  MUI_DOM_ATTRIBUTES,
  MUI_MANUAL_DOM_ATTRIBUTES,
  MuiDomAttributes,
  MuiFormControlBinding,
  injectMuiFieldState,
  provideMuiValueHost,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { AngularTemplate } from 'ngx-react-interop/react';
import { createElement, type ReactNode } from 'react';
import { splitInputAttributes } from '../internal/text-input';

/** The props of an `Autocomplete` of any value type. */
type Props = AutocompleteProps<unknown, boolean, boolean, boolean>;

/**
 * MUI `Autocomplete`, a form control: bind `[(value)]`, `formControlName`, `ngModel` or `[formField]`.
 * The value is an option (`null` when empty), an array with `multiple`, or a string with `freeSolo`.
 * The default input is a `TextField` (`label`, `placeholder`, `helperText`, `variant`); the form's
 * error and its message, `required`, `disabled` and `readonly` follow the form, and the control is
 * touched on blur. `id`, `aria-*` and `tabindex` of the host go to the native `<input>`. Each option
 * renders through an `<ng-template #option let-option>` in the content, or `renderOption`; the text
 * typed in the input arrives as `(inputChange)`. With your own `renderInput`, you place the form's
 * state and the host's attributes on that input yourself.
 *
 * @see https://mui.com/material-ui/react-autocomplete/
 *
 * @muiExclude defaultValue — uncontrolled default of the "value" model
 * @muiExclude id — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude onInputChange — output `inputChange`
 * @muiExclude onKeyDown — native DOM event: bind (keydown) on the host
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 * @muiExclude unstable_isActiveElementInListbox — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-autocomplete',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [
    provideMuiValueHost(() => MuiAutocomplete),
    { provide: MUI_MANUAL_DOM_ATTRIBUTES, useValue: true },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiAutocomplete implements FormValueControl<unknown> {
  /** MUI `autoComplete` prop. */
  readonly autoComplete = input<Props['autoComplete']>();
  /** MUI `autoHighlight` prop. */
  readonly autoHighlight = input<Props['autoHighlight']>();
  /** MUI `autoSelect` prop. */
  readonly autoSelect = input<Props['autoSelect']>();
  /** MUI `blurOnSelect` prop. */
  readonly blurOnSelect = input<Props['blurOnSelect']>();
  /** MUI `classes` prop. */
  readonly classes = input<Props['classes']>();
  /** MUI `className` prop. */
  readonly className = input<Props['className']>();
  /** MUI `clearIcon` prop. */
  readonly clearIcon = input<Props['clearIcon']>();
  /** MUI `clearOnBlur` prop. */
  readonly clearOnBlur = input<Props['clearOnBlur']>();
  /** MUI `clearOnEscape` prop. */
  readonly clearOnEscape = input<Props['clearOnEscape']>();
  /** MUI `clearText` prop. */
  readonly clearText = input<Props['clearText']>();
  /** MUI `closeText` prop. */
  readonly closeText = input<Props['closeText']>();
  /** MUI `componentName` prop. */
  readonly componentName = input<Props['componentName']>();
  /** MUI `disableClearable` prop. */
  readonly disableClearable = input<Props['disableClearable']>();
  /** MUI `disableCloseOnSelect` prop. */
  readonly disableCloseOnSelect = input<Props['disableCloseOnSelect']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `disabledItemsFocusable` prop. */
  readonly disabledItemsFocusable = input<Props['disabledItemsFocusable']>();
  /** MUI `disableListWrap` prop. */
  readonly disableListWrap = input<Props['disableListWrap']>();
  /** MUI `disablePortal` prop. */
  readonly disablePortal = input<Props['disablePortal']>();
  /** MUI `filterOptions` prop. */
  readonly filterOptions = input<Props['filterOptions']>();
  /** MUI `filterSelectedOptions` prop. */
  readonly filterSelectedOptions = input<Props['filterSelectedOptions']>();
  /** MUI `forcePopupIcon` prop. */
  readonly forcePopupIcon = input<Props['forcePopupIcon']>();
  /** MUI `freeSolo` prop. */
  readonly freeSolo = input<Props['freeSolo']>();
  /** MUI `fullWidth` prop. */
  readonly fullWidth = input<Props['fullWidth']>();
  /** MUI `getLimitTagsText` prop. */
  readonly getLimitTagsText = input<Props['getLimitTagsText']>();
  /** MUI `getOptionDisabled` prop. */
  readonly getOptionDisabled = input<Props['getOptionDisabled']>();
  /** MUI `getOptionKey` prop. */
  readonly getOptionKey = input<Props['getOptionKey']>();
  /** MUI `getOptionLabel` prop. */
  readonly getOptionLabel = input<Props['getOptionLabel']>();
  /** MUI `getOptionValue` prop. */
  readonly getOptionValue = input<Props['getOptionValue']>();
  /** MUI `groupBy` prop. */
  readonly groupBy = input<Props['groupBy']>();
  /** MUI `handleHomeEndKeys` prop. */
  readonly handleHomeEndKeys = input<Props['handleHomeEndKeys']>();
  /** MUI `includeInputInList` prop. */
  readonly includeInputInList = input<Props['includeInputInList']>();
  /** MUI `isOptionEqualToValue` prop. */
  readonly isOptionEqualToValue = input<Props['isOptionEqualToValue']>();
  /** MUI `limitTags` prop. */
  readonly limitTags = input<Props['limitTags']>();
  /** MUI `loading` prop. */
  readonly loading = input<Props['loading']>();
  /** MUI `loadingText` prop. */
  readonly loadingText = input<Props['loadingText']>();
  /** MUI `multiple` prop. */
  readonly multiple = input<Props['multiple']>();
  /** MUI `noOptionsText` prop. */
  readonly noOptionsText = input<Props['noOptionsText']>();
  /** MUI `open` prop. */
  readonly open = input<Props['open']>();
  /** MUI `openOnFocus` prop. */
  readonly openOnFocus = input<Props['openOnFocus']>();
  /** MUI `openText` prop. */
  readonly openText = input<Props['openText']>();
  /** MUI `options` prop. */
  readonly options = input<Props['options']>([]);
  /** MUI `popupIcon` prop. */
  readonly popupIcon = input<Props['popupIcon']>();
  /** MUI `readOnly` prop. */
  readonly readOnly = input<Props['readOnly']>();
  /** MUI `renderGroup` prop. */
  readonly renderGroup = input<Props['renderGroup']>();
  /** MUI `renderInput` prop. */
  readonly renderInput = input<Props['renderInput']>();
  /** MUI `renderOption` prop. */
  readonly renderOption = input<Props['renderOption']>();
  /** MUI `renderValue` prop. */
  readonly renderValue = input<Props['renderValue']>();
  /** MUI `resetHighlightOnMouseLeave` prop. */
  readonly resetHighlightOnMouseLeave = input<Props['resetHighlightOnMouseLeave']>();
  /** MUI `selectOnFocus` prop. */
  readonly selectOnFocus = input<Props['selectOnFocus']>();
  /** MUI `size` prop. */
  readonly size = input<Props['size']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<Props['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<Props['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<Props['sx']>();
  /** MUI `unstable_classNamePrefix` prop. */
  readonly unstable_classNamePrefix = input<Props['unstable_classNamePrefix']>();
  /** MUI `inputValue`: the text of the input. Controlled: update it from `(inputChange)`. */
  readonly inputValue = input<Props['inputValue']>();
  /** `label` of the default `TextField` input. */
  readonly label = input<TextFieldProps['label']>();
  /** `placeholder` of the default `TextField` input. */
  readonly placeholder = input<TextFieldProps['placeholder']>();
  /** `helperText` of the default `TextField` input; it wins over the form's error message. */
  readonly helperText = input<TextFieldProps['helperText']>();
  /** `error` of the default `TextField` input; it wins over the form's error state. */
  readonly error = input<TextFieldProps['error']>();
  /** `variant` of the default `TextField` input. */
  readonly variant = input<TextFieldProps['variant']>();
  /** MUI `value`, two-way: `[(value)]`. An array with `multiple`. */
  readonly value = model<unknown>(null);
  /** The text typed in the input (MUI `onInputChange`), with the reason of the change. */
  readonly inputChange = output<{ value: string; reason: AutocompleteInputChangeReason }>();
  /** MUI `onClose`. */
  readonly closed = output<Parameters<NonNullable<Props['onClose']>>[1]>();
  /** MUI `onHighlightChange`: the highlighted option (`null` when none) and why it changed. */
  readonly highlightChange = output<{
    option: unknown;
    reason: Parameters<NonNullable<Props['onHighlightChange']>>[2];
  }>();
  /** MUI `onOpen`. */
  readonly opened = output<Parameters<NonNullable<Props['onOpen']>>[0]>();

  // Signal Forms contract (set by [formField]; PLAN §1.6)
  readonly touched = input(false);
  readonly dirty = input(false);
  readonly invalid = input(false);
  readonly pending = input(false);
  readonly readonly = input(false);
  readonly errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  readonly required = input(false);
  readonly touch = output();

  /** The template that renders an option: `<ng-template #option let-option>`. */
  readonly optionTemplate = contentChild<TemplateRef<{ $implicit: unknown }>>('option');

  private readonly field = injectMuiFieldState(this);
  private readonly attributes = inject(MuiDomAttributes, { self: true });

  readonly react = injectReactComponent(Autocomplete, {
    exclude: [
      'touched',
      'dirty',
      'invalid',
      'pending',
      'readonly',
      'errors',
      'required',
      'label',
      'placeholder',
      'helperText',
      'error',
      'variant',
    ],
    outputs: {
      inputChange: {
        prop: 'onInputChange',
        map: (_event: unknown, value: string, reason: AutocompleteInputChangeReason) => ({
          value,
          reason,
        }),
      },
      valueChange: { prop: 'onChange', map: (_event: unknown, value: unknown) => value },
      closed: { prop: 'onClose', map: (_event: unknown, reason: unknown) => reason },
      highlightChange: {
        prop: 'onHighlightChange',
        map: (_event: unknown, option: unknown, reason: unknown) => ({ option, reason }),
      },
      opened: 'onOpen',
      touch: 'onBlur',
    },
    props: () => {
      const { id, native } = splitInputAttributes(this.attributes.attributes());
      const template = this.optionTemplate();
      // Read the signals here: the render function runs later, outside the reactive context.
      const input = {
        label: this.label(),
        placeholder: this.placeholder(),
        variant: this.variant(),
        required: this.field.required() || undefined,
        error: this.error() ?? (this.field.error() || undefined),
        helperText: this.helperText() ?? this.field.helperText(),
      };
      return {
        id,
        // MUI throws when `multiple` has a non-array value; `ngModel` starts with `null`.
        ...(this.multiple() && !Array.isArray(this.value()) ? { value: [] } : {}),
        disabled: this.field.disabled(),
        readOnly: this.readOnly() || this.field.readonly() || undefined,
        renderInput:
          this.renderInput() ??
          ((params) =>
            createElement(TextField, {
              ...params,
              ...input,
              slotProps: {
                ...params.slotProps,
                htmlInput: { ...params.slotProps.htmlInput, ...native },
              },
            })),
        // `never`: MUI's generic owner state differs between `Props` and the component's own types.
        renderOption: (this.renderOption() ??
          (template
            ? ({ key, ...props }: Record<string, unknown>, option: unknown): ReactNode =>
                createElement(
                  'li',
                  { key: key as string, ...props },
                  createElement(AngularTemplate, { template, context: { $implicit: option } }),
                )
            : undefined)) as never,
      };
    },
  });
}
