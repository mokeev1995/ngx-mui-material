import { ChangeDetectionStrategy, Component, input, type InputSignal } from '@angular/core';
import { ColumnsPanelTrigger, type ColumnsPanelTriggerProps } from '@mui/x-data-grid';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `ColumnsPanelTrigger`.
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
  selector: 'mui-grid-columns-panel-trigger',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiGridColumnsPanelTrigger {
  /** MUI `className` prop. */
  readonly className = input<ColumnsPanelTriggerProps['className']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<ColumnsPanelTriggerProps['disabled']>();
  /** MUI `material` prop. */
  readonly material = input<ColumnsPanelTriggerProps['material']>();
  /** MUI `render` prop. */
  readonly render: InputSignal<ColumnsPanelTriggerProps['render']> =
    input<ColumnsPanelTriggerProps['render']>();
  /** MUI `size` prop. */
  readonly size = input<ColumnsPanelTriggerProps['size']>();
  /** MUI `startIcon` prop. */
  readonly startIcon = input<ColumnsPanelTriggerProps['startIcon']>();

  readonly react = injectReactComponent(ColumnsPanelTrigger);
}
