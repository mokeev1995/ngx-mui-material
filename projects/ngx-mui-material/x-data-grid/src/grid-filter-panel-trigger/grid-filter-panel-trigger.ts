import { ChangeDetectionStrategy, Component, input, type InputSignal } from '@angular/core';
import { FilterPanelTrigger, type FilterPanelTriggerProps } from '@mui/x-data-grid';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `FilterPanelTrigger`.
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
  selector: 'mui-grid-filter-panel-trigger',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiGridFilterPanelTrigger {
  /** MUI `className` prop. */
  readonly className = input<FilterPanelTriggerProps['className']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<FilterPanelTriggerProps['disabled']>();
  /** MUI `material` prop. */
  readonly material = input<FilterPanelTriggerProps['material']>();
  /** MUI `render` prop. */
  readonly render: InputSignal<FilterPanelTriggerProps['render']> =
    input<FilterPanelTriggerProps['render']>();
  /** MUI `size` prop. */
  readonly size = input<FilterPanelTriggerProps['size']>();
  /** MUI `startIcon` prop. */
  readonly startIcon = input<FilterPanelTriggerProps['startIcon']>();

  readonly react = injectReactComponent(FilterPanelTrigger);
}
