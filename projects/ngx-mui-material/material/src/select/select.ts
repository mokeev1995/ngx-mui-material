import {
  ChangeDetectionStrategy,
  Component,
  type InputSignal,
  contentChildren,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import type { FormValueControl, ValidationError } from '@angular/forms/signals';
import { type SelectProps } from '@mui/material/Select';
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
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { SELECT_COLLECTOR } from '../internal/select-collector';
import { MuiMenuItem } from '../menu-item/menu-item';
import { SelectWithItems } from '../internal/select-items';
import { splitInputAttributes } from '../internal/text-input';

/**
 * MUI `Select`, a form control: bind `[(value)]`, `formControlName`, `ngModel` or `[formField]`.
 * Its options are nested `mui-menu-item`s, collected as MUI's children (ADR 0004); the value is the
 * chosen item's `value`, or an array with `multiple`. Error, `disabled`, `required` and `readonly`
 * follow the form; it is touched on blur. `id` goes to the clickable element, `aria-*` and
 * `tabindex` of the host reach it as well. The `native` mode is `mui-native-select`.
 *
 * @see https://mui.com/material-ui/react-select/
 *
 * @muiExclude aria-describedby — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude aria-label — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude children — nested `mui-menu-item`s are collected
 * @muiExclude native — native mode: use `mui-native-select`
 * @muiExclude defaultValue — uncontrolled default of the "value" model
 * @muiExclude id — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude inputRef — ref: use the bridge ref or a dedicated helper
 * @muiExclude onBlur — native DOM event: bind (blur) on the host
 * @muiExclude onFocus — native DOM event: bind (focus) on the host
 * @muiExclude onInvalid — native DOM event: bind (invalid) on the host
 * @muiExclude onKeyDown — native DOM event: bind (keydown) on the host
 * @muiExclude onKeyUp — native DOM event: bind (keyup) on the host
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-select',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [
    provideMuiValueHost(() => MuiSelect),
    ɵprovideCollector(SELECT_COLLECTOR),
    { provide: MUI_MANUAL_DOM_ATTRIBUTES, useValue: true },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiSelect implements FormValueControl<unknown> {
  /** MUI `autoComplete` prop. */
  readonly autoComplete = input<SelectProps['autoComplete']>();
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<SelectProps['autoFocus']>();
  /** MUI `autoWidth` prop. */
  readonly autoWidth = input<SelectProps['autoWidth']>();
  /** MUI `classes` prop. */
  readonly classes = input<SelectProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<SelectProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<SelectProps['color']>();
  /** MUI `defaultOpen` prop. */
  readonly defaultOpen = input<SelectProps['defaultOpen']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `disableInjectingGlobalStyles` prop. */
  readonly disableInjectingGlobalStyles = input<SelectProps['disableInjectingGlobalStyles']>();
  /** MUI `disableUnderline` prop. */
  readonly disableUnderline = input<SelectProps['disableUnderline']>();
  /** MUI `displayEmpty` prop. */
  readonly displayEmpty = input<SelectProps['displayEmpty']>();
  /** MUI `endAdornment` prop. */
  readonly endAdornment = input<SelectProps['endAdornment']>();
  /** MUI `error` prop. */
  readonly error = input<SelectProps['error']>();
  /** MUI `fullWidth` prop. */
  readonly fullWidth = input<SelectProps['fullWidth']>();
  /** MUI `IconComponent` prop. */
  readonly IconComponent = input<SelectProps['IconComponent']>();
  /** MUI `input` prop. */
  readonly input = input<SelectProps['input']>();
  /** MUI `inputComponent` prop. */
  readonly inputComponent = input<SelectProps['inputComponent']>();
  /** MUI `inputProps` prop. */
  readonly inputProps = input<SelectProps['inputProps']>();
  /** MUI `label` prop. */
  readonly label = input<SelectProps['label']>();
  /** MUI `labelId` prop. */
  readonly labelId = input<SelectProps['labelId']>();
  /** MUI `margin` prop. */
  readonly margin = input<SelectProps['margin']>();
  /** MUI `maxRows` prop. */
  readonly maxRows = input<SelectProps['maxRows']>();
  /** MUI `MenuProps` prop. */
  readonly MenuProps = input<SelectProps['MenuProps']>();
  /** MUI `minRows` prop. */
  readonly minRows = input<SelectProps['minRows']>();
  /** MUI `multiline` prop. */
  readonly multiline = input<SelectProps['multiline']>();
  /** MUI `multiple` prop. */
  readonly multiple = input<SelectProps['multiple']>();
  /** MUI `name` prop. */
  readonly name = input('');
  /** MUI `notched` prop. */
  readonly notched = input<SelectProps['notched']>();
  /** MUI `open` prop. */
  readonly open = input<SelectProps['open']>();
  /** MUI `readOnly` prop. */
  readonly readOnly = input<SelectProps['readOnly']>();
  /** MUI `renderSuffix` prop. */
  readonly renderSuffix = input<SelectProps['renderSuffix']>();
  /** MUI `renderValue` prop. */
  readonly renderValue = input<SelectProps['renderValue']>();
  /** MUI `required` prop. */
  readonly required = input(false);
  /** MUI `rows` prop. */
  readonly rows = input<SelectProps['rows']>();
  /** MUI `SelectDisplayProps` prop. */
  readonly SelectDisplayProps = input<SelectProps['SelectDisplayProps']>();
  /** MUI `size` prop. */
  readonly size = input<SelectProps['size']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<SelectProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots: InputSignal<SelectProps['slots']> = input<SelectProps['slots']>();
  /** MUI `startAdornment` prop. */
  readonly startAdornment = input<SelectProps['startAdornment']>();
  /** MUI `sx` prop. */
  readonly sx = input<SelectProps['sx']>();
  /** MUI `type` prop. */
  readonly type = input<SelectProps['type']>();
  /** MUI `variant` prop. */
  readonly variant = input<SelectProps['variant']>();
  /** MUI `value`, two-way: `[(value)]`. An array with `multiple`. */
  readonly value = model<unknown>('');
  /** MUI `onClose`. */
  readonly closed = output<Parameters<NonNullable<SelectProps['onClose']>>[0]>();
  /** MUI `onOpen`. */
  readonly opened = output<Parameters<NonNullable<SelectProps['onOpen']>>[0]>();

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

  readonly react = injectReactComponent(SelectWithItems, {
    exclude: ['touched', 'dirty', 'invalid', 'pending', 'readonly', 'errors'],
    outputs: {
      valueChange: {
        prop: 'onChange',
        map: (event: { target: { value: unknown } }) => event.target.value,
      },
      closed: 'onClose',
      opened: 'onOpen',
      touch: 'onBlur',
    },
    props: () => {
      const { id, native } = splitInputAttributes(this.attributes.attributes());
      return {
        // MUI throws when `multiple` has a non-array value (the model's default is '').
        ...(this.multiple() && !Array.isArray(this.value()) ? { value: [] } : {}),
        name: this.name() || undefined,
        // `undefined`, not `false`: MUI then takes the state of a surrounding `FormControl`.
        disabled: this.field.disabled() || undefined,
        required: this.field.required() || undefined,
        error: this.error() ?? (this.field.error() || undefined),
        readOnly: this.readOnly() || this.field.readonly() || undefined,
        inputProps: { ...this.inputProps(), ...native },
        SelectDisplayProps: { ...this.SelectDisplayProps(), ...(id ? { id } : {}) },
        children: ɵrenderCollected(
          this.collector,
          this.items().map((item) => item.child),
        ),
      };
    },
  });
}
