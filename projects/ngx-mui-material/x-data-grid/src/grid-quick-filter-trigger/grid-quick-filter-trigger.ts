import { ChangeDetectionStrategy, Component, input, type InputSignal } from '@angular/core';
import { QuickFilterTrigger, type QuickFilterTriggerProps } from '@mui/x-data-grid';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `QuickFilterTrigger`.
 *
 * @muiExclude id — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude role — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude style — inline style: [muiProps]
 * @muiExclude tabIndex — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude title — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude touchRippleRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-grid-quick-filter-trigger',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiGridQuickFilterTrigger {
  /** MUI `className` prop. */
  readonly className: InputSignal<QuickFilterTriggerProps['className']> =
    input<QuickFilterTriggerProps['className']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<QuickFilterTriggerProps['disabled']>();
  /** MUI `material` prop. */
  readonly material = input<QuickFilterTriggerProps['material']>();
  /** MUI `render` prop. */
  readonly render: InputSignal<QuickFilterTriggerProps['render']> =
    input<QuickFilterTriggerProps['render']>();
  /** MUI `size` prop. */
  readonly size = input<QuickFilterTriggerProps['size']>();
  /** MUI `startIcon` prop. */
  readonly startIcon = input<QuickFilterTriggerProps['startIcon']>();

  readonly react = injectReactComponent(QuickFilterTrigger);
}
