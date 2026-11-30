import { ChangeDetectionStrategy, Component, contentChildren, input } from '@angular/core';
import TableRow, { type TableRowProps } from '@mui/material/TableRow';
import {
  MUI_DOM_ATTRIBUTES,
  ɵcollectableChild,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
} from 'ngx-mui-material';
import {
  TABLE_ROW_CHILD,
  TABLE_ROW_COLLECTOR,
  TABLE_SECTION_CHILD,
  TABLE_SECTION_COLLECTOR,
} from '../internal/table-collector';

/**
 * MUI `TableRow`.
 *
 * @see https://mui.com/material-ui/react-table-row/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-table-row',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [
    ɵprovideCollector(TABLE_ROW_COLLECTOR),
    { provide: TABLE_SECTION_CHILD, useExisting: MuiTableRow },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTableRow {
  /** MUI `classes` prop. */
  readonly classes = input<TableRowProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<TableRowProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<TableRowProps['component']>();
  /** MUI `hover` prop. */
  readonly hover = input<TableRowProps['hover']>();
  /** MUI `selected` prop. */
  readonly selected = input<TableRowProps['selected']>();
  /** MUI `sx` prop. */
  readonly sx = input<TableRowProps['sx']>();

  private readonly collector = ɵinjectCollector(TABLE_ROW_COLLECTOR);

  private readonly cells = contentChildren(TABLE_ROW_CHILD, { descendants: true });

  readonly child = ɵcollectableChild(TABLE_SECTION_COLLECTOR, TableRow, {
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.cells().map((cell) => cell.child),
      ),
    }),
  });
}
