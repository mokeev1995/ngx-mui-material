import { ChangeDetectionStrategy, Component, input, model, type InputSignal } from '@angular/core';
import { QuickFilterControl, type QuickFilterControlProps } from '@mui/x-data-grid';
import { MUI_DOM_ATTRIBUTES, ɵtargetValue } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `QuickFilterControl`.
 *
 * @muiExclude id — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude inputRef — ref: use the bridge ref or a dedicated helper
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude role — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude style — inline style: [muiProps]
 * @muiExclude tabIndex — DOM attribute: MUI_DOM_ATTRIBUTES
 */
@Component({
  selector: 'mui-grid-quick-filter-control',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiGridQuickFilterControl {
  /** MUI `autoComplete` prop. */
  readonly autoComplete = input<QuickFilterControlProps['autoComplete']>();
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<QuickFilterControlProps['autoFocus']>();
  /** MUI `className` prop. */
  readonly className: InputSignal<QuickFilterControlProps['className']> =
    input<QuickFilterControlProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<QuickFilterControlProps['color']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<QuickFilterControlProps['disabled']>();
  /** MUI `error` prop. */
  readonly error = input<QuickFilterControlProps['error']>();
  /** MUI `fullWidth` prop. */
  readonly fullWidth = input<QuickFilterControlProps['fullWidth']>();
  /** MUI `helperText` prop. */
  readonly helperText = input<QuickFilterControlProps['helperText']>();
  /** MUI `label` prop. */
  readonly label = input<QuickFilterControlProps['label']>();
  /** MUI `material` prop. */
  readonly material = input<QuickFilterControlProps['material']>();
  /** MUI `multiline` prop. */
  readonly multiline = input<QuickFilterControlProps['multiline']>();
  /** MUI `placeholder` prop. */
  readonly placeholder = input<QuickFilterControlProps['placeholder']>();
  /** MUI `render` prop. */
  readonly render: InputSignal<QuickFilterControlProps['render']> =
    input<QuickFilterControlProps['render']>();
  /** MUI `size` prop. */
  readonly size = input<QuickFilterControlProps['size']>();
  /** MUI `slotProps` prop. */
  readonly slotProps: InputSignal<QuickFilterControlProps['slotProps']> =
    input<QuickFilterControlProps['slotProps']>();
  /** MUI `type` prop. */
  readonly type = input<QuickFilterControlProps['type']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<QuickFilterControlProps['value']>();

  readonly react = injectReactComponent(QuickFilterControl, {
    outputs: {
      // The props type is a union with a TextField's: the change event is a plain input event.
      valueChange: {
        prop: 'onChange',
        map: (event) => ɵtargetValue(event as unknown as Parameters<typeof ɵtargetValue>[0]),
      },
    },
  });
}
