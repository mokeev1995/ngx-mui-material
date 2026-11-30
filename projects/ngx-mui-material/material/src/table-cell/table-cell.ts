import { ChangeDetectionStrategy, Component, TemplateRef, input, viewChild } from '@angular/core';
import TableCell, { type TableCellProps } from '@mui/material/TableCell';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import { TABLE_ROW_CHILD, TABLE_ROW_COLLECTOR } from '../internal/table-collector';

/**
 * MUI `TableCell`.
 *
 * @see https://mui.com/material-ui/react-table-cell/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-table-cell',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: TABLE_ROW_CHILD, useExisting: MuiTableCell }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTableCell {
  /** MUI `align` prop. */
  readonly align = input<TableCellProps['align']>();
  /** MUI `classes` prop. */
  readonly classes = input<TableCellProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<TableCellProps['className']>();
  /** The HTML `colSpan` attribute: how many columns the cell covers. */
  readonly colSpan = input<number>();
  /** MUI `component` prop. */
  readonly component = input<TableCellProps['component']>();
  /** MUI `padding` prop. */
  readonly padding = input<TableCellProps['padding']>();
  /** The HTML `rowSpan` attribute: how many rows the cell covers. */
  readonly rowSpan = input<number>();
  /** MUI `scope` prop. */
  readonly scope = input<TableCellProps['scope']>();
  /** MUI `size` prop. */
  readonly size = input<TableCellProps['size']>();
  /** MUI `sortDirection` prop. */
  readonly sortDirection = input<TableCellProps['sortDirection']>();
  /** MUI `sx` prop. */
  readonly sx = input<TableCellProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<TableCellProps['variant']>();

  private readonly content = viewChild<TemplateRef<unknown>>('content');

  readonly child = ɵcollectableChild(TABLE_ROW_COLLECTOR, TableCell, {
    content: () => this.content(),
  });
}
