import {
  ChangeDetectionStrategy,
  Component,
  type InputSignal,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import type { ValidationError } from '@angular/forms/signals';
import Slider, { type SliderProps } from '@mui/material/Slider';
import {
  MUI_DOM_ATTRIBUTES,
  MUI_MANUAL_DOM_ATTRIBUTES,
  MuiDomAttributes,
  MuiFormControlBinding,
  injectMuiFieldState,
  provideMuiValueHost,
  ɵsecondArgument,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { splitInputAttributes } from '../internal/text-input';
import { withInputSlot } from '../internal/toggle-input';

/**
 * MUI `Slider`.
 *
 * @see https://mui.com/material-ui/react-slider/
 *
 * @muiExclude aria-label — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude aria-labelledby — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude aria-valuetext — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude defaultValue — uncontrolled default of the "value" model
 * @muiExclude style — inline style: [muiProps]
 * @muiExclude tabIndex — DOM attribute: MUI_DOM_ATTRIBUTES
 */
@Component({
  selector: 'mui-slider',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [
    provideMuiValueHost(() => MuiSlider),
    { provide: MUI_MANUAL_DOM_ATTRIBUTES, useValue: true },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiSlider {
  /** MUI `classes` prop. */
  readonly classes = input<SliderProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<SliderProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<SliderProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<SliderProps['component']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `disableSwap` prop. */
  readonly disableSwap = input<SliderProps['disableSwap']>();
  /** MUI `getAriaLabel` prop. */
  readonly getAriaLabel = input<SliderProps['getAriaLabel']>();
  /** MUI `getAriaValueText` prop. */
  readonly getAriaValueText = input<SliderProps['getAriaValueText']>();
  /** MUI `marks` prop. */
  readonly marks: InputSignal<SliderProps['marks']> = input<SliderProps['marks']>();
  /** MUI `max` prop. */
  readonly max = input<SliderProps['max']>();
  /** MUI `min` prop. */
  readonly min = input<SliderProps['min']>();
  /** MUI `name` prop. */
  readonly name = input('');
  /** MUI `orientation` prop. */
  readonly orientation = input<SliderProps['orientation']>();
  /** MUI `scale` prop. */
  readonly scale = input<SliderProps['scale']>();
  /** MUI `shiftStep` prop. */
  readonly shiftStep = input<SliderProps['shiftStep']>();
  /** MUI `size` prop. */
  readonly size = input<SliderProps['size']>();
  /** MUI `slotProps` prop. */
  readonly slotProps: InputSignal<SliderProps['slotProps']> = input<SliderProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<SliderProps['slots']>();
  /** MUI `step` prop. */
  readonly step = input<SliderProps['step']>();
  /** MUI `sx` prop. */
  readonly sx = input<SliderProps['sx']>();
  /** MUI `track` prop. */
  readonly track = input<SliderProps['track']>();
  /** MUI `valueLabelDisplay` prop. */
  readonly valueLabelDisplay = input<SliderProps['valueLabelDisplay']>();
  /** MUI `valueLabelFormat` prop. */
  readonly valueLabelFormat = input<SliderProps['valueLabelFormat']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<SliderProps['value']>(0);
  /** MUI `onChangeCommitted`. */
  readonly changeCommitted = output<Parameters<NonNullable<SliderProps['onChangeCommitted']>>[1]>();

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

  readonly react = injectReactComponent(Slider, {
    exclude: ['touched', 'dirty', 'invalid', 'pending', 'readonly', 'errors', 'required'],
    outputs: {
      valueChange: { prop: 'onChange', map: ɵsecondArgument },
      changeCommitted: { prop: 'onChangeCommitted', map: ɵsecondArgument },
      touch: 'onBlur',
    },
    props: () => {
      const { id, native } = splitInputAttributes(this.attributes.attributes());
      return {
        disabled: this.field.disabled() || undefined,
        name: this.name() || undefined,
        // A range has several thumbs: an id on each would repeat.
        slotProps: withInputSlot(this.slotProps(), {
          ...native,
          id: Array.isArray(this.value()) ? undefined : id,
        }),
      };
    },
  });
}
