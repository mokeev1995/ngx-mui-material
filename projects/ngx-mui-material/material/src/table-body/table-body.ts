import { ChangeDetectionStrategy, Component, contentChildren, input } from '@angular/core';
import TableBody, { type TableBodyProps } from '@mui/material/TableBody';
import {
  MUI_DOM_ATTRIBUTES,
  ɵcollectableChild,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
} from 'ngx-mui-material';
import {
  TABLE_CHILD,
  TABLE_COLLECTOR,
  TABLE_SECTION_CHILD,
  TABLE_SECTION_COLLECTOR,
} from '../internal/table-collector';

/**
 * MUI `TableBody`.
 *
 * @see https://mui.com/material-ui/react-table-body/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-table-body',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [
    ɵprovideCollector(TABLE_SECTION_COLLECTOR),
    { provide: TABLE_CHILD, useExisting: MuiTableBody },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTableBody {
  /** MUI `classes` prop. */
  readonly classes = input<TableBodyProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<TableBodyProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<TableBodyProps['component']>();
  /** MUI `sx` prop. */
  readonly sx = input<TableBodyProps['sx']>();

  private readonly collector = ɵinjectCollector(TABLE_SECTION_COLLECTOR);

  private readonly rows = contentChildren(TABLE_SECTION_CHILD, { descendants: true });

  readonly child = ɵcollectableChild(TABLE_COLLECTOR, TableBody, {
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.rows().map((row) => row.child),
      ),
    }),
  });
}
