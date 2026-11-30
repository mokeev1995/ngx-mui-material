import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import TableSortLabel, { type TableSortLabelProps } from '@mui/material/TableSortLabel';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `TableSortLabel`.
 *
 * @see https://mui.com/material-ui/react-table-sort-label/
 *
 * @muiExclude action — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 * @muiExclude tabIndex — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude touchRippleRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-table-sort-label',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTableSortLabel {
  /** MUI `active` prop. */
  readonly active = input<TableSortLabelProps['active']>();
  /** MUI `centerRipple` prop. */
  readonly centerRipple = input<TableSortLabelProps['centerRipple']>();
  /** MUI `classes` prop. */
  readonly classes = input<TableSortLabelProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<TableSortLabelProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<TableSortLabelProps['component']>();
  /** MUI `direction` prop. */
  readonly direction = input<TableSortLabelProps['direction']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<TableSortLabelProps['disabled']>();
  /** MUI `disableRipple` prop. */
  readonly disableRipple = input<TableSortLabelProps['disableRipple']>();
  /** MUI `disableTouchRipple` prop. */
  readonly disableTouchRipple = input<TableSortLabelProps['disableTouchRipple']>();
  /** MUI `focusRipple` prop. */
  readonly focusRipple = input<TableSortLabelProps['focusRipple']>();
  /** MUI `focusVisibleClassName` prop. */
  readonly focusVisibleClassName = input<TableSortLabelProps['focusVisibleClassName']>();
  /** MUI `hideSortIcon` prop. */
  readonly hideSortIcon = input<TableSortLabelProps['hideSortIcon']>();
  /** MUI `IconComponent` prop. */
  readonly IconComponent = input<TableSortLabelProps['IconComponent']>();
  /** MUI `LinkComponent` prop. */
  readonly LinkComponent = input<TableSortLabelProps['LinkComponent']>();
  /** MUI `nativeButton` prop. */
  readonly nativeButton = input<TableSortLabelProps['nativeButton']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<TableSortLabelProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<TableSortLabelProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<TableSortLabelProps['sx']>();
  /** MUI `TouchRippleProps` prop. */
  readonly TouchRippleProps = input<TableSortLabelProps['TouchRippleProps']>();
  /** MUI `type` prop. */
  readonly type = input<TableSortLabelProps['type']>();
  /** MUI `onFocusVisible`. */
  readonly focusVisible =
    output<Parameters<NonNullable<TableSortLabelProps['onFocusVisible']>>[0]>();

  readonly react = injectReactComponent(TableSortLabel);
}
