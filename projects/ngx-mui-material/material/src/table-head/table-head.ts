import { ChangeDetectionStrategy, Component, contentChildren, input } from '@angular/core';
import TableHead, { type TableHeadProps } from '@mui/material/TableHead';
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
 * MUI `TableHead`.
 *
 * @see https://mui.com/material-ui/react-table-head/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-table-head',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [
    ɵprovideCollector(TABLE_SECTION_COLLECTOR),
    { provide: TABLE_CHILD, useExisting: MuiTableHead },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTableHead {
  /** MUI `classes` prop. */
  readonly classes = input<TableHeadProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<TableHeadProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<TableHeadProps['component']>();
  /** MUI `sx` prop. */
  readonly sx = input<TableHeadProps['sx']>();

  private readonly collector = ɵinjectCollector(TABLE_SECTION_COLLECTOR);

  private readonly rows = contentChildren(TABLE_SECTION_CHILD, { descendants: true });

  readonly child = ɵcollectableChild(TABLE_COLLECTOR, TableHead, {
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.rows().map((row) => row.child),
      ),
    }),
  });
}
